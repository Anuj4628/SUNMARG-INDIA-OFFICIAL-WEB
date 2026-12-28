<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();
requireCsrf();

$body = getJsonBody();
$title = trim((string) ($body['title'] ?? ''));
$slug = slugifyText((string) ($body['slug'] ?? $title));
$status = ($body['status'] ?? 'draft') === 'published' ? 'published' : 'draft';

if ($title === '' || $slug === '') {
    jsonResponse(['error' => 'Blog title and valid URL slug are required.'], 400);
}

try {
    $pdo = getDbConnection();
    $dup = $pdo->prepare('SELECT id FROM blogs WHERE slug = :s LIMIT 1');
    $dup->execute([':s' => $slug]);
    if ($dup->fetch()) {
        jsonResponse(['error' => 'This URL slug is already in use. Please choose a unique slug.'], 409);
    }

    $content = is_array($body['content'] ?? null) ? $body['content'] : [];
    $tags = is_array($body['tags'] ?? null) ? $body['tags'] : [];
    $pubAt = $status === 'published'
        ? (trim((string) ($body['published_at'] ?? '')) ?: date('Y-m-d H:i:s'))
        : null;

    $stmt = $pdo->prepare("
        INSERT INTO blogs (
            title, slug, excerpt, featured_image, featured_image_alt, category_id,
            author, content_json, seo_title, seo_description, focus_keyword,
            tags_json, reading_time, status, published_at
        ) VALUES (
            :title, :slug, :excerpt, :img, :alt, :cat_id,
            :author, :content_json, :seo_title, :seo_desc, :kw,
            :tags, :rt, :status, :pub_at
        )
    ");

    $stmt->execute([
        ':title' => $title,
        ':slug' => $slug,
        ':excerpt' => trim((string) ($body['excerpt'] ?? '')),
        ':img' => trim((string) ($body['featured_image'] ?? '')),
        ':alt' => trim((string) ($body['featured_image_alt'] ?? $title)),
        ':cat_id' => !empty($body['category_id']) ? (int) $body['category_id'] : null,
        ':author' => trim((string) ($body['author'] ?? 'Sunmarg India Editorial Team')),
        ':content_json' => json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        ':seo_title' => trim((string) ($body['seo_title'] ?? $title)),
        ':seo_desc' => trim((string) ($body['seo_description'] ?? '')),
        ':kw' => trim((string) ($body['focus_keyword'] ?? '')),
        ':tags' => json_encode($tags, JSON_UNESCAPED_UNICODE),
        ':rt' => max(1, (int) ($body['reading_time'] ?? 5)),
        ':status' => $status,
        ':pub_at' => $pubAt,
    ]);

    jsonResponse(['ok' => true, 'id' => (int) $pdo->lastInsertId(), 'slug' => $slug], 201);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Failed to create blog article.'], 500);
}

<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();
requireCsrf();

$body = getJsonBody();
$id = (int) ($body['id'] ?? 0);
$title = trim((string) ($body['title'] ?? ''));
$slug = slugifyText((string) ($body['slug'] ?? $title));
$status = ($body['status'] ?? 'draft') === 'published' ? 'published' : 'draft';

if ($id <= 0 || $title === '' || $slug === '') {
    jsonResponse(['error' => 'Valid blog ID, title, and slug are required.'], 400);
}

try {
    $pdo = getDbConnection();

    $existingStmt = $pdo->prepare('SELECT id, published_at FROM blogs WHERE id = :id LIMIT 1');
    $existingStmt->execute([':id' => $id]);
    $existing = $existingStmt->fetch();
    if (!$existing) {
        jsonResponse(['error' => 'Blog article not found.'], 404);
    }

    $dup = $pdo->prepare('SELECT id FROM blogs WHERE slug = :s AND id != :id LIMIT 1');
    $dup->execute([':s' => $slug, ':id' => $id]);
    if ($dup->fetch()) {
        jsonResponse(['error' => 'Another blog already uses this URL slug.'], 409);
    }

    $content = is_array($body['content'] ?? null) ? $body['content'] : [];
    $tags = is_array($body['tags'] ?? null) ? $body['tags'] : [];
    $pubAt = $status === 'published'
        ? (trim((string) ($body['published_at'] ?? '')) ?: ($existing['published_at'] ?: date('Y-m-d H:i:s')))
        : $existing['published_at'];

    $stmt = $pdo->prepare("
        UPDATE blogs SET
            title = :title,
            slug = :slug,
            excerpt = :excerpt,
            featured_image = :img,
            featured_image_alt = :alt,
            category_id = :cat_id,
            author = :author,
            content_json = :content_json,
            seo_title = :seo_title,
            seo_description = :seo_desc,
            focus_keyword = :kw,
            tags_json = :tags,
            reading_time = :rt,
            status = :status,
            published_at = :pub_at,
            updated_at = datetime('now')
        WHERE id = :id
    ");

    $stmt->execute([
        ':id' => $id,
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

    jsonResponse(['ok' => true, 'id' => $id, 'slug' => $slug]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Failed to update blog article.'], 500);
}

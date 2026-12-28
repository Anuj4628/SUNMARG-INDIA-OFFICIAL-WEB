<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

$slug = trim((string) ($_GET['slug'] ?? ''));
$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
$scope = $_GET['scope'] ?? 'public';

if ($slug === '' && $id <= 0) {
    jsonResponse(['error' => 'Slug or ID is required.'], 400);
}

if ($scope !== 'public') {
    requireAuth();
}

try {
    $pdo = getDbConnection();
    $where = $id > 0 ? 'b.id = :val' : 'b.slug = :val';
    if ($scope === 'public') {
        $where .= " AND b.status = 'published' AND b.deleted_at IS NULL";
    }

    $stmt = $pdo->prepare("
        SELECT
            b.*, COALESCE(c.name, 'Website Development') AS category_name
        FROM blogs b
        LEFT JOIN blog_categories c ON b.category_id = c.id
        WHERE {$where}
        LIMIT 1
    ");
    $stmt->execute([':val' => $id > 0 ? $id : $slug]);
    $row = $stmt->fetch();

    if (!$row) {
        jsonResponse(['error' => 'Blog not found.'], 404);
    }

    jsonResponse([
        'blog' => [
            'id' => (int) $row['id'],
            'title' => $row['title'],
            'slug' => $row['slug'],
            'excerpt' => $row['excerpt'],
            'featured_image' => $row['featured_image'],
            'featured_image_alt' => $row['featured_image_alt'],
            'category_id' => $row['category_id'] !== null ? (int) $row['category_id'] : null,
            'category' => $row['category_name'],
            'author' => $row['author'],
            'content' => json_decode((string) $row['content_json'], true) ?: [],
            'seo_title' => $row['seo_title'],
            'seo_description' => $row['seo_description'],
            'focus_keyword' => $row['focus_keyword'],
            'tags' => json_decode((string) $row['tags_json'], true) ?: [],
            'reading_time' => (int) $row['reading_time'],
            'status' => $row['status'],
            'published_at' => $row['published_at'],
            'created_at' => $row['created_at'],
            'updated_at' => $row['updated_at'],
            'deleted_at' => $row['deleted_at'],
        ],
    ]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Unable to load blog article.'], 500);
}

<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

try {
    $pdo = getDbConnection();
    $scope = $_GET['scope'] ?? 'public';

    // Public scope only ever returns published, non-deleted blogs
    if ($scope !== 'public') {
        requireAuth();
    }

    $search = trim((string) ($_GET['search'] ?? ''));
    $category = trim((string) ($_GET['category'] ?? ''));
    $status = trim((string) ($_GET['status'] ?? ''));

    $where = [];
    $params = [];

    if ($scope === 'public') {
        $where[] = "b.status = 'published'";
        $where[] = 'b.deleted_at IS NULL';
    } elseif ($scope === 'trash') {
        $where[] = 'b.deleted_at IS NOT NULL';
    } else {
        $where[] = 'b.deleted_at IS NULL';
        if ($status === 'published' || $status === 'draft') {
            $where[] = 'b.status = :status';
            $params[':status'] = $status;
        }
    }

    if ($category !== '' && $category !== 'All Articles') {
        $where[] = 'c.name = :category';
        $params[':category'] = $category;
    }

    if ($search !== '') {
        $where[] = '(b.title LIKE :q OR b.excerpt LIKE :q OR b.focus_keyword LIKE :q OR b.tags_json LIKE :q)';
        $params[':q'] = '%' . $search . '%';
    }

    $sql = "
        SELECT
            b.id, b.title, b.slug, b.excerpt, b.featured_image, b.featured_image_alt,
            b.category_id, COALESCE(c.name, 'Website Development') AS category_name,
            b.author, b.content_json, b.seo_title, b.seo_description, b.focus_keyword,
            b.tags_json, b.reading_time, b.status, b.published_at, b.created_at, b.updated_at, b.deleted_at
        FROM blogs b
        LEFT JOIN blog_categories c ON b.category_id = c.id
        WHERE " . implode(' AND ', $where) . "
        ORDER BY COALESCE(b.published_at, b.created_at) DESC, b.id DESC
    ";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $categories = $pdo->query('SELECT id, name, slug FROM blog_categories ORDER BY id ASC')->fetchAll();

    $blogs = array_map(static function (array $row): array {
        return [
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
        ];
    }, $rows);

    jsonResponse([
        'blogs' => $blogs,
        'categories' => $categories,
    ]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Unable to load blogs.'], 500);
}

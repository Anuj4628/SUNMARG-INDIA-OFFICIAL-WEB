<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');

$siteUrl = 'https://sunmargindia.com';
$staticXmlPath = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'sitemap.xml';

try {
    $pdo = getDbConnection();
    $stmt = $pdo->query("
        SELECT slug, COALESCE(updated_at, published_at, created_at) AS lastmod
        FROM blogs
        WHERE status = 'published' AND deleted_at IS NULL
        ORDER BY COALESCE(published_at, created_at) DESC
    ");
    $blogRows = $stmt->fetchAll();

    if (!$blogRows && file_exists($staticXmlPath)) {
        readfile($staticXmlPath);
        exit;
    }

    // Read non-blog static URLs from existing static sitemap.xml if present
    $baseUrls = [];
    if (file_exists($staticXmlPath)) {
        $raw = (string) file_get_contents($staticXmlPath);
        if (preg_match_all('/<url>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/', $raw, $matches)) {
            foreach ($matches[0] as $idx => $block) {
                $loc = $matches[1][$idx];
                if (!str_contains($loc, '/blog/') && !str_contains($loc, '/admin')) {
                    $baseUrls[] = $block;
                }
            }
        }
    }

    echo "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
    echo "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";
    foreach ($baseUrls as $block) {
        echo '  ' . $block . "\n";
    }
    foreach ($blogRows as $row) {
        $slug = htmlspecialchars((string) $row['slug'], ENT_XML1, 'UTF-8');
        $lastmod = substr((string) ($row['lastmod'] ?? ''), 0, 10);
        echo "  <url>\n";
        echo "    <loc>{$siteUrl}/blog/{$slug}</loc>\n";
        if ($lastmod !== '') {
            echo "    <lastmod>{$lastmod}</lastmod>\n";
        }
        echo "    <changefreq>monthly</changefreq>\n";
        echo "    <priority>0.8</priority>\n";
        echo "  </url>\n";
    }
    echo "</urlset>\n";
} catch (Throwable $e) {
    if (file_exists($staticXmlPath)) {
        readfile($staticXmlPath);
    } else {
        http_response_code(500);
    }
}

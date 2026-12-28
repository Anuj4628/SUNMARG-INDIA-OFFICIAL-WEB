<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
$publicRoot = dirname(__DIR__, 2);
$templatePath = $publicRoot . DIRECTORY_SEPARATOR . 'index.html';
$notFoundPath = $publicRoot . DIRECTORY_SEPARATOR . '404.html';
$prerenderedPath = $publicRoot . DIRECTORY_SEPARATOR . 'blog' . DIRECTORY_SEPARATOR . basename($slug) . DIRECTORY_SEPARATOR . 'index.html';

if ($slug === '' || !preg_match('/^[a-z0-9-]+$/', $slug)) {
    http_response_code(404);
    if (file_exists($notFoundPath)) readfile($notFoundPath);
    exit;
}

try {
    $pdo = getDbConnection();
    $blogCount = (int) $pdo->query('SELECT COUNT(*) FROM blogs')->fetchColumn();

    // If SQLite has not been seeded yet, fall back to static prerendered file if present
    if ($blogCount === 0 && file_exists($prerenderedPath)) {
        header('Content-Type: text/html; charset=utf-8');
        readfile($prerenderedPath);
        exit;
    }

    $stmt = $pdo->prepare("
        SELECT b.*, COALESCE(c.name, 'Website Development') AS category_name
        FROM blogs b
        LEFT JOIN blog_categories c ON b.category_id = c.id
        WHERE b.slug = :slug AND b.status = 'published' AND b.deleted_at IS NULL
        LIMIT 1
    ");
    $stmt->execute([':slug' => $slug]);
    $blog = $stmt->fetch();

    if (!$blog) {
        http_response_code(404);
        header('Content-Type: text/html; charset=utf-8');
        if (file_exists($notFoundPath)) {
            readfile($notFoundPath);
        } elseif (file_exists($templatePath)) {
            readfile($templatePath);
        }
        exit;
    }

    if (!file_exists($templatePath)) {
        http_response_code(500);
        exit;
    }

    $html = (string) file_get_contents($templatePath);
    $siteUrl = 'https://sunmargindia.com';
    $canonicalUrl = $siteUrl . '/blog/' . $blog['slug'];

    $seoTitle = htmlspecialchars($blog['seo_title'] ?: $blog['title'], ENT_QUOTES, 'UTF-8');
    $seoDesc = htmlspecialchars($blog['seo_description'] ?: $blog['excerpt'], ENT_QUOTES, 'UTF-8');
    $titleEsc = htmlspecialchars($blog['title'], ENT_QUOTES, 'UTF-8');
    $excerptEsc = htmlspecialchars($blog['excerpt'], ENT_QUOTES, 'UTF-8');

    $imgRaw = (string) $blog['featured_image'];
    $ogImg = str_starts_with($imgRaw, 'http') ? $imgRaw : ($imgRaw !== '' ? $siteUrl . $imgRaw : '');
    $ogImgEsc = htmlspecialchars($ogImg, ENT_QUOTES, 'UTF-8');

    $schema = [
        '@context' => 'https://schema.org',
        '@type' => 'BlogPosting',
        'headline' => $blog['title'],
        'description' => $blog['seo_description'] ?: $blog['excerpt'],
        'datePublished' => substr((string) ($blog['published_at'] ?: $blog['created_at']), 0, 10),
        'dateModified' => substr((string) ($blog['updated_at'] ?: $blog['created_at']), 0, 10),
        'author' => ['@type' => 'Organization', 'name' => $blog['author'] ?: 'Sunmarg India Editorial Team'],
        'publisher' => ['@type' => 'Organization', 'name' => 'SUNMARG INDIA'],
        'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $canonicalUrl],
    ];
    if ($ogImg !== '') {
        $schema['image'] = $ogImg;
    }

    $headMeta = "<title>{$seoTitle}</title>\n"
        . "    <meta name=\"description\" content=\"{$seoDesc}\" />\n"
        . "    <meta name=\"robots\" content=\"index, follow\" />\n"
        . "    <link rel=\"canonical\" href=\"{$canonicalUrl}\" />\n"
        . "    <meta property=\"og:title\" content=\"{$seoTitle}\" />\n"
        . "    <meta property=\"og:description\" content=\"{$seoDesc}\" />\n"
        . "    <meta property=\"og:type\" content=\"article\" />\n"
        . "    <meta property=\"og:url\" content=\"{$canonicalUrl}\" />\n"
        . ($ogImgEsc !== '' ? "    <meta property=\"og:image\" content=\"{$ogImgEsc}\" />\n" : '')
        . "    <meta name=\"twitter:card\" content=\"summary_large_image\" />\n"
        . "    <script type=\"application/ld+json\">" . json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "</script>";

    $html = preg_replace('/<title>[\s\S]*?<\/title>/i', '', $html) ?? $html;
    $html = preg_replace('/<meta\s+name="description"[^>]*>/i', '', $html) ?? $html;
    $html = str_replace('</head>', "    {$headMeta}\n  </head>", $html);
    $html = str_replace(
        '<div id="root"></div>',
        "<div id=\"root\"><article class=\"mx-auto max-w-4xl px-5 py-12\"><h1>{$titleEsc}</h1><p>{$excerptEsc}</p></article></div>",
        $html
    );

    header('Content-Type: text/html; charset=utf-8');
    echo $html;
} catch (Throwable $e) {
    if (file_exists($prerenderedPath)) {
        header('Content-Type: text/html; charset=utf-8');
        readfile($prerenderedPath);
    } elseif (file_exists($templatePath)) {
        header('Content-Type: text/html; charset=utf-8');
        readfile($templatePath);
    } else {
        http_response_code(500);
    }
}

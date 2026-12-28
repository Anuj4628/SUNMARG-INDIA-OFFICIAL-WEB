<?php
declare(strict_types=1);

require_once __DIR__ . '/middleware/security.php';

/**
 * One-time SQLite CMS installer.
 * Creates initial admin (`SunmargInd` / `sunmarg12345` with mandatory first-login password change),
 * seeds default contact_settings, 8 blog_categories, and all 25 existing blogs.
 * Automatically disables itself once an admin exists.
 */

try {
    $pdo = getDbConnection();

    $adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn();
    if ($adminCount > 0) {
        jsonResponse(['error' => 'Setup has already been completed and is now disabled.'], 403);
    }

    $pdo->beginTransaction();

    // 1. Initial Admin (must_change_password = 1)
    $initialHash = password_hash('sunmarg12345', PASSWORD_DEFAULT);
    $pdo->prepare('INSERT INTO admins (username, email, password_hash, must_change_password) VALUES (:u, :e, :h, 1)')
        ->execute([
            ':u' => 'SunmargInd',
            ':e' => 'admin@sunmargindia.com',
            ':h' => $initialHash,
        ]);

    // 2. Default Contact Settings (verified SUNMARG INDIA details)
    $pdo->prepare("
        INSERT OR IGNORE INTO contact_settings (
            id, company_phone, whatsapp_number, email, office_address,
            google_maps_url, business_hours, contact_heading, contact_description
        ) VALUES (
            1, :phone, :wa, :email, :addr, :maps, :hours, :heading, :desc
        )
    ")->execute([
        ':phone' => '+91 7021837104',
        ':wa' => 'https://wa.me/917021837104',
        ':email' => 'sunmargind@gmail.com',
        ':addr' => 'Office No. 5, 1st Floor, Manibai Bldg, 3rd Khetwadi, Cross Lane, Charni Road East, Khetwadi, Girgaon, Mumbai, Maharashtra – 400004.',
        ':maps' => 'https://www.google.com/maps/search/?api=1&query=Sunmarg+India+Office+No+5+Manibai+Bldg+3rd+Khetwadi+Girgaon+Mumbai+400004',
        ':hours' => '',
        ':heading' => "Let's Start a Conversation",
        ':desc' => 'Have a project in mind or looking for the right business solutions? Our team is here to understand your requirements and help you move forward with confidence.',
    ]);

    // 3. Seed Categories & 25 Existing Blogs from seed-blogs.json
    $seedFile = __DIR__ . '/seed-blogs.json';
    $seededBlogs = 0;

    if (file_exists($seedFile)) {
        $seedData = json_decode((string) file_get_contents($seedFile), true);
        if (is_array($seedData)) {
            $catMap = [];
            $catStmt = $pdo->prepare('INSERT OR IGNORE INTO blog_categories (name, slug) VALUES (:n, :s)');
            $catFetch = $pdo->prepare('SELECT id FROM blog_categories WHERE name = :n LIMIT 1');

            foreach (($seedData['categories'] ?? []) as $catName) {
                $catStmt->execute([':n' => $catName, ':s' => slugifyText((string) $catName)]);
                $catFetch->execute([':n' => $catName]);
                $catRow = $catFetch->fetch();
                if ($catRow) {
                    $catMap[$catName] = (int) $catRow['id'];
                }
            }

            $blogStmt = $pdo->prepare("
                INSERT OR IGNORE INTO blogs (
                    title, slug, excerpt, featured_image, featured_image_alt, category_id,
                    author, content_json, seo_title, seo_description, focus_keyword,
                    tags_json, reading_time, status, published_at
                ) VALUES (
                    :title, :slug, :excerpt, :img, :alt, :cat_id,
                    :author, :content_json, :seo_title, :seo_desc, :kw,
                    :tags, :rt, 'published', :pub_at
                )
            ");

            foreach (($seedData['articles'] ?? []) as $art) {
                $catId = $catMap[$art['category'] ?? ''] ?? null;
                $blogStmt->execute([
                    ':title' => $art['title'] ?? '',
                    ':slug' => $art['slug'] ?? '',
                    ':excerpt' => $art['excerpt'] ?? '',
                    ':img' => $art['featured_image'] ?? '',
                    ':alt' => $art['featured_image_alt'] ?? '',
                    ':cat_id' => $catId,
                    ':author' => $art['author'] ?? 'Sunmarg India Editorial Team',
                    ':content_json' => json_encode($art['content'] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                    ':seo_title' => $art['seo_title'] ?? '',
                    ':seo_desc' => $art['seo_description'] ?? '',
                    ':kw' => $art['focus_keyword'] ?? '',
                    ':tags' => json_encode($art['tags'] ?? [], JSON_UNESCAPED_UNICODE),
                    ':rt' => (int) ($art['reading_time'] ?? 5),
                    ':pub_at' => $art['published_at'] ?? date('Y-m-d H:i:s'),
                ]);
                $seededBlogs++;
            }
        }
    }

    $pdo->commit();

    jsonResponse([
        'ok' => true,
        'message' => 'SUNMARG INDIA SQLite CMS initialized. Please log in at /admin/login and change your password immediately.',
        'seeded_blogs' => $seededBlogs,
    ]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    jsonResponse(['error' => 'Setup failed. Check PHP pdo_sqlite extension and private directory permissions.'], 500);
}

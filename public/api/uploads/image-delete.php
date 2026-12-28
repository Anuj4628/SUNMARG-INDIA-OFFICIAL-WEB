<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();
requireCsrf();

$body = getJsonBody();
$url = trim((string) ($body['url'] ?? ''));

if (!str_starts_with($url, '/uploads/blogs/')) {
    jsonResponse(['error' => 'Only uploaded blog images can be deleted.'], 400);
}

$filename = basename($url);
if (!preg_match('/^[a-f0-9]{32}\.(jpg|png|webp)$/', $filename)) {
    jsonResponse(['error' => 'Invalid image filename.'], 400);
}

$pdo = getDbConnection();
$stmt = $pdo->prepare('SELECT COUNT(*) FROM blogs WHERE featured_image = :u OR content_json LIKE :like_u');
$stmt->execute([':u' => $url, ':like_u' => '%' . $filename . '%']);
if ((int) $stmt->fetchColumn() > 0) {
    jsonResponse(['error' => 'Image is currently referenced by a blog article and cannot be deleted.'], 409);
}

$targetPath = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'blogs' . DIRECTORY_SEPARATOR . $filename;
if (file_exists($targetPath) && !@unlink($targetPath)) {
    jsonResponse(['error' => 'Unable to remove image file.'], 500);
}

jsonResponse(['ok' => true]);

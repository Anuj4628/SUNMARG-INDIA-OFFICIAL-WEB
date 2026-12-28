<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();
requireCsrf();

if (empty($_FILES['image']) || !is_array($_FILES['image'])) {
    jsonResponse(['error' => 'No image file uploaded.'], 400);
}

$file = $_FILES['image'];
if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    jsonResponse(['error' => 'File upload failed with error code ' . (int) $file['error'] . '.'], 400);
}

$maxBytes = 5 * 1024 * 1024; // 5 MB
if (($file['size'] ?? 0) <= 0 || $file['size'] > $maxBytes) {
    jsonResponse(['error' => 'Image must be between 1 byte and 5 MB.'], 400);
}

$allowedMimes = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
];

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file['tmp_name']);
if (!isset($allowedMimes[$mime])) {
    jsonResponse(['error' => 'Unsupported image type. Allowed: JPG, JPEG, PNG, WebP.'], 400);
}

$ext = $allowedMimes[$mime];
$uploadsDir = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'blogs';
if (!is_dir($uploadsDir) && !@mkdir($uploadsDir, 0755, true) && !is_dir($uploadsDir)) {
    jsonResponse(['error' => 'Unable to prepare uploads directory.'], 500);
}

$filename = bin2hex(random_bytes(16)) . '.' . $ext;
$targetPath = $uploadsDir . DIRECTORY_SEPARATOR . $filename;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    jsonResponse(['error' => 'Failed to save uploaded image.'], 500);
}

jsonResponse([
    'ok' => true,
    'url' => '/uploads/blogs/' . $filename,
    'filename' => $filename,
], 201);

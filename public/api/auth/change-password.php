<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

$admin = requireAuth(true);
requireCsrf();

$body = getJsonBody();
$currentPassword = (string) ($body['currentPassword'] ?? '');
$newPassword = (string) ($body['newPassword'] ?? '');

if ($currentPassword === '' || $newPassword === '') {
    jsonResponse(['error' => 'Current password and new password are required.'], 400);
}

if (strlen($newPassword) < 8) {
    jsonResponse(['error' => 'New password must be at least 8 characters long.'], 400);
}

if ($newPassword === 'admin123' || $newPassword === $currentPassword) {
    jsonResponse(['error' => 'Please choose a new, strong password different from the initial password.'], 400);
}

try {
    $pdo = getDbConnection();
    $stmt = $pdo->prepare('SELECT password_hash FROM admins WHERE id = :id LIMIT 1');
    $stmt->execute([':id' => $admin['id']]);
    $row = $stmt->fetch();

    if (!$row || !password_verify($currentPassword, $row['password_hash'])) {
        jsonResponse(['error' => 'Current password is incorrect.'], 401);
    }

    $newHash = password_hash($newPassword, PASSWORD_DEFAULT);
    $pdo->prepare('UPDATE admins SET password_hash = :h, must_change_password = 0 WHERE id = :id')->execute([
        ':h' => $newHash,
        ':id' => $admin['id'],
    ]);

    session_regenerate_id(true);
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));

    jsonResponse([
        'ok' => true,
        'admin' => array_merge($admin, ['must_change_password' => false]),
        'csrfToken' => $_SESSION['csrf_token'],
    ]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Unable to update password right now.'], 500);
}

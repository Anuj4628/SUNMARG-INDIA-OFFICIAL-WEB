<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

initSecureSession();
$body = getJsonBody();
$identifier = trim((string) ($body['username'] ?? ''));
$password = (string) ($body['password'] ?? '');

if ($identifier === '' || $password === '') {
    jsonResponse(['error' => 'Username and password are required.'], 400);
}

try {
    $pdo = getDbConnection();
    $ip = getClientIp();
    checkLoginRateLimit($pdo, $ip, $identifier);

    $stmt = $pdo->prepare('SELECT id, username, email, password_hash, must_change_password FROM admins WHERE username = :u OR email = :e LIMIT 1');
    $stmt->execute([':u' => $identifier, ':e' => strtolower($identifier)]);
    $admin = $stmt->fetch();

    if (!$admin || !password_verify($password, $admin['password_hash'])) {
        recordFailedLogin($pdo, $ip, $identifier);
        jsonResponse(['error' => 'Invalid username or password.'], 401);
    }

    clearLoginAttempts($pdo, $ip);
    session_regenerate_id(true);

    $_SESSION['admin_id'] = (int) $admin['id'];
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));

    $pdo->prepare("UPDATE admins SET last_login = datetime('now') WHERE id = :id")->execute([':id' => (int) $admin['id']]);

    jsonResponse([
        'admin' => [
            'id' => (int) $admin['id'],
            'username' => $admin['username'],
            'email' => $admin['email'],
            'must_change_password' => (int) $admin['must_change_password'] === 1,
        ],
        'csrfToken' => $_SESSION['csrf_token'],
    ]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Authentication service error.'], 500);
}

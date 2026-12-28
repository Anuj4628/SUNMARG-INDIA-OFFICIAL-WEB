<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

function isHttpsRequest(): bool
{
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        return true;
    }
    $proto = $_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '';
    return strtolower($proto) === 'https';
}

function initSecureSession(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');

    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'domain' => '',
        'secure' => isHttpsRequest(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    session_name('SUNMARG_CMS_SESS');
    session_start();
}

function jsonResponse(array $data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getJsonBody(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        jsonResponse(['error' => 'Invalid JSON payload.'], 400);
    }
    return $decoded;
}

function getClientIp(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return substr((string) $ip, 0, 45);
}

function getOrCreateCsrfToken(): string
{
    initSecureSession();
    if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function requireCsrf(): void
{
    initSecureSession();
    $headerToken = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    $sessionToken = $_SESSION['csrf_token'] ?? '';

    if ($headerToken === '' || $sessionToken === '' || !hash_equals($sessionToken, $headerToken)) {
        jsonResponse(['error' => 'Invalid or missing CSRF token.'], 403);
    }
}

function requireAuth(bool $allowPendingPasswordChange = false): array
{
    initSecureSession();
    $adminId = $_SESSION['admin_id'] ?? null;
    if (!is_int($adminId) && !ctype_digit((string) $adminId)) {
        jsonResponse(['error' => 'Authentication required.'], 401);
    }

    $pdo = getDbConnection();
    $stmt = $pdo->prepare('SELECT id, username, email, must_change_password, last_login FROM admins WHERE id = :id LIMIT 1');
    $stmt->execute([':id' => (int) $adminId]);
    $admin = $stmt->fetch();

    if (!$admin) {
        $_SESSION = [];
        session_destroy();
        jsonResponse(['error' => 'Session is no longer valid.'], 401);
    }

    if (!$allowPendingPasswordChange && (int) $admin['must_change_password'] === 1) {
        jsonResponse([
            'error' => 'Password change required before accessing CMS resources.',
            'code' => 'PASSWORD_CHANGE_REQUIRED',
        ], 403);
    }

    return [
        'id' => (int) $admin['id'],
        'username' => $admin['username'],
        'email' => $admin['email'],
        'must_change_password' => (int) $admin['must_change_password'] === 1,
        'last_login' => $admin['last_login'],
    ];
}

function checkLoginRateLimit(PDO $pdo, string $ip, string $username): void
{
    $cutoff = time() - 900; // 15 minutes
    $pdo->prepare('DELETE FROM login_attempts WHERE attempted_at < :cutoff')->execute([':cutoff' => $cutoff]);

    $stmt = $pdo->prepare('SELECT COUNT(*) AS cnt FROM login_attempts WHERE ip_address = :ip AND attempted_at >= :cutoff');
    $stmt->execute([':ip' => $ip, ':cutoff' => $cutoff]);
    $row = $stmt->fetch();

    if ((int) ($row['cnt'] ?? 0) >= 5) {
        jsonResponse(['error' => 'Too many failed login attempts. Please wait 15 minutes before trying again.'], 429);
    }
}

function recordFailedLogin(PDO $pdo, string $ip, string $username): void
{
    $stmt = $pdo->prepare('INSERT INTO login_attempts (ip_address, username, attempted_at) VALUES (:ip, :u, :t)');
    $stmt->execute([
        ':ip' => $ip,
        ':u' => substr($username, 0, 120),
        ':t' => time(),
    ]);
}

function clearLoginAttempts(PDO $pdo, string $ip): void
{
    $pdo->prepare('DELETE FROM login_attempts WHERE ip_address = :ip')->execute([':ip' => $ip]);
}

function checkEnquiryRateLimit(PDO $pdo, string $ip): void
{
    $cutoff = time() - 900; // 15 minutes
    $pdo->prepare('DELETE FROM enquiry_rate_limits WHERE submitted_at < :cutoff')->execute([':cutoff' => $cutoff]);

    $stmt = $pdo->prepare('SELECT COUNT(*) AS cnt FROM enquiry_rate_limits WHERE ip_address = :ip AND submitted_at >= :cutoff');
    $stmt->execute([':ip' => $ip, ':cutoff' => $cutoff]);
    $row = $stmt->fetch();

    if ((int) ($row['cnt'] ?? 0) >= 5) {
        jsonResponse(['error' => 'Too many enquiries submitted recently. Please wait a few minutes or call us directly.'], 429);
    }
}

function recordEnquirySubmission(PDO $pdo, string $ip): void
{
    $pdo->prepare('INSERT INTO enquiry_rate_limits (ip_address, submitted_at) VALUES (:ip, :t)')->execute([
        ':ip' => $ip,
        ':t' => time(),
    ]);
}

function slugifyText(string $text): string
{
    $slug = strtolower(trim($text));
    $slug = preg_replace('/[^a-z0-9\s-]/', '', $slug) ?? '';
    $slug = preg_replace('/[\s-]+/', '-', $slug) ?? '';
    return trim($slug, '-');
}

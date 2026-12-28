<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

try {
    $pdo = getDbConnection();
    $row = $pdo->query('SELECT * FROM contact_settings WHERE id = 1 LIMIT 1')->fetch();
    jsonResponse(['settings' => $row ?: null]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Unable to load contact settings.'], 500);
}

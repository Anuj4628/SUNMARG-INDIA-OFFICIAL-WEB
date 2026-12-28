<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

$admin = requireAuth(true);
$csrfToken = getOrCreateCsrfToken();

jsonResponse([
    'admin' => $admin,
    'csrfToken' => $csrfToken,
]);

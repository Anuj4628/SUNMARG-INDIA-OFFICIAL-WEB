<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();
requireCsrf();

$body = getJsonBody();
$id = (int) ($body['id'] ?? $_GET['id'] ?? 0);

if ($id <= 0) {
    jsonResponse(['error' => 'Valid enquiry ID is required.'], 400);
}

try {
    $pdo = getDbConnection();
    $pdo->prepare('DELETE FROM enquiries WHERE id = :id')->execute([':id' => $id]);
    jsonResponse(['ok' => true]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Failed to delete enquiry.'], 500);
}

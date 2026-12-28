<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();
requireCsrf();

$body = getJsonBody();
$id = (int) ($body['id'] ?? 0);
$status = (string) ($body['status'] ?? '');

if ($id <= 0 || !in_array($status, ['new', 'contacted', 'resolved'], true)) {
    jsonResponse(['error' => 'Valid enquiry ID and status are required.'], 400);
}

try {
    $pdo = getDbConnection();
    $pdo->prepare("UPDATE enquiries SET status = :s, updated_at = datetime('now') WHERE id = :id")
        ->execute([':s' => $status, ':id' => $id]);
    jsonResponse(['ok' => true]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Failed to update enquiry status.'], 500);
}

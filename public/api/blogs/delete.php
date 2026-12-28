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
$action = (string) ($body['action'] ?? 'soft_delete'); // soft_delete | restore | purge

if ($id <= 0) {
    jsonResponse(['error' => 'Valid blog ID is required.'], 400);
}

try {
    $pdo = getDbConnection();
    if ($action === 'restore') {
        $pdo->prepare("UPDATE blogs SET deleted_at = NULL, updated_at = datetime('now') WHERE id = :id")
            ->execute([':id' => $id]);
        jsonResponse(['ok' => true, 'restored' => true]);
    } elseif ($action === 'purge') {
        $pdo->prepare('DELETE FROM blogs WHERE id = :id')->execute([':id' => $id]);
        jsonResponse(['ok' => true, 'purged' => true]);
    } else {
        $pdo->prepare("UPDATE blogs SET deleted_at = datetime('now'), updated_at = datetime('now') WHERE id = :id")
            ->execute([':id' => $id]);
        jsonResponse(['ok' => true, 'deleted' => true]);
    }
} catch (Throwable $e) {
    jsonResponse(['error' => 'Failed to update blog deletion state.'], 500);
}

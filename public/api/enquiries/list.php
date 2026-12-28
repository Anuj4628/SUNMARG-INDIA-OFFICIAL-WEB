<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();

try {
    $pdo = getDbConnection();
    $status = trim((string) ($_GET['status'] ?? ''));
    $search = trim((string) ($_GET['search'] ?? ''));

    $where = ['1=1'];
    $params = [];

    if (in_array($status, ['new', 'contacted', 'resolved'], true)) {
        $where[] = 'status = :status';
        $params[':status'] = $status;
    }

    if ($search !== '') {
        $where[] = '(customer_name LIKE :q OR phone LIKE :q OR email LIKE :q OR service LIKE :q)';
        $params[':q'] = '%' . $search . '%';
    }

    $stmt = $pdo->prepare('SELECT * FROM enquiries WHERE ' . implode(' AND ', $where) . ' ORDER BY created_at DESC, id DESC');
    $stmt->execute($params);

    jsonResponse(['enquiries' => $stmt->fetchAll()]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Unable to load enquiries.'], 500);
}

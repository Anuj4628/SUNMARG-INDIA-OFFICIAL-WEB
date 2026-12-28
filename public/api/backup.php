<?php
declare(strict_types=1);

require_once __DIR__ . '/middleware/security.php';

$admin = requireAuth();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!empty($_GET['download'])) {
        $name = basename((string) $_GET['download']);
        if (!preg_match('/^sunmarg_cms_[0-9_]+\.sqlite$/', $name)) {
            jsonResponse(['error' => 'Invalid backup filename.'], 400);
        }
        $file = getBackupDir() . DIRECTORY_SEPARATOR . $name;
        if (!file_exists($file)) {
            jsonResponse(['error' => 'Backup not found.'], 404);
        }
        header('Content-Type: application/octet-stream');
        header('Content-Disposition: attachment; filename="' . $name . '"');
        header('Content-Length: ' . filesize($file));
        readfile($file);
        exit;
    }

    $backupDir = getBackupDir();
    $files = [];
    if (is_dir($backupDir)) {
        foreach (glob($backupDir . DIRECTORY_SEPARATOR . 'sunmarg_cms_*.sqlite') ?: [] as $f) {
            $files[] = [
                'filename' => basename($f),
                'size_bytes' => filesize($f),
                'created_at' => date('Y-m-d H:i:s', filemtime($f) ?: time()),
            ];
        }
        usort($files, static fn ($a, $b) => strcmp($b['filename'], $a['filename']));
    }
    jsonResponse(['backups' => $files]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    requireCsrf();
    $pdo = getDbConnection();
    $backupDir = getBackupDir();
    if (!is_dir($backupDir) && !@mkdir($backupDir, 0750, true) && !is_dir($backupDir)) {
        jsonResponse(['error' => 'Unable to create private backup directory.'], 500);
    }

    $htaccessGuard = $backupDir . DIRECTORY_SEPARATOR . '.htaccess';
    if (!file_exists($htaccessGuard)) {
        @file_put_contents($htaccessGuard, "Require all denied\n");
    }

    $filename = 'sunmarg_cms_' . date('Ymd_His') . '.sqlite';
    $dest = $backupDir . DIRECTORY_SEPARATOR . $filename;
    $escapedDest = str_replace("'", "''", $dest);

    // SQLite safe online backup (atomic snapshot even with WAL/concurrent reads)
    $pdo->exec("VACUUM INTO '{$escapedDest}'");

    jsonResponse(['ok' => true, 'filename' => $filename], 201);
}

jsonResponse(['error' => 'Method not allowed.'], 405);

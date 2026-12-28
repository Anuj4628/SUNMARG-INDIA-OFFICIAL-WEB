<?php
declare(strict_types=1);

/**
 * SUNMARG INDIA — SQLite Database Configuration & Auto-Migration
 * Stores sunmarg_cms.sqlite outside public_html in a private directory.
 */

function getPrivateDir(): string
{
    $envDir = getenv('SUNMARG_PRIVATE_DIR');
    if (is_string($envDir) && trim($envDir) !== '') {
        return rtrim(trim($envDir), "/\\");
    }

    $docRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
    if (is_string($docRoot) && $docRoot !== '') {
        $parent = dirname(rtrim($docRoot, "/\\"));
        if ($parent !== '' && $parent !== DIRECTORY_SEPARATOR) {
            return $parent . DIRECTORY_SEPARATOR . 'private';
        }
    }

    // Fallback: two levels above /api/config/ -> parent of public_html
    $publicRoot = dirname(__DIR__, 2);
    return dirname($publicRoot) . DIRECTORY_SEPARATOR . 'private';
}

function getDatabasePath(): string
{
    return getPrivateDir() . DIRECTORY_SEPARATOR . 'sunmarg_cms.sqlite';
}

function getBackupDir(): string
{
    return getPrivateDir() . DIRECTORY_SEPARATOR . 'backups';
}

function getDbConnection(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    if (!extension_loaded('pdo_sqlite')) {
        throw new RuntimeException('PHP pdo_sqlite extension is required.');
    }

    $privateDir = getPrivateDir();
    if (!is_dir($privateDir)) {
        if (!@mkdir($privateDir, 0750, true) && !is_dir($privateDir)) {
            throw new RuntimeException('Private storage directory outside public_html is not writable.');
        }
    }

    $htaccessGuard = $privateDir . DIRECTORY_SEPARATOR . '.htaccess';
    if (!file_exists($htaccessGuard)) {
        @file_put_contents($htaccessGuard, "Require all denied\n");
    }

    $dbPath = getDatabasePath();
    $pdo = new PDO('sqlite:' . $dbPath, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    $pdo->exec('PRAGMA foreign_keys = ON;');
    $pdo->exec('PRAGMA journal_mode = WAL;');
    $pdo->exec('PRAGMA busy_timeout = 5000;');

    ensureSchema($pdo);
    return $pdo;
}

function ensureSchema(PDO $pdo): void
{
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS admins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            must_change_password INTEGER NOT NULL DEFAULT 1,
            created_at TEXT NOT NULL DEFAULT (datetime('now')),
            last_login TEXT
        );

        CREATE TABLE IF NOT EXISTS blog_categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            slug TEXT NOT NULL UNIQUE,
            created_at TEXT NOT NULL DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS blogs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            excerpt TEXT NOT NULL DEFAULT '',
            featured_image TEXT NOT NULL DEFAULT '',
            featured_image_alt TEXT NOT NULL DEFAULT '',
            category_id INTEGER REFERENCES blog_categories(id) ON DELETE SET NULL,
            author TEXT NOT NULL DEFAULT 'Sunmarg India Editorial Team',
            content_json TEXT NOT NULL DEFAULT '{}',
            seo_title TEXT NOT NULL DEFAULT '',
            seo_description TEXT NOT NULL DEFAULT '',
            focus_keyword TEXT NOT NULL DEFAULT '',
            tags_json TEXT NOT NULL DEFAULT '[]',
            reading_time INTEGER NOT NULL DEFAULT 5,
            status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
            published_at TEXT,
            created_at TEXT NOT NULL DEFAULT (datetime('now')),
            updated_at TEXT NOT NULL DEFAULT (datetime('now')),
            deleted_at TEXT
        );

        CREATE INDEX IF NOT EXISTS idx_blogs_status_deleted ON blogs (status, deleted_at, published_at DESC);
        CREATE INDEX IF NOT EXISTS idx_blogs_category ON blogs (category_id);

        CREATE TABLE IF NOT EXISTS contact_settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            company_phone TEXT NOT NULL DEFAULT '',
            whatsapp_number TEXT NOT NULL DEFAULT '',
            email TEXT NOT NULL DEFAULT '',
            office_address TEXT NOT NULL DEFAULT '',
            google_maps_url TEXT NOT NULL DEFAULT '',
            business_hours TEXT NOT NULL DEFAULT '',
            contact_heading TEXT NOT NULL DEFAULT '',
            contact_description TEXT NOT NULL DEFAULT '',
            updated_at TEXT NOT NULL DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            email TEXT NOT NULL,
            service TEXT NOT NULL,
            message TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved')),
            source_page TEXT NOT NULL DEFAULT '/contact',
            created_at TEXT NOT NULL DEFAULT (datetime('now')),
            updated_at TEXT NOT NULL DEFAULT (datetime('now'))
        );

        CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON enquiries (status, created_at DESC);

        CREATE TABLE IF NOT EXISTS login_attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ip_address TEXT NOT NULL,
            username TEXT NOT NULL,
            attempted_at INTEGER NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_login_attempts_ip_time ON login_attempts (ip_address, attempted_at);

        CREATE TABLE IF NOT EXISTS enquiry_rate_limits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ip_address TEXT NOT NULL,
            submitted_at INTEGER NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_enquiry_rate_ip_time ON enquiry_rate_limits (ip_address, submitted_at);
    ");
}

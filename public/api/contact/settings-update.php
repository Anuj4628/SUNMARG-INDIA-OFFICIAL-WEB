<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

requireAuth();
requireCsrf();

$body = getJsonBody();
$phone = trim((string) ($body['company_phone'] ?? ''));
$whatsapp = trim((string) ($body['whatsapp_number'] ?? ''));
$email = trim((string) ($body['email'] ?? ''));
$address = trim((string) ($body['office_address'] ?? ''));
$mapsUrl = trim((string) ($body['google_maps_url'] ?? ''));
$hours = trim((string) ($body['business_hours'] ?? ''));
$heading = trim((string) ($body['contact_heading'] ?? ''));
$description = trim((string) ($body['contact_description'] ?? ''));

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['error' => 'Please enter a valid company email address.'], 400);
}

try {
    $pdo = getDbConnection();
    $stmt = $pdo->prepare("
        INSERT INTO contact_settings (
            id, company_phone, whatsapp_number, email, office_address,
            google_maps_url, business_hours, contact_heading, contact_description, updated_at
        ) VALUES (
            1, :phone, :wa, :email, :addr, :maps, :hours, :heading, :desc, datetime('now')
        )
        ON CONFLICT(id) DO UPDATE SET
            company_phone = excluded.company_phone,
            whatsapp_number = excluded.whatsapp_number,
            email = excluded.email,
            office_address = excluded.office_address,
            google_maps_url = excluded.google_maps_url,
            business_hours = excluded.business_hours,
            contact_heading = excluded.contact_heading,
            contact_description = excluded.contact_description,
            updated_at = datetime('now')
    ");

    $stmt->execute([
        ':phone' => $phone,
        ':wa' => $whatsapp,
        ':email' => $email,
        ':addr' => $address,
        ':maps' => $mapsUrl,
        ':hours' => $hours,
        ':heading' => $heading,
        ':desc' => $description,
    ]);

    jsonResponse(['ok' => true]);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Failed to save contact settings.'], 500);
}

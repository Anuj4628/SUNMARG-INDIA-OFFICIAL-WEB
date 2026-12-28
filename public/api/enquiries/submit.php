<?php
declare(strict_types=1);

require_once __DIR__ . '/../middleware/security.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

$body = getJsonBody();

// Honeypot anti-spam check
if (trim((string) ($body['companyWebsite'] ?? '')) !== '') {
    jsonResponse(['error' => 'Submission rejected.'], 400);
}

$name = trim((string) ($body['fullName'] ?? $body['customer_name'] ?? ''));
$phone = trim((string) ($body['phone'] ?? ''));
$email = trim((string) ($body['email'] ?? ''));
$service = trim((string) ($body['service'] ?? ''));
$message = trim((string) ($body['message'] ?? ''));
$sourcePage = substr(trim((string) ($body['sourcePage'] ?? '/contact')), 0, 120);

$digitsOnly = preg_replace('/\D/', '', $phone) ?? '';

if (strlen($name) < 2 || strlen($name) > 120) {
    jsonResponse(['error' => 'Please enter your full name (at least 2 characters).'], 400);
}
if (strlen($digitsOnly) < 10 || strlen($digitsOnly) > 15) {
    jsonResponse(['error' => 'Please enter a valid 10-digit mobile number.'], 400);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['error' => 'Please enter a valid email address.'], 400);
}
if (strlen($message) < 10 || strlen($message) > 4000) {
    jsonResponse(['error' => 'Please share a brief summary of your requirements (at least 10 characters).'], 400);
}

try {
    $pdo = getDbConnection();
    $ip = getClientIp();
    checkEnquiryRateLimit($pdo, $ip);

    $stmt = $pdo->prepare("
        INSERT INTO enquiries (customer_name, phone, email, service, message, status, source_page)
        VALUES (:name, :phone, :email, :service, :msg, 'new', :src)
    ");
    $stmt->execute([
        ':name' => $name,
        ':phone' => $phone,
        ':email' => strtolower($email),
        ':service' => $service !== '' ? $service : 'General Enquiry',
        ':msg' => $message,
        ':src' => $sourcePage !== '' ? $sourcePage : '/contact',
    ]);

    recordEnquirySubmission($pdo, $ip);

    jsonResponse(['ok' => true, 'id' => (int) $pdo->lastInsertId()], 201);
} catch (Throwable $e) {
    jsonResponse(['error' => 'Unable to submit your enquiry right now.'], 500);
}

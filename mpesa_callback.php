<?php
require_once 'db.php';
header('Content-Type: application/json');

$payload = file_get_contents('php://input');
$data = json_decode($payload, true);

if (!empty($data['TransID']) && !empty($data['TransAmount'])) {
    $stmt = $pdo->prepare("UPDATE invoices SET status = 'paid', mpesa_receipt = ? WHERE invoice_no = ?");
    $stmt->execute([$data['TransID'], $data['BillRefNumber'] ?? '']);
}

echo json_encode(['ResultCode' => 0, 'ResultDesc' => 'Accepted']);

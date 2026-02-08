<?php
/**
 * PrefAero Logout API Endpoint
 * 
 * POST /api/auth/logout.php
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/Auth.php';

$auth = new Auth();
$result = $auth->logout();

http_response_code(200);
echo json_encode($result);
?>

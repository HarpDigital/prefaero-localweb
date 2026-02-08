<?php
/**
 * PrefAero Register API Endpoint
 * 
 * POST /api/auth/register.php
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

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/Auth.php';

// Get posted data
$data = json_decode(file_get_contents("php://input"), true);

// Validate required fields
$required = ['email', 'password', 'first_name', 'last_name', 'role'];
foreach ($required as $field) {
    if (!isset($data[$field]) || empty($data[$field])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => ucfirst(str_replace('_', ' ', $field)) . ' is required'
        ]);
        exit;
    }
}

// Validate role
if (!in_array($data['role'], ['customer', 'operator'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid role specified'
    ]);
    exit;
}

// For operators, company_name and aoc_number are required
if ($data['role'] === 'operator') {
    if (!isset($data['company_name']) || empty($data['company_name'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Company name is required for operators'
        ]);
        exit;
    }
    if (!isset($data['aoc_number']) || empty($data['aoc_number'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'AOC number is required for operators'
        ]);
        exit;
    }
}

// Set defaults for optional fields
$userData = [
    'email' => $data['email'],
    'password' => $data['password'],
    'role' => $data['role'],
    'first_name' => $data['first_name'],
    'last_name' => $data['last_name'],
    'phone' => $data['phone'] ?? null,
    'company_name' => $data['company_name'] ?? null,
    'aoc_number' => $data['aoc_number'] ?? null
];

// Attempt registration
$auth = new Auth();
$result = $auth->register($userData);

// Set appropriate HTTP status code
if ($result['success']) {
    http_response_code(201);
} else {
    http_response_code(400);
}

echo json_encode($result);
?>

<?php
/**
 * PrefAero Quote Images API
 *
 * POST: Upload images for a quote (operator, max 10 per quote)
 * GET:  Serve an image by id (id=123) - access checked via quote/enquiry
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../auth/Auth.php';
require_once __DIR__ . '/../config/database.php';

const MAX_IMAGES_PER_QUOTE = 10;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const ALLOWED_EXT = ['jpg', 'jpeg', 'png', 'webp'];

$auth = new Auth();
$auth->requireAuth();

$db = new Database();
$conn = $db->getConnection();
$currentUser = $auth->getCurrentUser();

$method = $_SERVER['REQUEST_METHOD'];

/**
 * GET - Serve image by id (safe: verify user has access to the quote)
 */
if ($method === 'GET') {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Image id required']);
        exit;
    }

    $imageId = (int) $_GET['id'];
    if ($imageId < 1) {
        http_response_code(400);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Invalid image id']);
        exit;
    }

    $stmt = $conn->prepare(
        "SELECT qi.id, qi.quote_id, qi.file_path, q.operator_id, e.user_id as customer_id
         FROM quote_images qi
         JOIN quotes q ON qi.quote_id = q.id
         JOIN enquiries e ON q.enquiry_id = e.id
         WHERE qi.id = ?"
    );
    $stmt->execute([$imageId]);
    $row = $stmt->fetch();

    if (!$row) {
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Image not found']);
        exit;
    }

    $canAccess = ($currentUser['role'] === 'admin')
        || ($currentUser['role'] === 'operator' && (int) $row['operator_id'] === (int) $currentUser['id'])
        || ($currentUser['role'] === 'customer' && (int) $row['customer_id'] === (int) $currentUser['id']);

    if (!$canAccess) {
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Access denied']);
        exit;
    }

    $fullPath = __DIR__ . '/../uploads/quote-images/' . $row['file_path'];
    if (!is_file($fullPath)) {
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'File not found']);
        exit;
    }

    $ext = strtolower(pathinfo($row['file_path'], PATHINFO_EXTENSION));
    $mimes = ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'];
    header('Content-Type: ' . ($mimes[$ext] ?? 'application/octet-stream'));
    header('Content-Length: ' . filesize($fullPath));
    readfile($fullPath);
    exit;
}

/**
 * POST - Upload images for a quote (operators only)
 */
if ($method === 'POST') {
    header('Content-Type: application/json');

    if ($currentUser['role'] !== 'operator') {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Operators only']);
        exit;
    }

    $quoteId = isset($_POST['quote_id']) ? (int) $_POST['quote_id'] : 0;
    if ($quoteId < 1) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'quote_id is required']);
        exit;
    }

    // Verify quote exists and belongs to this operator
    $stmt = $conn->prepare("SELECT id FROM quotes WHERE id = ? AND operator_id = ?");
    $stmt->execute([$quoteId, $currentUser['id']]);
    if (!$stmt->fetch()) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Quote not found or access denied']);
        exit;
    }

    // Current image count
    $countStmt = $conn->prepare("SELECT COUNT(*) FROM quote_images WHERE quote_id = ?");
    $countStmt->execute([$quoteId]);
    $currentCount = (int) $countStmt->fetchColumn();

    // Collect files (support both images[] and single image)
    $files = [];
    if (!empty($_FILES['images']) && is_array($_FILES['images']['name'])) {
        foreach ($_FILES['images']['name'] as $i => $name) {
            if ($_FILES['images']['error'][$i] === UPLOAD_ERR_OK && $name) {
                $files[] = [
                    'name' => $name,
                    'tmp_name' => $_FILES['images']['tmp_name'][$i],
                    'size' => $_FILES['images']['size'][$i],
                    'type' => $_FILES['images']['type'][$i],
                ];
            }
        }
    } elseif (!empty($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $files[] = [
            'name' => $_FILES['image']['name'],
            'tmp_name' => $_FILES['image']['tmp_name'],
            'size' => $_FILES['image']['size'],
            'type' => $_FILES['image']['type'],
        ];
    }

    if (empty($files)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'No image files uploaded']);
        exit;
    }

    if ($currentCount + count($files) > MAX_IMAGES_PER_QUOTE) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Maximum ' . MAX_IMAGES_PER_QUOTE . ' images per quote. Current: ' . $currentCount . ', requested: ' . count($files),
        ]);
        exit;
    }

    $uploadDir = __DIR__ . '/../uploads/quote-images/';
    if (!is_dir($uploadDir)) {
        if (!mkdir($uploadDir, 0755, true)) {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Upload directory unavailable']);
            exit;
        }
    }

    $insertStmt = $conn->prepare("INSERT INTO quote_images (quote_id, file_path, sort_order) VALUES (?, ?, ?)");
    $uploaded = [];
    $sortOrder = $currentCount + 1;

    foreach ($files as $file) {
        if ($sortOrder > MAX_IMAGES_PER_QUOTE) {
            break;
        }

        if ($file['size'] > MAX_FILE_BYTES) {
            continue; // skip oversized
        }

        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mime = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);
        if (!in_array($mime, ALLOWED_TYPES, true)) {
            continue;
        }

        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ALLOWED_EXT, true)) {
            continue;
        }

        $safeName = $quoteId . '_' . time() . '_' . $sortOrder . '.' . $ext;
        $dest = $uploadDir . $safeName;
        if (!move_uploaded_file($file['tmp_name'], $dest)) {
            continue;
        }

        $insertStmt->execute([$quoteId, $safeName, $sortOrder]);
        $imageId = (int) $conn->lastInsertId();
        $uploaded[] = ['id' => $imageId, 'sort_order' => $sortOrder];
        $sortOrder++;
    }

    if (empty($uploaded)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'No valid images (allowed: JPEG, PNG, WebP; max 5MB each)']);
        exit;
    }

    http_response_code(201);
    echo json_encode([
        'success' => true,
        'message' => 'Images uploaded',
        'uploaded' => $uploaded,
    ]);
    exit;
}

http_response_code(405);
header('Content-Type: application/json');
echo json_encode(['success' => false, 'message' => 'Method not allowed']);

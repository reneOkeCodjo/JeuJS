<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['user'])) {
    echo json_encode(['success' => false, 'message' => 'User not found']);
    exit;
}

require_once __DIR__ . '/../../database/ressources/connect-db.php';

$input = json_decode(file_get_contents('php://input'), true);
$white = (int)($input['white'] ?? -1);
$black = (int)($input['black'] ?? -1);

if ($white < 0 || $black < 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid score']);
    exit;
}

$winner = $white > $black ? 'white' : ($black > $white ? 'black' : 'draw');

try {
    $db = connectDatabase();
    $stmt = $db->prepare("INSERT INTO scores (user_id, white, black, winner) VALUES (:user_id, :white, :black, :winner)");

    $stmt->bindValue(':user_id', $_SESSION['user']['id']);
    $stmt->bindValue(':white', $white);
    $stmt->bindValue(':black', $black);
    $stmt->bindValue(':winner', $winner);
    $stmt->execute();


    echo json_encode(['success' => true, 'message' => 'Score saved']);
} catch (Exception $e) {

    echo json_encode(['success' => false, 'message' => 'Failed to save score']);
    exit;
}

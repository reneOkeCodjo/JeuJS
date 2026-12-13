<?php
function connectDatabase() {
    try {
        $db = new SQLite3(__DIR__ . '/../database.db');
        return $db;
    } catch (Exception $e) {
        throw new Exception('Could not connect to the database');
    }
}
?>
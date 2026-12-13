<?php
require_once 'connect-db.php';
function createTable()
{
    try {
        $db = connectDatabase();
        $db->exec("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, password TEXT, created_at TEXT, updated_at TEXT)");
    } catch (Exception $e) {
        throw new Exception('Could not create table');
    }
}

createTable();
?>
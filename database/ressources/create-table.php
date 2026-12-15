<?php
require_once 'connect-db.php';
function createTable()
{
    try {
        $db = connectDatabase();
        $db->exec("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, password TEXT, created_at TEXT, updated_at TEXT)");
        $db->exec("CREATE TABLE IF NOT EXISTS scores (id INTEGER PRIMARY KEY AUTOINCREMENT, white INTEGER, black INTEGER, created_at TEXT, updated_at TEXT)");
        $db->exec("DROP TABLE IF EXISTS scores");
        $db->exec("CREATE TABLE IF NOT EXISTS scores (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id INTEGER NOT NULL,
                    white INTEGER NOT NULL,
                    black INTEGER NOT NULL,
                    winner TEXT NOT NULL,
                    created_at TEXT DEFAULT CURRENT_TIMESTAMP
                )");
    } catch (Exception $e) {
        throw new Exception('Could not create table');
    }
}

createTable();

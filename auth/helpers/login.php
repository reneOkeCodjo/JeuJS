<?php
require_once __DIR__ . '/../../database/ressources/connect-db.php';

/**
 * Login user
 * @param string $username
 * @param string $password
 * @return array|false
 */
function loginUser(string $username, string $password)
{
    $db = connectDatabase();
    try {
        $sql = "select * from users where username = :username and password = :password";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':username', $username, SQLITE3_TEXT);
        $stmt->bindValue(':password', $password, SQLITE3_TEXT);
        $result = $stmt->execute();
        return $result->fetchArray();
    } catch (Exception $e) {
        throw new Exception('Could not login user');
    }
}

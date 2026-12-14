<?php
require_once __DIR__ . '/../../database/ressources/connect-db.php';

/**
 * Login user using sqlite database connection
 * @param string $username - The username to login with
 * @param string $password - The password to login with
 * @return array|false - The user data if the login is successful, false otherwise
 */
function loginUser(string $username, string $password)
{
    try {
        $db = connectDatabase();
        $sql = "select * from users where username = :username and password = :password";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':username', $username, SQLITE3_TEXT);
        $stmt->bindValue(':password', $password, SQLITE3_TEXT);
        $result = $stmt->execute();
        if ($result->fetchArray()) {
            return [
                'success' => true,
                'data' => [
                    'id' => $result->fetchArray()['id'],
                    'username' => $result->fetchArray()['username'],
                ],
            ];
        }
        return [
            'success' => false,
            'data' => null,
            'message' => "Invalid username or password"
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'data' => null,
            'message' => "Could not login user"
        ];
    }
}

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

        // Check if username exists
        $sql = "select id from users where username = :username";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':username', $username, SQLITE3_TEXT);
        $result = $stmt->execute();
        if (!$result->fetchArray()) {
            return [
                'success' => false,
                'data' => null,
                'message' => "Invalid username or password"
            ];
        }

        // Check if password is correct
        $sql = "select id, username, password from users where username = :username";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':username', $username, SQLITE3_TEXT);
        $result = $stmt->execute();
        $result = $result->fetchArray();
        $passwordHash = $result['password'];
        if (!password_verify($password, $passwordHash)) {
            return [
                'success' => false,
                'data' => null,
                'message' => "Invalid password"
            ];
        }

        // Return user data
        return [
            'success' => true,
            'data' => [
                'id' => $result['id'],
                'username' => $result['username'],
            ],
            'message' => "User logged in successfully"
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'data' => null,
            'message' => "Could not login user"
        ];
    }
}

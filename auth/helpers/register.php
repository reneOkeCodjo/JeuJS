<?php
require_once __DIR__ . '/../../database/ressources/connect-db.php';
require_once __DIR__ . '/checker.php';

/**
 * Validate password
 * @param string $password
 * @return bool
 */
function validatePassword(string $password)
{
    $passwordPattern = [
        'Uppercase' => '/[A-Z]/',
        'Lowercase' => '/[a-z]/',
        'Number' => '/[0-9]/',
        'Special_Character' => '/[!@#$%^&*()_+\-=\[\]{};\':"\\|,.\/?]/',
    ];

    return checker($passwordPattern, $password, function ($key) {
        throw new Exception('Password must contain at least one ' . $key);
    });
}

/**
 * Validate username
 * @param string $username
 * @return bool
 */
function validateUsername(string $username)
{
    $usernamePattern = [
        'Length' => '/^.{3,20}$/',
        'Letters_And_Numbers' => '/^[a-zA-Z0-9]+$/',
    ];
    return checker($usernamePattern, $username, function ($key) {
        throw new Exception('Username must contain at least one ' . $key);
    });
}

/**
 * Validate register credentials
 * @param string $username
 * @param string $password
 * @return array
 */
function validateRegisterCredentials(string $username, string $password)
{
    try {
        validateUsername($username);
        validatePassword($password);
        return [$username, $password];
    } catch (Exception $e) {
        throw new Exception('Invalid credentials');
    }
}

/**
 * Register user
 * @param string $username
 * @param string $password
 * @return int|false
 */
function registerUser(string $username, string $password)
{

    try {
        [$username, $password] = validateRegisterCredentials($username, $password);
        $db = connectDatabase();

        // Check if username already exists
        $sql = "select id from users where username = :username";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':username', $username, SQLITE3_TEXT);
        $result = $stmt->execute();
        if ($result->fetchArray()) {
            return [
                'success' => false,
                'data' => null,
                'message' => "Username already exists"
            ];
        }

        // Insert user into database
        $sql = "insert into users (username, password) values (:username, :password)";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':username', $username, SQLITE3_TEXT);

        // Hash password
        $password = password_hash($password, PASSWORD_DEFAULT);
        $stmt->bindValue(':password', $password, SQLITE3_TEXT);
        $stmt->execute();
        return [
            'success' => true,
            'data' => [
                'id' => $db->lastInsertRowId(),
            ],
            'message' => "User registered successfully"
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => "Could not register user"
        ];
    }
}

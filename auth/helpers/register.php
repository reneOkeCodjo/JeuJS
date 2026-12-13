<?php
require_once __DIR__ . '/../../database/ressources/connect-db.php';
require_once __DIR__ . '/checker.php';


function validatePassword(string $password)
{
    $passwordPattern = [
        'Uppercase' => '/[A-Z]/',
        'Lowercase' => '/[a-z]/',
        'Number' => '/[0-9]/',
        'Special_Character' => '/[!@#$%^&*()_+\-=\[\]{};\':"\\|,.\/?]/',
    ];

    return checker($passwordPattern, $password, function($key){
        throw new Exception('Password must contain at least one ' . $key);
    });
}

function validateUsername(string $username){
    $usernamePattern = [
        'Length' => '/^.{3,20}$/',
        'Letters_And_Numbers' => '/^[a-zA-Z0-9]+$/',
    ];
    return checker($usernamePattern, $username, function($key){
        throw new Exception('Username must contain at least one ' . $key);
    });
}

function validateRegisterCredentials(string $username, string $password){
    validateUsername($username);
    validatePassword($password);
    return [$username, $password];
}

/**
 * Register user
 * @param string $username
 * @param string $password
 * @return int|false
 */
function registerUser(string $username, string $password)
{
    [$username, $password] = validateRegisterCredentials($username, $password);
    $db = connectDatabase();
    try {
        $sql = "insert into users (username, password) values (:username, :password)";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':username', $username, SQLITE3_TEXT);
        $stmt->bindValue(':password', $password, SQLITE3_TEXT);
        $result = $stmt->execute();
        return $db->lastInsertRowId();  // return the id of the inserted user
    } catch (Exception $e) {
        throw new Exception('Could not register user');
    }
}
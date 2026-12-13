<?php
require_once __DIR__ . '/../database/ressources/connect-db.php';
/**
 * Login user
 * @param string $username
 * @param string $password
 * @param SQLite3 $db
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

/**
 * Register user
 * @param string $username
 * @param string $password
 * @param SQLite3 $db
 * @return array|false
 */
function registerUser(string $username, string $password)
{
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


$page = "login";
if (isset($_GET['action']) && $_GET['action'] == 'register') {
    $page = 'register';
}

/*******************************
 * Main function
 ******************************** */
$message = "";
if (!empty($_POST)) {
    if (isset($_POST['username']) && isset($_POST['password'])) {
        $username = $_POST['username'];
        $password = $_POST['password'];
        $action = $_POST['action'];
        if ($action == 'login') {
        $user = loginUser($username, $password);
            if ($user) {
                // start sessions
                session_start();
                $_SESSION['user'] = $user;
                header('Location: /game');
            } else {
                $message = 'Login failed';
            }
        } else if ($action == 'register') {
            $user = registerUser($username, $password);
            if ($user) {
                // start sessions
                session_start();
                $_SESSION['user'] = $user;
                header('Location: /game');
            }
        }
    }
}

?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo ucfirst($page); ?> Page</title>
    <link rel="stylesheet" href="../assets/css/styles.css">
</head>

<body>
    <div class="container">
        <h1><?php echo ucfirst($page); ?></h1>
        <form action="/auth/index.php" method="post" id="form">
            <!-- message -->
            <p id="message"><?php echo $message; ?></p>

            <!-- username group -->
            <div class="user-group">
                <label for="username">Username</label>
                <input type="text" name="username" id="username" placeholder="Username">
                <p id="username-error"></p>
            </div>

            <!-- password group -->
            <div class="password-group">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Password">
                <p id="password-error"></p>
            </div>

            <!-- submit button --> 
            <button type="submit"><?php echo ucfirst($page); ?></button>
            <input type="hidden" name="action" value="<?php echo $page; ?>">

            <!-- links -->
            <?php if (isset($page) && $page == 'register') { ?>
                <p>Already have an account? <a href="auth?action=login">Login</a></p>
            <?php } else if (isset($page) && $page == 'login') { ?>
                <p>Don't have an account? <a href="auth?action=register">Register</a></p>
            <?php } ?>

        </form>
    </div>
    <script type="module" src="../assets/scripts/form-validator/form-validator.js"></script>
</body>

</html>
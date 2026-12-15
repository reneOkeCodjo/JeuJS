<?php
require_once __DIR__ . '/helpers/login.php';
require_once __DIR__ . '/helpers/register.php';

$page = "login";
// If the action of the request is 'register', change the page to 'register'
if (isset($_GET['action']) && $_GET['action'] == 'register') {
    $page = 'register';
}

/*******************************
 * Main function
 ******************************** */
$message = "";

if (!empty($_POST)) {
    // Check if the action is set
    if (isset($_POST['action'])) {
        // Initialize the response
        $response = null;
        // Switch the action
        switch ($_POST['action']) {
            // Login action
            case 'login':
                $response = loginUser($_POST['username'], $_POST['password']);
                break;
            // Register action
            case 'register':
                $response = registerUser($_POST['username'], $_POST['password']);
                break;
            default:
                // Initialize the response
                $response = [
                    'success' => false,
                    'data' => null,
                    'message' => "Invalid action"
                ];
                break;
        }
        // Check if the response is successful
        if ($response['success']) {
            // Start the session
            session_start();
            $_SESSION['user'] = $response['data'];
            header('Location: /');
        } else {
            // Set the message
            $message = $response['message'];
        }
    }
}

?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Title of the page (Login or Register) -->
    <title><?php echo ucfirst($page); ?> Page</title>
    <link rel="stylesheet" href="../assets/css/styles.css">
</head>

<body>
    <div class="container">
        <!-- Main title of the page (Login or Register) -->
        <h1><?php echo ucfirst($page); ?></h1>
        <!-- Form to login or register the user -->
        <form method="post" id="form">
            <!-- message -->
            <p id="message"><?php echo $message; ?></p>

            <!-- username group -->
            <div class="user-group">
                <label for="username">Username</label>
                <input type="text" name="username" id="username" placeholder="Username" required>
                <!-- Error section for username -->
                <p id="username-error"></p>
            </div>

            <!-- password group -->
            <div class="password-group">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Password" required>
                <!-- Error section for password -->
                <p id="password-error"></p>
            </div>

            <!-- submit button -->
            <button type="submit"><?php echo ucfirst($page); ?></button>
            <input type="hidden" name="action" value="<?php echo $page; ?>">

            <!-- links (Redirect to the login or register page based on the current page) -->
            <?php if (isset($page) && $page == 'register') { ?>
                <p>Already have an account? <a href="auth?action=login">Login</a></p>
            <?php } else if (isset($page) && $page == 'login') { ?>
                <p>Don't have an account? <a href="auth?action=register">Register</a></p>
            <?php } ?>
        </form>
        <!-- End of form -->
    </div>

    <!-- scripts (Load the appropriate validator script based on the current page) -->
    <?php if (isset($page) && $page == 'register') { ?>
        <script type="module" src="../assets/scripts/form-validator/register-validator.js"></script>
    <?php } else if (isset($page) && $page == 'login') { ?>
        <script type="module" src="../assets/scripts/form-validator/login-validator.js"></script>
    <?php } ?>
</body>

</html>
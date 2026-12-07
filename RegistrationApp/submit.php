
<?php

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.php");
    exit();
}

// Collect form data
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$phone = trim($_POST["phone"] ?? "");
$dob = trim($_POST["dob"] ?? "");
$gender = $_POST["gender"] ?? "";
$course = $_POST["course"] ?? "";
$address = trim($_POST["address"] ?? "");
$password = $_POST["password"] ?? "";
$confirm_password = $_POST["confirm_password"] ?? "";

$errors = [];

// Name validation
if (!preg_match("/^[A-Za-z ]{3,50}$/", $name)) {
    $errors[] = "Full name must contain 3-50 letters and spaces only.";
}

// Email validation
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Please enter a valid email address.";
}

// Phone validation
if (!preg_match("/^[6-9][0-9]{9}$/", $phone)) {
    $errors[] = "Enter a valid 10-digit Indian mobile number.";
}

// Date of birth validation
$date = DateTime::createFromFormat('!Y-m-d', $dob);
$dateErrors = DateTime::getLastErrors();

$validDate = $date &&
    $date->format('Y-m-d') === $dob &&
    ($dateErrors === false ||
    ($dateErrors['warning_count'] === 0 &&
     $dateErrors['error_count'] === 0));

if (!$validDate) {
    $errors[] = "Please enter a valid date of birth.";
} else {
    $today = new DateTime('today');

    if ($date > $today) {
        $errors[] = "Date of birth cannot be in the future.";
    } elseif ($date->diff($today)->y < 18) {
        $errors[] = "You must be at least 18 years old.";
    }
}

// Gender validation
if (!in_array($gender, ["Male", "Female", "Other"], true)) {
    $errors[] = "Please select a valid gender.";
}

// Course validation
$courses = [
    "Computer Science",
    "Information Science",
    "Electronics",
    "Mechanical",
    "Civil"
];

if (!in_array($course, $courses, true)) {
    $errors[] = "Please select a valid course.";
}

// Address validation
if (strlen($address) < 10 || strlen($address) > 200) {
    $errors[] = "Address must contain 10-200 characters.";
}

// Password validation
if (
    strlen($password) < 8 ||
    strlen($password) > 64 ||
    !preg_match("/[A-Z]/", $password) ||
    !preg_match("/[a-z]/", $password) ||
    !preg_match("/[0-9]/", $password)
) {
    $errors[] = "Password must contain 8-64 characters, including uppercase, lowercase and a number.";
}

// Confirm password validation
if ($password !== $confirm_password) {
    $errors[] = "Password and confirm password do not match.";
}

// Escape output
function clean($value) {
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Result</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

<div class="page">
<div class="form-card result">

<?php if (!empty($errors)): ?>

    <h2 style="color:#dc3545;">Registration Failed</h2>

    <p class="success" style="color:#dc3545;">
        Please correct the following errors:
    </p>

    <div class="server-errors">
        <ul>
            <?php foreach ($errors as $error): ?>
                <li><?= clean($error) ?></li>
            <?php endforeach; ?>
        </ul>
    </div>

    <a href="index.php" class="back">Go Back and Correct Details</a>

<?php else: ?>

    <div class="logo">SR</div>

    <h2>Registration Successful!</h2>

    <p class="success">
        Your application has been submitted successfully.
    </p>

    <h3>Application Details</h3>

    <div class="details">

        <p><strong>Full Name:</strong> <?= clean($name) ?></p>

        <p><strong>Email Address:</strong> <?= clean($email) ?></p>

        <p><strong>Phone Number:</strong> <?= clean($phone) ?></p>

        <p><strong>Date of Birth:</strong> <?= clean($dob) ?></p>

        <p><strong>Gender:</strong> <?= clean($gender) ?></p>

        <p><strong>Course:</strong> <?= clean($course) ?></p>

        <p><strong>Address:</strong> <?= clean($address) ?></p>

    </div>

    <p class="note">
        Your password is kept private and is not displayed.
    </p>

    <a href="index.php" class="back">Back to Registration</a>

<?php endif; ?>

</div>
</div>

</body>
</html>

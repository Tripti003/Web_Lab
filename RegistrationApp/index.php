
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Registration</title>

    <link rel="stylesheet" href="style.css">
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="script.js" defer></script>
</head>
<body>

<div class="page">
    <div class="form-card">

        <div class="form-header">
<div class="logo">
    <span>🎓</span>
</div>            <h1>Student Registration</h1>
            <p>Complete the form below to submit your application.</p>
        </div>

        <form id="registrationForm" action="submit.php" method="POST" novalidate>

            <div class="section-title">Personal Information</div>

            <div class="form-group">
                <label for="name">Full Name <span>*</span></label>
                <input type="text" id="name" name="name"
                       placeholder="Enter your full name"
                       minlength="3" maxlength="50" required>
                <small class="error" id="nameError"></small>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="email">Email Address <span>*</span></label>
                    <input type="email" id="email" name="email"
                           placeholder="example@gmail.com" required>
                    <small class="error" id="emailError"></small>
                </div>

                <div class="form-group">
                    <label for="phone">Phone Number <span>*</span></label>
                    <input type="tel" id="phone" name="phone"
                           placeholder="10 digit number"
                           maxlength="10" inputmode="numeric" required>
                    <small class="error" id="phoneError"></small>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="dob">Date of Birth <span>*</span></label>
                    <input type="date" id="dob" name="dob" required>
                    <small class="error" id="dobError"></small>
                </div>

                <div class="form-group">
                    <label for="gender">Gender <span>*</span></label>
                    <select id="gender" name="gender" required>
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                    <small class="error" id="genderError"></small>
                </div>
            </div>

            <div class="section-title">Academic Information</div>

            <div class="form-group">
                <label for="course">Select Course <span>*</span></label>
                <select id="course" name="course" required>
                    <option value="">Choose your course</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Science">Information Science</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Civil">Civil</option>
                </select>
                <small class="error" id="courseError"></small>
            </div>

            <div class="form-group">
                <label for="address">Address <span>*</span></label>
                <textarea id="address" name="address"
                          placeholder="Enter your complete address"
                          minlength="10" maxlength="200" required></textarea>
                <small class="error" id="addressError"></small>
            </div>

            <div class="section-title">Account Security</div>

            <div class="form-group">
                <label for="password">Password <span>*</span></label>
                <div class="password-box">
                    <input type="password" id="password" name="password"
                           placeholder="Create a password"
                           minlength="8" maxlength="64" required>
                    <button type="button" class="toggle-password"
                            data-target="password">Show</button>
                </div>
                <small class="hint">
                    Minimum 8 characters, including uppercase, lowercase and a number.
                </small>
                <small class="error" id="passwordError"></small>
            </div>

            <div class="form-group">
                <label for="confirm_password">Confirm Password <span>*</span></label>
                <div class="password-box">
                    <input type="password" id="confirm_password"
                           name="confirm_password"
                           placeholder="Re-enter your password" required>
                    <button type="button" class="toggle-password"
                            data-target="confirm_password">Show</button>
                </div>
                <small class="error" id="confirm_passwordError"></small>
            </div>

            <button type="submit" class="submit-btn">
                Submit Application
            </button>

            <button type="reset" class="reset-btn">
                Clear Form
            </button>

            <p class="footer-note">Fields marked * are compulsory.</p>

        </form>
    </div>
</div>

</body>
</html>

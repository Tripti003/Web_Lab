
$(document).ready(function () {

    // Calculate the latest eligible date of birth (18 years ago)
    function getMaxDOB() {
        let today = new Date();
        let year = today.getFullYear() - 18;
        let month = today.getMonth();
        let day = today.getDate();

        let cutoff = new Date(year, month, day);

        // Handle leap-year birthdays
        if (cutoff.getMonth() !== month) {
            cutoff = new Date(year, month + 1, 0);
        }

        let y = cutoff.getFullYear();
        let m = String(cutoff.getMonth() + 1).padStart(2, "0");
        let d = String(cutoff.getDate()).padStart(2, "0");

        return `${y}-${m}-${d}`;
    }

    $("#dob").attr("max", getMaxDOB());

    // Display a specific error below the field
    function showError(field, message) {
        $("#" + field + "Error").text(message);
        $("#" + field).removeClass("valid").addClass("invalid");
    }

    // Clear error
    function clearError(field) {
        $("#" + field + "Error").text("");
        $("#" + field).removeClass("invalid").addClass("valid");
    }

    // Validate individual fields
    function validateField(field) {

        let value = $("#" + field).val();
        let trimmed = value.trim();

        switch (field) {

            case "name":
                if (trimmed === "") {
                    showError(field, "Full name is required.");
                } else if (!/^[A-Za-z ]{3,50}$/.test(trimmed)) {
                    showError(field, "Name must contain 3-50 letters and spaces only.");
                } else {
                    clearError(field);
                }
                break;

            case "email":
                if (trimmed === "") {
                    showError(field, "Email address is required.");
                } else if (!$("#email")[0].checkValidity()) {
                    showError(field, "Enter a valid email, e.g. name@gmail.com.");
                } else {
                    clearError(field);
                }
                break;

            case "phone":
                if (trimmed === "") {
                    showError(field, "Phone number is required.");
                } else if (!/^[6-9][0-9]{9}$/.test(trimmed)) {
                    showError(field, "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.");
                } else {
                    clearError(field);
                }
                break;

            case "dob":
                if (value === "") {
                    showError(field, "Date of birth is required.");
                } else {
                    let selected = new Date(value + "T00:00:00");
                    let today = new Date();
                    today.setHours(0, 0, 0, 0);

                    let age = today.getFullYear() - selected.getFullYear();

                    if (
                        today.getMonth() < selected.getMonth() ||
                        (today.getMonth() === selected.getMonth() &&
                         today.getDate() < selected.getDate())
                    ) {
                        age--;
                    }

                    if (selected > today) {
                        showError(field, "Date of birth cannot be in the future.");
                    } else if (age < 18) {
                        showError(field, "You must be at least 18 years old to register.");
                    } else {
                        clearError(field);
                    }
                }
                break;

            case "gender":
                if (value === "") {
                    showError(field, "Please select your gender.");
                } else {
                    clearError(field);
                }
                break;

            case "course":
                if (value === "") {
                    showError(field, "Please select a course.");
                } else {
                    clearError(field);
                }
                break;

            case "address":
                if (trimmed === "") {
                    showError(field, "Address is required.");
                } else if (trimmed.length < 10) {
                    showError(field, "Address must contain at least 10 characters.");
                } else if (trimmed.length > 200) {
                    showError(field, "Address cannot exceed 200 characters.");
                } else {
                    clearError(field);
                }
                break;

            case "password":
                if (value === "") {
                    showError(field, "Password is required.");
                } else if (value.length < 8 || value.length > 64) {
                    showError(field, "Password must contain 8-64 characters.");
                } else if (!/[A-Z]/.test(value)) {
                    showError(field, "Include at least one uppercase letter.");
                } else if (!/[a-z]/.test(value)) {
                    showError(field, "Include at least one lowercase letter.");
                } else if (!/[0-9]/.test(value)) {
                    showError(field, "Include at least one number.");
                } else {
                    clearError(field);
                }

                if ($("#confirm_password").val() !== "") {
                    validateField("confirm_password");
                }
                break;

            case "confirm_password":
                if (value === "") {
                    showError(field, "Please confirm your password.");
                } else if (value !== $("#password").val()) {
                    showError(field, "Passwords do not match.");
                } else {
                    clearError(field);
                }
                break;
        }

        return $("#" + field + "Error").text() === "";
    }

    let fields = [
        "name", "email", "phone", "dob",
        "gender", "course", "address",
        "password", "confirm_password"
    ];

    // Validate when user leaves a field
    fields.forEach(function (field) {
        $("#" + field).on("blur", function () {
            validateField(field);
        });
    });

    // Validate while typing/changing
    $("#name, #email, #phone, #address, #password, #confirm_password")
        .on("input", function () {
            validateField(this.id);
        });

    $("#dob, #gender, #course").on("change", function () {
        validateField(this.id);
    });

    // Validate all fields on submission
    $("#registrationForm").on("submit", function (event) {

        let valid = true;

        fields.forEach(function (field) {
            if (!validateField(field)) {
                valid = false;
            }
        });

        if (!valid) {
            event.preventDefault();

            let firstError = $(".invalid").first();

            if (firstError.length) {
                firstError[0].scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
                firstError.trigger("focus");
            }
        }
    });

    // Show / hide password
    $(".toggle-password").click(function () {
        let target = $(this).data("target");
        let input = $("#" + target);

        if (input.attr("type") === "password") {
            input.attr("type", "text");
            $(this).text("Hide");
        } else {
            input.attr("type", "password");
            $(this).text("Show");
        }
    });

    // Reset all validation messages
    $("#registrationForm").on("reset", function () {
        setTimeout(function () {
            $(".error").text("");
            $("input, select, textarea")
                .removeClass("invalid valid");

            $(".toggle-password").text("Show");
        }, 0);
    });

});

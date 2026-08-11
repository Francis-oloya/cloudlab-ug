/* =========================================================
   CLOUDLAB UG
   AUTHENTICATION JAVASCRIPT
   File: js/auth.js
========================================================= */


/* =========================================================
   1. WAIT FOR PAGE TO LOAD
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       2. LOGIN FORM
    ===================================================== */

    const loginForm =
        document.getElementById("login-form");


    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const emailInput =
                    document.getElementById(
                        "login-email"
                    );

                const passwordInput =
                    document.getElementById(
                        "login-password"
                    );

                const message =
                    document.getElementById(
                        "login-message"
                    );


                if (!emailInput || !passwordInput) {

                    return;

                }


                const email =
                    emailInput.value.trim();

                const password =
                    passwordInput.value;


                if (!email || !password) {

                    showMessage(
                        message,
                        "Please enter your email and password.",
                        "error"
                    );

                    return;

                }


                if (!isValidEmail(email)) {

                    showMessage(
                        message,
                        "Please enter a valid email address.",
                        "error"
                    );

                    return;

                }


                showMessage(
                    message,
                    "Login details are valid. Firebase authentication will be connected next.",
                    "success"
                );

            }
        );

    }


    /* =====================================================
       3. REGISTRATION FORM
    ===================================================== */

    const registerForm =
        document.getElementById("register-form");


    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                /* -----------------------------------------
                   Get form elements
                ------------------------------------------ */

                const fullNameInput =
                    document.getElementById(
                        "full-name"
                    );

                const emailInput =
                    document.getElementById(
                        "register-email"
                    );

                const accountTypeInput =
                    document.getElementById(
                        "account-type"
                    );

                const institutionCodeInput =
                    document.getElementById(
                        "institution-code"
                    );

                const passwordInput =
                    document.getElementById(
                        "register-password"
                    );

                const confirmPasswordInput =
                    document.getElementById(
                        "confirm-password"
                    );

                const termsInput =
                    document.getElementById(
                        "terms"
                    );

                const message =
                    document.getElementById(
                        "register-message"
                    );


                /* -----------------------------------------
                   Full name
                ------------------------------------------ */

                if (!fullNameInput.value.trim()) {

                    showMessage(
                        message,
                        "Please enter your full name.",
                        "error"
                    );

                    fullNameInput.focus();

                    return;

                }


                /* -----------------------------------------
                   Email
                ------------------------------------------ */

                const email =
                    emailInput.value.trim();


                if (!email) {

                    showMessage(
                        message,
                        "Please enter your email address.",
                        "error"
                    );

                    emailInput.focus();

                    return;

                }


                if (!isValidEmail(email)) {

                    showMessage(
                        message,
                        "Please enter a valid email address.",
                        "error"
                    );

                    emailInput.focus();

                    return;

                }


                /* -----------------------------------------
                   Account type
                ------------------------------------------ */

                const accountType =
                    accountTypeInput.value;


                if (!accountType) {

                    showMessage(
                        message,
                        "Please select your account type.",
                        "error"
                    );

                    accountTypeInput.focus();

                    return;

                }


                /* -----------------------------------------
                   Institution code
                ------------------------------------------ */

                const institutionCode =
                    institutionCodeInput.value.trim();


                if (
                    accountType === "institution" &&
                    !institutionCode
                ) {

                    showMessage(
                        message,
                        "Please enter your institution code.",
                        "error"
                    );

                    institutionCodeInput.focus();

                    return;

                }


                /* -----------------------------------------
                   PASSWORD CHECK
                   
                   Checked ONLY after clicking
                   Create Account.
                ------------------------------------------ */

                const password =
                    passwordInput.value;


                const passwordResult =
                    checkPassword(password);


                if (!passwordResult.valid) {

                    showMessage(
                        message,
                        passwordResult.message,
                        "error"
                    );

                    passwordInput.focus();

                    return;

                }


                /* -----------------------------------------
                   Confirm password
                ------------------------------------------ */

                const confirmPassword =
                    confirmPasswordInput.value;


                if (
                    password !==
                    confirmPassword
                ) {

                    showMessage(
                        message,
                        "The passwords do not match.",
                        "error"
                    );

                    confirmPasswordInput.focus();

                    return;

                }


                /* -----------------------------------------
                   Terms
                ------------------------------------------ */

                if (!termsInput.checked) {

                    showMessage(
                        message,
                        "Please agree to the terms and conditions.",
                        "error"
                    );

                    termsInput.focus();

                    return;

                }


                /* -----------------------------------------
                   EVERYTHING PASSED
                ------------------------------------------ */

                showMessage(
                    message,
                    "All registration details are valid. Firebase account creation will be connected next.",
                    "success"
                );


                console.log(
                    "Registration data:",
                    {
                        fullName:
                            fullNameInput.value.trim(),

                        email:
                            email,

                        accountType:
                            accountType,

                        institutionCode:
                            institutionCode
                    }
                );

            }
        );

    }


    /* =====================================================
       4. ACCOUNT TYPE
    ===================================================== */

    const accountType =
        document.getElementById(
            "account-type"
        );

    const institutionGroup =
        document.getElementById(
            "institution-code-group"
        );

    const institutionCode =
        document.getElementById(
            "institution-code"
        );


    if (
        accountType &&
        institutionGroup &&
        institutionCode
    ) {

        institutionGroup.style.display =
            "none";

        institutionCode.required =
            false;


        accountType.addEventListener(
            "change",
            () => {

                if (
                    accountType.value ===
                    "institution"
                ) {

                    institutionGroup.style.display =
                        "block";

                    institutionCode.required =
                        true;

                } else {

                    institutionGroup.style.display =
                        "none";

                    institutionCode.required =
                        false;

                    institutionCode.value =
                        "";

                }

            }
        );

    }


    /* =====================================================
       5. SHOW / HIDE PASSWORD
    ===================================================== */

    const passwordToggles =
        document.querySelectorAll(
            ".password-toggle"
        );


    passwordToggles.forEach(
        (toggle) => {

            toggle.addEventListener(
                "click",
                () => {

                    const targetId =
                        toggle.getAttribute(
                            "data-target"
                        );


                    const passwordInput =
                        document.getElementById(
                            targetId
                        );


                    if (!passwordInput) {

                        return;

                    }


                    if (
                        passwordInput.type ===
                        "password"
                    ) {

                        passwordInput.type =
                            "text";

                        toggle.textContent =
                            "Hide";

                        toggle.setAttribute(
                            "aria-label",
                            "Hide password"
                        );

                    } else {

                        passwordInput.type =
                            "password";

                        toggle.textContent =
                            "Show";

                        toggle.setAttribute(
                            "aria-label",
                            "Show password"
                        );

                    }

                }
            );

        }
    );


    /* =====================================================
       6. FORGOT PASSWORD
    ===================================================== */

    const resetPasswordForm =
        document.getElementById(
            "reset-password-form"
        );


    if (resetPasswordForm) {

        resetPasswordForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const emailInput =
                    document.getElementById(
                        "reset-email"
                    );

                const message =
                    document.getElementById(
                        "reset-message"
                    );


                if (!emailInput) {

                    return;

                }


                const email =
                    emailInput.value.trim();


                if (!email) {

                    showMessage(
                        message,
                        "Please enter your email address.",
                        "error"
                    );

                    return;

                }


                if (!isValidEmail(email)) {

                    showMessage(
                        message,
                        "Please enter a valid email address.",
                        "error"
                    );

                    return;

                }


                showMessage(
                    message,
                    "Your password reset request is valid. Firebase password recovery will be connected next.",
                    "success"
                );

            }
        );

    }

});


/* =========================================================
   7. EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}


/* =========================================================
   8. PASSWORD VALIDATION
========================================================= */

function checkPassword(password) {


    /* Minimum 8 characters */

    if (password.length < 8) {

        return {
            valid: false,
            message:
                "Password must be at least 8 characters long."
        };

    }


    /* Lowercase */

    if (!/[a-z]/.test(password)) {

        return {
            valid: false,
            message:
                "Password must contain at least one lowercase letter."
        };

    }


    /* Uppercase */

    if (!/[A-Z]/.test(password)) {

        return {
            valid: false,
            message:
                "Password must contain at least one uppercase letter."
        };

    }


    /* Number */

    if (!/[0-9]/.test(password)) {

        return {
            valid: false,
            message:
                "Password must contain at least one number."
        };

    }


    /* Punctuation */

    if (!/[.,;:!?]/.test(password)) {

        return {
            valid: false,
            message:
                "Password must contain at least one punctuation mark such as !, ?, ., or ,."
        };

    }


    /* Symbol */

    if (!/[@#$%&*+\-_]/.test(password)) {

        return {
            valid: false,
            message:
                "Password must contain at least one symbol such as @, #, $, %, &, *, +, or _."
        };

    }


    return {
        valid: true,
        message:
            "Password meets all requirements."
    };

}


/* =========================================================
   9. MESSAGE DISPLAY
========================================================= */

function showMessage(
    element,
    message,
    type
) {

    if (!element) {

        return;

    }


    element.textContent =
        message;

    element.className =
        "form-message " + type;

}
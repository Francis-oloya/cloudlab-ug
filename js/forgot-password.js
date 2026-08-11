```javascript
/* =========================================================
   CLOUDLAB UG
   FORGOT PASSWORD
========================================================= */

const resetPasswordForm =
    document.getElementById("reset-password-form");


if (resetPasswordForm) {

    const resetEmail =
        document.getElementById("reset-email");

    const resetMessage =
        document.getElementById("reset-message");

    const resetButton =
        resetPasswordForm.querySelector(".auth-submit");


    /* =====================================================
       FORM SUBMISSION
    ===================================================== */

    resetPasswordForm.addEventListener("submit", function (event) {

        event.preventDefault();


        /* ================================================
           GET EMAIL
        ================================================ */

        const email =
            resetEmail.value.trim();


        /* ================================================
           CLEAR PREVIOUS MESSAGE
        ================================================ */

        resetMessage.textContent = "";

        resetMessage.className = "form-message";


        /* ================================================
           VALIDATE EMAIL
        ================================================ */

        if (email === "") {

            showResetMessage(
                "Please enter your email address.",
                "error"
            );

            resetEmail.focus();

            return;
        }


        /* ================================================
           EMAIL FORMAT VALIDATION
        ================================================ */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            showResetMessage(
                "Please enter a valid email address.",
                "error"
            );

            resetEmail.focus();

            return;
        }


        /* ================================================
           LOADING STATE
        ================================================ */

        resetButton.disabled = true;

        resetButton.textContent =
            "Sending...";


        /* ================================================
           FRONTEND DEMO
           
           Firebase password reset will be connected here
           later.
        ================================================ */

        setTimeout(() => {

            showResetMessage(
                "If an account exists with this email, " +
                "password reset instructions have been sent.",
                "success"
            );


            resetButton.disabled = false;

            resetButton.textContent =
                "Send Reset Link";


            resetPasswordForm.reset();


        }, 1500);

    });


    /* =====================================================
       SHOW MESSAGE
    ===================================================== */

    function showResetMessage(message, type) {

        resetMessage.textContent = message;

        resetMessage.classList.add(type);

    }

}
```

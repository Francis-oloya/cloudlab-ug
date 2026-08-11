```javascript
/* =========================================================
   CLOUDLAB UG
   VIRTUAL LABS JAVASCRIPT
   File: js/virtual-labs.js
========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       DEPARTMENT SELECTION
    ===================================================== */

    const departments =
        document.querySelectorAll(".department-option");


    departments.forEach(function (department) {

        department.addEventListener("click", function () {

            /* Remove active state from all */

            departments.forEach(function (item) {

                item.classList.remove("selected");

            });


            /* Add active state */

            department.classList.add("selected");


            /* Get selected department */

            const selected =
                department.querySelector("span");

            if (selected) {

                console.log(
                    "Department:",
                    selected.textContent.trim()
                );

            }

        });

    });



    /* =====================================================
       DURATION SELECTION
    ===================================================== */

    const durations =
        document.querySelectorAll(".duration-option");


    durations.forEach(function (duration) {

        duration.addEventListener("click", function () {

            /* Remove active state */

            durations.forEach(function (item) {

                item.classList.remove("selected");

            });


            /* Add active state */

            duration.classList.add("selected");


            /* Get selected duration */

            const selected =
                duration.querySelector("strong");

            if (selected) {

                console.log(
                    "Duration:",
                    selected.textContent.trim()
                );

            }

        });

    });



    /* =====================================================
       SOFTWARE SELECTOR
    ===================================================== */

    const software =
        document.getElementById("software");


    if (software) {

        software.addEventListener(
            "change",
            function () {

                console.log(
                    "Software:",
                    software.value
                );

            }
        );

    }



    /* =====================================================
       CATEGORY "EXPLORE" BUTTONS
    ===================================================== */

    const exploreLinks =
        document.querySelectorAll(
            ".lab-category-card a"
        );


    exploreLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                /*
                 * The HTML already sends the user
                 * to #department.
                 *
                 * We simply allow the normal
                 * browser behavior.
                 */

                console.log(
                    "Opening lab selector"
                );

            }
        );

    });



    /* =====================================================
       INITIAL STATE
    ===================================================== */

    console.log(
        "CloudLab Virtual Labs loaded successfully."
    );

});
```

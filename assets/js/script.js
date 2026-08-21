/* =====================================================
   FATIMA SIDDIQUA PORTFOLIO
   JavaScript
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("show");

    });


    /* Close menu when link is clicked */

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

        });

    });

}


/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value.trim();


        const email =
            document.getElementById("email").value.trim();


        const subject =
            document.getElementById("subject").value.trim();


        const message =
            document.getElementById("message").value.trim();


        const formMessage =
            document.getElementById("formMessage");


        if (!name ||
            !email ||
            !subject ||
            !message) {

            formMessage.textContent =
                "Please fill in all fields.";

            return;

        }


        formMessage.textContent =
            "Thank you! Your message has been received.";


        contactForm.reset();

    });

}


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".skill-box, .project-card, .experience-card, .education-card, .research-card"
    );


const revealObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },

        {

            threshold: 0.15

        }

    );


revealElements.forEach(function (element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* =====================================================
   CURRENT YEAR
===================================================== */

const yearElements =
    document.querySelectorAll(".copyright");


yearElements.forEach(function (element) {

    const currentYear =
        new Date().getFullYear();


    element.innerHTML =
        `© ${currentYear} Fatima Siddiqua. All Rights Reserved.`;

});
/* =====================================================
   FATIMA SIDDIQUA PORTFOLIO - JavaScript
===================================================== */

/* MOBILE MENU */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });
    });
}

/* CONTACT FORM - opens the visitor's email app with the details filled in */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        const body = "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message;
        const mailtoLink =
            "mailto:fatimasiddiqua9494@gmail.com?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(body);

        formMessage.textContent = "Thank you, " + name + "! Opening your email app to send the message...";
        window.location.href = mailtoLink;
        contactForm.reset();
    });
}

/* SCROLL REVEAL */
const revealElements = document.querySelectorAll(
    ".skill-box, .project-card, .experience-card, .education-card, .research-card, .certification-card, .objective-card, .reference-card"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(function (el) {
        el.classList.add("reveal");
        revealObserver.observe(el);
    });
}

/* CURRENT YEAR */
document.querySelectorAll(".copyright").forEach(function (el) {
    el.innerHTML = "© " + new Date().getFullYear() + " Fatima Siddiqua. All Rights Reserved.";
});

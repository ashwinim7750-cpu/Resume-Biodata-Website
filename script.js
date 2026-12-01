
document.addEventListener("DOMContentLoaded", function () {

    // Contact form validation and confirmation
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
                formMessage.textContent = "Please fill in all the fields.";
                return;
            }

            formMessage.textContent =
                "Thank you, " + name + "! Your message has been validated.";

            contactForm.reset();
        });
    }

});

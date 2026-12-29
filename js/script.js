// Runs when the page is fully loaded.
window.addEventListener("load", function () {
    console.log("Welcome to my Resume Website!");
});

// jQuery effect on the Home page.
if (typeof jQuery !== "undefined") {
    $(document).ready(function () {
        $("#welcomeBtn").on("click", function () {
            $("#message").slideToggle();
        });
    });
}

// Contact form functionality. The form exists only on contact.html.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        document.getElementById("success").textContent =
            "Thank you, " + name + "! Your form is submitted successfully.";
        contactForm.reset();
    });
}

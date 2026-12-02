
// Mobile Navigation
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// Contact Form Validation
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const result = document.getElementById("formMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || subject === "" || message === "") {
        result.style.color = "red";
        result.textContent = "Please fill in all fields!";
        return;
    }

    if (!emailPattern.test(email)) {
        result.style.color = "red";
        result.textContent = "Please enter a valid email address!";
        return;
    }

    result.style.color = "green";
    result.textContent = "Your form has been validated successfully!";

    form.reset();
});

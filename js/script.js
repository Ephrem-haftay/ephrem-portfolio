// ======================================
// 1. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("formFeedback");

        // Check for empty fields
        if (fullName === "" || email === "" ||  message === "") {
            feedback.style.color = "red";
            feedback.textContent = "Please fill in all fields.";
            return;
        }

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            feedback.style.color = "red";
            feedback.textContent = "Please enter a valid email address.";
            return;
        }

        // Successful validation
        feedback.style.color = "green";
        feedback.textContent = "Thank you, " + fullName + "! Your form has been submitted successfully.";

        contactForm.reset();
    });
}


// ======================================
// 2. DYNAMIC TIME-BASED GREETING
// ======================================

const homeSection = document.getElementById("home");

if (homeSection) {

    const greeting = document.createElement("p");
    greeting.id = "greetingMessage";

    const currentHour = new Date().getHours();

    if (currentHour < 12) {
        greeting.textContent = "Good morning! Welcome to my portfolio.";
    } else if (currentHour < 18) {
        greeting.textContent = "Good afternoon! Welcome to my portfolio.";
    } else {
        greeting.textContent = "Good evening! Welcome to my portfolio.";
    }

    homeSection.prepend(greeting);
}


// ======================================
// 3. AUTOMATIC COPYRIGHT YEAR
// ======================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
// DARK MODE AND LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        if (isDark) {
            themeToggle.innerHTML = "☀️ Light Mode";
            themeToggle.setAttribute("aria-pressed", "true");
        } else {
            themeToggle.innerHTML = "🌙 Dark Mode";
            themeToggle.setAttribute("aria-pressed", "false");
        }

    });
}
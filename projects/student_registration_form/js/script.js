/* =================================
   STUDENT REGISTRATION FORM
   Created by Ephrem Haftay
================================= */

// Get form elements
const registrationForm = document.getElementById("registrationForm");
const formFeedback = document.getElementById("formFeedback");


// =================================
// FORM SUBMISSION
// =================================

registrationForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const fullName = document.getElementById("fullName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const gender = document.getElementById("gender").value;
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;


    // =================================
    // CHECK EMPTY FIELDS
    // =================================

    if (
        fullName === "" ||
        studentId === "" ||
        email === "" ||
        phone === "" ||
        gender === "" ||
        department === "" ||
        year === ""
    ) {

        formFeedback.textContent = "Please fill in all fields.";

        formFeedback.style.color = "red";

        return;
    }


    // =================================
    // CHECK EMAIL FORMAT
    // =================================

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formFeedback.textContent = "Please enter a valid email address.";

        formFeedback.style.color = "red";

        return;
    }


    // =================================
    // SUCCESS MESSAGE
    // =================================

    formFeedback.textContent =
        "Registration successful! Welcome, " + fullName + "!";

    formFeedback.style.color = "green";


    // =================================
    // CLEAR FORM
    // =================================

    registrationForm.reset();

});
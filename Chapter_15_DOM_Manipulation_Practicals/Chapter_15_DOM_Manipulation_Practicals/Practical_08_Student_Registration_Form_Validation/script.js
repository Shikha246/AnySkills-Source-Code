// MAIN CONCEPT: Validate a form before accepting user data.

// VARIABLES: select the form, inputs, and output areas.
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const course = document.getElementById("course");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const courseError = document.getElementById("courseError");
const successMessage = document.getElementById("successMessage");

// FUNCTION: simple beginner-friendly email check.
function isValidEmail(email) {
    return email.includes("@") && email.includes(".");
}

// FORM HANDLING / EVENT HANDLER:
studentForm.addEventListener("submit", function (event) {
    // Stop the normal refresh so JavaScript can validate first.
    event.preventDefault();

    // Clear old output before checking again.
    nameError.textContent = "";
    emailError.textContent = "";
    courseError.textContent = "";
    successMessage.textContent = "";

    // STATE: assume valid, then change to false if any rule fails.
    let isFormValid = true;

    // INPUT HANDLING:
    const nameValue = studentName.value.trim();
    const emailValue = studentEmail.value.trim();
    const courseValue = course.value;

    // CONDITIONS: validate each field separately.
    if (nameValue === "") {
        nameError.textContent = "Student name is required.";
        isFormValid = false;
    } else if (nameValue.length < 3) {
        nameError.textContent = "Name must have at least 3 characters.";
        isFormValid = false;
    }

    if (emailValue === "") {
        emailError.textContent = "Email is required.";
        isFormValid = false;
    } else if (!isValidEmail(emailValue)) {
        emailError.textContent = "Enter a valid email address.";
        isFormValid = false;
    }

    if (courseValue === "") {
        courseError.textContent = "Please select a course.";
        isFormValid = false;
    }

    // OUTPUT: success appears only if every rule passed.
    if (isFormValid) {
        successMessage.textContent = "Registration successful for " + nameValue + " in " + courseValue + "!";
        studentForm.reset();
    }
});

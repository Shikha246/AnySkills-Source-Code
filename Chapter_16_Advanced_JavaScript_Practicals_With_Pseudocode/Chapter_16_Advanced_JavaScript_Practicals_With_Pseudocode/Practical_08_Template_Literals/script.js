// MAIN IDEA:
// Template literals make it easy to mix text and variables.

const messageForm = document.getElementById("messageForm");
const nameInput = document.getElementById("name");
const courseInput = document.getElementById("course");
const output = document.getElementById("output");

// This runs when the form is submitted.
messageForm.addEventListener("submit", (event) => {
  // Stop the browser from refreshing the page.
  event.preventDefault();

  const studentName = nameInput.value.trim();
  const courseName = courseInput.value.trim();

  // Check that the user entered both values.
  if (studentName === "" || courseName === "") {
    output.textContent = "Please enter both name and course.";
    return;
  }

  // Backticks and ${ } let us place variables inside the message.
  const message = `Hello ${studentName}! You are learning ${courseName}. Keep practicing.`;
  output.textContent = message;
});

// MAIN CONCEPT: FUNCTIONS
// A function stores reusable instructions so we do not repeat the same code.

// Create an empty array to collect messages for the webpage.
const messages = [];

// FUNCTION: studentName is a parameter that receives a value when called.
function welcomeStudent(studentName) {
  // Build a personalized message using the received name.
  const message = `Welcome, ${studentName}! Your learning journey starts here.`;

  // OUTPUT: Show the message in the console.
  console.log(message);

  // Store the message so all results can be shown together.
  messages.push(message);
}

// FUNCTION CALLS: Reuse the same function with different names.
welcomeStudent("Riya");
welcomeStudent("Aman");

// OUTPUT: Join and display all messages on the webpage.
document.getElementById("output").textContent = messages.join("\n");

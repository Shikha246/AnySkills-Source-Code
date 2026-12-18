// MAIN CONCEPT: IF-ELSE CONDITION
// Conditions help a program choose between different actions.

// Store the student age.
const age = 12;

// This variable will receive the final message after the condition is checked.
let message;

// CONDITION: Check whether the student is 18 or older.
if (age >= 18) {
  // This block runs when the condition is true.
  message = "Student is eligible for the course.";
} else {
  // This block runs when the condition is false.
  message = "Student is not eligible for the course.";
}

// OUTPUT: Display the decision.
console.log(message);
document.getElementById("output").textContent = message;

// MAIN CONCEPT: COMPARISON OPERATORS
// Comparisons return a Boolean result: true or false.

// Store the student marks.
const marks = 72;

// Store the minimum required marks.
const requiredMarks = 60;

// >= means greater than or equal to.
const hasPassed = marks >= requiredMarks;

const output = `Student Marks: ${marks}
Required Marks: ${requiredMarks}
Passed: ${hasPassed}`;

// OUTPUT: Display the comparison result.
console.log(output);
document.getElementById("output").textContent = output;

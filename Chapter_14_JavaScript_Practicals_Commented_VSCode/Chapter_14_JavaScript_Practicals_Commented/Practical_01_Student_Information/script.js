// MAIN CONCEPT: VARIABLES
// Variables store data so we can reuse the values later.

// const is used because this name should stay fixed in this example.
const studentName = "Riya";

// let is used because age could change later.
let age = 20;

// Store the selected course name.
const courseName = "MERN Stack";

// Boolean data stores only true or false.
let isRegistered = true;

// Create one readable message from all stored values.
const studentDetails = `Name: ${studentName}
Age: ${age}
Course: ${courseName}
Registered: ${isRegistered}`;

// OUTPUT: Show the result in the browser console.
console.log(studentDetails);

// OUTPUT: Show the same result on the webpage for easy classroom demonstration.
document.getElementById("output").textContent = studentDetails;

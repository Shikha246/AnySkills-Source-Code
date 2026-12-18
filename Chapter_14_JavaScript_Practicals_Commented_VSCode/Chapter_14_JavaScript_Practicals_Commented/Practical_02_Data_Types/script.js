// MAIN CONCEPT: DATA TYPES
// Different values are stored using different JavaScript data types.

// String stores text.
const studentName = "Aman";

// Number stores numeric values.
const age = 21;

// Boolean stores true or false.
const isActive = true;

// A declared variable without a value is undefined.
let result;

// typeof tells us the data type of a value.
const output = `studentName = ${studentName} | Type: ${typeof studentName}
age = ${age} | Type: ${typeof age}
isActive = ${isActive} | Type: ${typeof isActive}
result = ${result} | Type: ${typeof result}`;

// OUTPUT: Display results in console and webpage.
console.log(output);
document.getElementById("output").textContent = output;

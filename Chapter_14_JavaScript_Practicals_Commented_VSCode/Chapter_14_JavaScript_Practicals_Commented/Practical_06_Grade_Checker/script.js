// MAIN CONCEPT: MULTIPLE CONDITIONS
// else if is useful when more than two results are possible.

// Store student marks.
const marks = 75;

// This variable will hold the selected grade.
let grade;

// CONDITION 1: Check the highest range first.
if (marks >= 80) {
  grade = "Grade A";

// CONDITION 2: This runs only when the first condition is false.
} else if (marks >= 60) {
  grade = "Grade B";

// If no earlier condition matches, this block runs.
} else {
  grade = "Grade C";
}

const output = `Marks: ${marks}
Result: ${grade}`;

// OUTPUT: Display the final grade.
console.log(output);
document.getElementById("output").textContent = output;

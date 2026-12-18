// MAIN IDEA:
// An array stores many related values in one variable.

// Create an array of course names.
const courses = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

// Find the output box so JavaScript can show results there.
const output = document.getElementById("output");

// When this button is clicked, show the first array item.
document.getElementById("firstButton").addEventListener("click", () => {
  // Array counting starts from 0, so 0 means first item.
  output.textContent = `First course: ${courses[0]}`;
});

// Show the third item. Index 2 means third position.
document.getElementById("thirdButton").addEventListener("click", () => {
  output.textContent = `Third course: ${courses[2]}`;
});

// Show every course in one readable line.
document.getElementById("allButton").addEventListener("click", () => {
  output.textContent = `All courses: ${courses.join(",")}`;
});

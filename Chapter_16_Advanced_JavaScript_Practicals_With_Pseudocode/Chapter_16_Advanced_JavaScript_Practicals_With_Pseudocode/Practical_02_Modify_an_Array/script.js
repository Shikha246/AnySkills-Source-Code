// MAIN IDEA:
// Array methods help us add and remove items.

// We use let because this array will change.
let skills = ["HTML", "CSS"];
const output = document.getElementById("output");

// This function shows the latest array on the page.
function showSkills(message) {
  output.textContent = `${message}\nCurrent array: ${skills.join(", ")}`;
}

showSkills("Starting array");

// push() adds an item at the end.
document.getElementById("pushButton").addEventListener("click", () => {
  skills.push("JavaScript");
  showSkills("JavaScript added at the end.");
});

// pop() removes the last item.
document.getElementById("popButton").addEventListener("click", () => {
  const removedItem = skills.pop();
  showSkills(`Removed: ${removedItem ?? "Nothing to remove"}`);
});

// unshift() adds an item at the beginning.
document.getElementById("unshiftButton").addEventListener("click", () => {
  skills.unshift("Git");
  showSkills("Git added at the beginning.");
});

// shift() removes the first item.
document.getElementById("shiftButton").addEventListener("click", () => {
  const removedItem = skills.shift();
  showSkills(`Removed: ${removedItem ?? "Nothing to remove"}`);
});

// Reset is useful for repeating the classroom demo.
document.getElementById("resetButton").addEventListener("click", () => {
  skills = ["HTML", "CSS"];
  showSkills("Array reset.");
});

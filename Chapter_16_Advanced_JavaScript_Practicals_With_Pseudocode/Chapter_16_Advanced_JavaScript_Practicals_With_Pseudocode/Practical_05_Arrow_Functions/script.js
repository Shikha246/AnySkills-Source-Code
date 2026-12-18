// MAIN IDEA:
// Arrow functions are a shorter way to write functions.

const add = (a, b) => a + b;
const multiply = (a, b) => a * b;
const greet = (name) => `Hello ${name}! Welcome to Advanced JavaScript.`;

const firstNumber = document.getElementById("firstNumber");
const secondNumber = document.getElementById("secondNumber");
const output = document.getElementById("output");

// Read both input boxes and convert their text into numbers.
const getNumbers = () => ({
  first: Number(firstNumber.value),
  second: Number(secondNumber.value)
});

document.getElementById("addButton").addEventListener("click", () => {
  const numbers = getNumbers();
  output.textContent = `Answer: ${add(numbers.first, numbers.second)}`;
});

document.getElementById("multiplyButton").addEventListener("click", () => {
  const numbers = getNumbers();
  output.textContent = `Answer: ${multiply(numbers.first, numbers.second)}`;
});

document.getElementById("greetButton").addEventListener("click", () => {
  output.textContent = greet("Student");
});

// PRACTICAL 1: BASIC CALCULATOR
// Main idea: Read two numbers, choose an operation, and show the answer.

// Get the HTML elements we need to use in JavaScript.
const number1Input = document.getElementById("number1");
const number2Input = document.getElementById("number2");
const resultText = document.getElementById("result");
const operationButtons = document.querySelectorAll("button[data-operation]");

// This function does the calculation selected by the learner.
function calculate(operation) {
  // Read the text from both input boxes.
  const number1 = Number(number1Input.value);
  const number2 = Number(number2Input.value);

  // Do not calculate until both numbers are entered.
  if (number1Input.value === "" || number2Input.value === "") {
    resultText.textContent = "Result: Please enter both numbers.";
    return; // Stop the function here.
  }

  // We will store the final answer in this variable.
  let answer;

  // Check which operation button the learner clicked.
  if (operation === "add") {
    answer = number1 + number2;
  } else if (operation === "subtract") {
    answer = number1 - number2;
  } else if (operation === "multiply") {
    answer = number1 * number2;
  } else if (operation === "divide") {
    // Division by zero should not be allowed.
    if (number2 === 0) {
      resultText.textContent = "Result: Cannot divide by zero.";
      return;
    }
    answer = number1 / number2;
  }

  // Show the answer on the webpage.
  resultText.textContent = `Result: ${answer}`;
}

// Go through every operation button.
operationButtons.forEach(function (button) {
  // Run this code when that button is clicked.
  button.addEventListener("click", function () {
    // Read the operation stored in the button and send it to calculate().
    calculate(button.dataset.operation);
  });
});

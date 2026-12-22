// PRACTICAL 2: CALCULATOR WITH CLEAR FUNCTION
// Main idea: Build a calculation from button clicks, then calculate or clear it.

// Get the important HTML elements.
const display = document.getElementById("display");
const message = document.getElementById("message");
const valueButtons = document.querySelectorAll("button[data-value]");
const equalsButton = document.getElementById("equals");
const clearButton = document.getElementById("clear");

// This variable remembers what the learner has clicked.
let expression = "";

// Add one clicked value to the calculator display.
function addToDisplay(value) {
  expression += value;
  display.value = expression;
  message.textContent = "Press = when the expression is ready.";
}

// Calculate the expression shown in the display.
function calculateResult() {
  // Nothing can be calculated if the display is empty.
  if (expression === "") {
    message.textContent = "Enter a calculation first.";
    return;
  }

  try {
    // Classroom note: the expression comes only from our fixed calculator buttons.
    const answer = Function(`"use strict"; return (${expression})`)();

    // Make sure the result is a normal number.
    if (!Number.isFinite(answer)) {
      throw new Error("Invalid result");
    }

    // Save and show the answer.
    expression = String(answer);
    display.value = expression;
    message.textContent = "Calculation completed.";
  } catch (error) {
    // If the expression is invalid, show a friendly error.
    display.value = "Error";
    expression = "";
    message.textContent = "The expression was not valid. Press Clear and try again.";
  }
}

// Reset both the stored expression and the display.
function clearCalculator() {
  expression = "";
  display.value = "";
  message.textContent = "Calculator cleared.";
}

// Add click events to all number and operator buttons.
valueButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    addToDisplay(button.dataset.value);
  });
});

// These two buttons run their own special functions.
equalsButton.addEventListener("click", calculateResult);
clearButton.addEventListener("click", clearCalculator);

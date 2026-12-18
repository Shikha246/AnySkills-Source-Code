// MAIN CONCEPT: Use state and a condition to show or hide content.

// VARIABLES:
const toggleButton = document.getElementById("toggleButton");
const infoText = document.getElementById("infoText");

// STATE: remembers whether the paragraph is visible.
let isVisible = true;

// EVENT HANDLER:
toggleButton.addEventListener("click", function () {
    // CONDITION: choose an action based on current state.
    if (isVisible) {
        infoText.style.display = "none";
        toggleButton.textContent = "Show Paragraph";
        isVisible = false;
    } else {
        infoText.style.display = "block";
        toggleButton.textContent = "Hide Paragraph";
        isVisible = true;
    }
});

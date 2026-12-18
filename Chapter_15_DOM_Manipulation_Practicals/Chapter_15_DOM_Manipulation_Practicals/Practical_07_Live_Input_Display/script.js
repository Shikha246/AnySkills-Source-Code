// MAIN CONCEPT: Use the input event for live DOM updates.

// VARIABLES:
const nameInput = document.getElementById("nameInput");
const liveOutput = document.getElementById("liveOutput");

// EVENT HANDLER: runs whenever the input value changes.
nameInput.addEventListener("input", function () {
    // INPUT HANDLING:
    const currentText = nameInput.value;

    // CONDITION: show a default message when input is empty.
    if (currentText === "") {
        liveOutput.textContent = "Your text will appear here.";
    } else {
        // OUTPUT: update the preview on every keystroke.
        liveOutput.textContent = "Hello, " + currentText + "!";
    }
});

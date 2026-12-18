// MAIN CONCEPT: Handle a click event with addEventListener().

// VARIABLES:
const messageButton = document.getElementById("messageButton");
const output = document.getElementById("output");

// EVENT HANDLER: "click" is the user action we listen for.
messageButton.addEventListener("click", function () {
    // OUTPUT: update page content without refreshing.
    output.textContent = "Button clicked successfully!";
});

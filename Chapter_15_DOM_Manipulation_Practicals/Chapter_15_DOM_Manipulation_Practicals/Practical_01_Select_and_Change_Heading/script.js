// MAIN CONCEPT: Select an HTML element and change its text.

// VARIABLES: store selected HTML elements for later use.
const heading = document.getElementById("mainHeading");
const changeButton = document.getElementById("changeButton");

// EVENT HANDLER: runs when the button is clicked.
changeButton.addEventListener("click", function () {
    // OUTPUT: textContent changes the visible heading text.
    heading.textContent = "Welcome to DOM Manipulation!";
});

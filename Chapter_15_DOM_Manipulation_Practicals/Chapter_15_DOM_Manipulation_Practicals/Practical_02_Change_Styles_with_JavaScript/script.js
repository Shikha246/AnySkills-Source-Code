// MAIN CONCEPT: Change CSS styles using the DOM.

// VARIABLES: querySelector uses CSS-style selectors.
const title = document.querySelector("#title");
const message = document.querySelector("#message");
const styleButton = document.querySelector("#styleButton");

// EVENT HANDLER:
styleButton.addEventListener("click", function () {
    // OUTPUT: .style changes inline CSS immediately.
    title.style.color = "darkblue";
    title.style.fontSize = "36px";
    message.style.backgroundColor = "lightyellow";
    message.style.color = "darkgreen";
    message.style.fontWeight = "bold";
});

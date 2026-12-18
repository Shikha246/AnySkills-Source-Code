// MAIN CONCEPT: Select multiple elements and remove one chosen element.

// VARIABLES: querySelectorAll returns all matching buttons.
const deleteButtons = document.querySelectorAll(".deleteButton");
const statusMessage = document.getElementById("statusMessage");

// LOOP: forEach visits every button.
deleteButtons.forEach(function (button) {
    // EVENT HANDLER: each button gets its own click listener.
    button.addEventListener("click", function () {
        // DOM LOGIC: the button's parent is the matching <li>.
        const listItem = button.parentElement;

        // OUTPUT: remove only that list item.
        listItem.remove();
        statusMessage.textContent = "Item removed successfully.";
    });
});

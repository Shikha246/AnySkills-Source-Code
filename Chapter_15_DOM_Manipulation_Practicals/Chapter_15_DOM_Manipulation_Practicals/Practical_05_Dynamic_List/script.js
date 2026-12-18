// MAIN CONCEPT: Create new HTML elements dynamically.

// VARIABLES:
const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const itemList = document.getElementById("itemList");
const message = document.getElementById("message");

// FUNCTION: keeps the add-item logic reusable.
function addItem() {
    // INPUT HANDLING: trim removes extra spaces.
    const itemText = itemInput.value.trim();

    // CONDITION: do not add an empty item.
    if (itemText === "") {
        message.textContent = "Please enter a course name.";
        return;
    }

    // DYNAMIC CONTENT: create a new list item in memory.
    const newItem = document.createElement("li");
    newItem.textContent = itemText;

    // OUTPUT: place the new item inside the list.
    itemList.appendChild(newItem);
    message.textContent = "Item added successfully.";

    itemInput.value = "";
    itemInput.focus();
}

// EVENT HANDLERS:
addButton.addEventListener("click", addItem);
itemInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addItem();
    }
});

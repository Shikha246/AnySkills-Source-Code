// PRACTICAL 4: TO-DO APP WITH DELETE OPTION
// Main idea: Create a task with Complete and Delete buttons.

// Get the HTML elements used by the app.
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Build one complete task row.
function createTask(taskText) {
  // Create the main list item for the task.
  const listItem = document.createElement("li");
  listItem.className = "task";

  // Create the task text.
  const textSpan = document.createElement("span");
  textSpan.textContent = taskText;

  // Create the Complete button.
  const completeButton = document.createElement("button");
  completeButton.textContent = "Complete";
  completeButton.className = "complete-button";

  // Create the Delete button.
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete-button";

  // Mark or unmark the task when Complete/Undo is clicked.
  completeButton.addEventListener("click", function () {
    listItem.classList.toggle("completed");

    // Change the button text to match the current task state.
    if (listItem.classList.contains("completed")) {
      completeButton.textContent = "Undo";
    } else {
      completeButton.textContent = "Complete";
    }
  });

  // Remove only this task when Delete is clicked.
  deleteButton.addEventListener("click", function () {
    listItem.remove();
    message.textContent = `Deleted: ${taskText}`;
  });

  // Put all task parts together, then show the task.
  listItem.append(textSpan, completeButton, deleteButton);
  taskList.appendChild(listItem);
}

// Add a new task when the form is submitted.
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  // Stop if the learner did not type a task.
  if (taskText === "") {
    message.textContent = "Please enter a task.";
    return;
  }

  createTask(taskText);
  message.textContent = `Added: ${taskText}`;
  taskInput.value = "";
  taskInput.focus();
});

// PRACTICAL 3: BASIC TO-DO APP
// Main idea: Read a task from a form and add it to the webpage.

// Get the form, input box, list, and message area.
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Create one new task and show it in the list.
function addTask(taskText) {
  // Create a new <li> element in JavaScript.
  const listItem = document.createElement("li");
  listItem.textContent = taskText;

  // Add the new <li> inside the visible task list.
  taskList.appendChild(listItem);
}

// This event runs when the learner submits the form.
taskForm.addEventListener("submit", function (event) {
  // Stop the browser from refreshing the page.
  event.preventDefault();

  // Read the task and remove extra spaces.
  const taskText = taskInput.value.trim();

  // Do not add an empty task.
  if (taskText === "") {
    message.textContent = "Please type a task before clicking Add Task.";
    return;
  }

  // Add the valid task to the page.
  addTask(taskText);
  message.textContent = `Added: ${taskText}`;

  // Clear the box so the learner can type the next task.
  taskInput.value = "";
  taskInput.focus();
});

// MAIN IDEA:
// An object stores related information as key-value pairs.

// Create one student object.
const student = {
  name: "Aman",
  age: 21,
  course: "MERN",
  city: "Bengaluru"
};

const output = document.getElementById("output");

// This function reads the object and shows its values.
function displayStudent() {
  output.textContent =
    `Name: ${student.name}\n` +
    `Age: ${student.age}\n` +
    `Course: ${student.course}\n` +
    `City: ${student.city}`;
}

// Show the student when the button is clicked.
document.getElementById("showButton").addEventListener("click", displayStudent);

// Change only the course value, then show the new data.
document.getElementById("updateButton").addEventListener("click", () => {
  student.course = "Full Stack MERN";
  displayStudent();
});

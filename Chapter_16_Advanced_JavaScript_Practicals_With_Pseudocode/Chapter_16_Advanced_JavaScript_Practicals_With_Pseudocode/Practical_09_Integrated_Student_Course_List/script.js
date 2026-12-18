// MAIN IDEA:
// This practical combines the main Chapter 16 concepts.

const students = [
  { name: "Aman", course: "MERN" },
  { name: "Riya", course: "React" },
  { name: "Kabir", course: "JavaScript" }
];

const output = document.getElementById("output");

// This arrow function receives the student array.
const createStudentList = (studentList) => {
  let result = "";

  // forEach() repeats once for every student.
  studentList.forEach(({ name, course }, index) => {
    // { name, course } takes values directly from each object.
    result += `${index + 1}. ${name} is learning ${course}.\n`;
  });

  return result;
};

// Run the function after the button is clicked.
document.getElementById("showButton").addEventListener("click", () => {
  output.textContent = createStudentList(students);
});

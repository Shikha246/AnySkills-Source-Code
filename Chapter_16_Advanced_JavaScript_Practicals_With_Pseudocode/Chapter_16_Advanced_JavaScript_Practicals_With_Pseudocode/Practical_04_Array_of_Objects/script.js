// MAIN IDEA:
// One array can store many objects.

const students = [
  { name: "Aman", course: "MERN", city: "Bengaluru" },
  { name: "Riya", course: "React", city: "Mysuru" },
  { name: "Kabir", course: "JavaScript", city: "Hubballi" }
];

const output = document.getElementById("output");

document.getElementById("showButton").addEventListener("click", () => {
  // Start with empty text.
  let result = "";

  // forEach() repeats once for every student.
  students.forEach((student, index) => {
    result += `${index + 1}. ${student.name} - ${student.course} - ${student.city}\n`;
  });

  // Show the final list.
  output.textContent = result;
});

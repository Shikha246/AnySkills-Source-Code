// MAIN IDEA:
// Object destructuring takes selected values from an object.

const student = {
  name: "Aman",
  course: "MERN",
  city: "Bengaluru",
  age: 21
};

const output = document.getElementById("output");

document.getElementById("showButton").addEventListener("click", () => {
  // These names match the object property names.
  const { name, course, city } = student;

  output.textContent = `Name: ${name}\nCourse: ${course}\nCity: ${city}`;
});

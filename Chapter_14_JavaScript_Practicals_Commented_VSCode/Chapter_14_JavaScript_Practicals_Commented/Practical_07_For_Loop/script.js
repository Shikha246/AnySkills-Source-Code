// MAIN CONCEPT: FOR LOOP
// A loop repeats a block of code without writing the same code many times.

// Start with an empty string for the webpage output.
let output = "";

// LOOP:
// 1. let i = 1 creates the counter.
// 2. i <= 10 keeps the loop running up to 10.
// 3. i++ increases i by 1 after each repetition.
for (let i = 1; i <= 10; i++) {
  // Add the current number to the output.
  output += i + "\n";

  // OUTPUT: Show each number in the console during the loop.
  console.log(i);
}

// OUTPUT: Show all numbers on the webpage.
document.getElementById("output").textContent = output;

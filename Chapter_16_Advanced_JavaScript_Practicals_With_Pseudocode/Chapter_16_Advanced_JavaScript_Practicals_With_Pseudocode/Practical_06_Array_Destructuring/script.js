// MAIN IDEA:
// Array destructuring puts array values into separate variables.

const colors = ["Red", "Blue", "Green", "Yellow"];
const output = document.getElementById("output");

document.getElementById("showButton").addEventListener("click", () => {
  // First value goes to firstColor, second to secondColor, and so on.
  const [firstColor, secondColor, thirdColor] = colors;

  output.textContent =
    `First color: ${firstColor}\n` +
    `Second color: ${secondColor}\n` +
    `Third color: ${thirdColor}`;
});

// MAIN CONCEPT: ARITHMETIC OPERATORS
// Arithmetic operators calculate new values from existing values.

// Store the original fee.
const courseFee = 5000;

// Store the discount amount.
const discount = 750;

// The subtraction operator (-) calculates the final fee.
const finalFee = courseFee - discount;

const output = `Original Course Fee: ₹${courseFee}
Discount: ₹${discount}
Final Course Fee: ₹${finalFee}`;

// OUTPUT: Show the calculated values.
console.log(output);
document.getElementById("output").textContent = output;

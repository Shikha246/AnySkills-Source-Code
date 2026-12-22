# Practical 1 – Basic Calculator App

## Concept demonstrated
User input, variables, event listeners, conditions, functions, arithmetic operators, and DOM output.

## Files used
- `index.html` – calculator interface
- `style.css` – simple layout and styling
- `script.js` – calculator logic

## How to run in VS Code
Open this folder in VS Code and run:

```bash
python -m http.server 5500
```

Or on Windows:

```bash
py -m http.server 5500
```

Open `http://localhost:5500` in the browser. You can also use **Open with Live Server**.

## What students should observe
- Two input boxes collect values.
- Four buttons trigger different calculations.
- One function handles all four operations.
- Conditions decide which operation to perform.
- Division by zero is handled safely.
- The result changes without reloading the page.

## Expected behavior
Entering `10` and `5`, then clicking **Add**, displays `Result: 15`.


## Teaching Order
1. Open `PSEUDOCODE.md` first and explain the logic in plain English.
2. Open `script.js` and connect each pseudocode step to the commented JavaScript.
3. Run `index.html` and demonstrate the result.

## Extra File
- `PSEUDOCODE.md` – simple step-by-step logic before coding.

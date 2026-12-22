# Practical 2 – Calculator with Clear Function

## Concept demonstrated
Application state, button events, functions, conditions, error handling, calculation, and reset logic.

## Files used
- `index.html`
- `style.css`
- `script.js`

## How to run in VS Code
```bash
python -m http.server 5500
```

Windows alternative:
```bash
py -m http.server 5500
```

Then open `http://localhost:5500`, or use **Open with Live Server**.

## What students should observe
- Each keypad button adds one character to the display.
- JavaScript keeps the current expression in a variable.
- `=` calculates the expression.
- **Clear** resets both the variable and screen.
- Invalid operations show a friendly error.

## Expected behavior
Click `1`, `0`, `+`, `5`, `=` and the display becomes `15`. Clicking **Clear** empties it.


## Teaching Order
1. Open `PSEUDOCODE.md` first and explain the logic in plain English.
2. Open `script.js` and connect each pseudocode step to the commented JavaScript.
3. Run `index.html` and demonstrate the result.

## Extra File
- `PSEUDOCODE.md` – simple step-by-step logic before coding.

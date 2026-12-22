# Practical 8 – Quiz Application

## Concept demonstrated
Arrays of objects, state variables, loops, conditions, dynamic button creation, events, score calculation, and reset logic.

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

Then open `http://localhost:5500` or use Live Server.

## What students should observe
- Question data is stored separately from display logic.
- A loop creates answer buttons from the array.
- Conditions check correct and incorrect answers.
- State variables track question position and score.
- The final percentage is calculated at the end.
- Restart resets the application without refreshing the browser.

## Expected behavior
The learner answers 5 questions, sees instant feedback, then receives a final score and can restart the quiz.


## Teaching Order
1. Open `PSEUDOCODE.md` first and explain the logic in plain English.
2. Open `script.js` and connect each pseudocode step to the commented JavaScript.
3. Run `index.html` and demonstrate the result.

## Extra File
- `PSEUDOCODE.md` – simple step-by-step logic before coding.

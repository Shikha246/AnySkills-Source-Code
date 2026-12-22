# Practical 6 – Looping Image Slider

## Concept demonstrated
Arrays, index state, conditions, wrap-around logic, and repeated event handling.

## Files used
- `index.html`
- `style.css`
- `script.js`
- three local SVG images in `images/`

## How to run in VS Code
```bash
python -m http.server 5500
```

Windows alternative:
```bash
py -m http.server 5500
```

Open `http://localhost:5500` or use Live Server.

## What students should observe
- Clicking Next on the last image returns to the first.
- Clicking Previous on the first image returns to the last.
- Conditions keep the index inside the valid array range.
- The same display function is reused after every state change.

## Expected behavior
The slider can continue forward or backward forever without reaching a dead end.


## Teaching Order
1. Open `PSEUDOCODE.md` first and explain the logic in plain English.
2. Open `script.js` and connect each pseudocode step to the commented JavaScript.
3. Run `index.html` and demonstrate the result.

## Extra File
- `PSEUDOCODE.md` – simple step-by-step logic before coding.

# Practical 5 – Manual Image Slider

## Concept demonstrated
Arrays, objects, index state, DOM attribute updates, conditions, and Previous/Next event handling.

## Files used
- `index.html`
- `style.css`
- `script.js`
- `images/slide1.svg`
- `images/slide2.svg`
- `images/slide3.svg`

## How to run in VS Code
```bash
python -m http.server 5500
```

Or:
```bash
py -m http.server 5500
```

Open `http://localhost:5500` or use Live Server.

## What students should observe
- Images are stored as data in an array.
- One index variable controls which image is visible.
- Previous and Next update the index.
- Buttons become disabled at the first and last slide.
- JavaScript changes the image `src`, `alt`, caption, and counter.

## Expected behavior
The user can move from image 1 to image 3 and back, but cannot move past either end.


## Teaching Order
1. Open `PSEUDOCODE.md` first and explain the logic in plain English.
2. Open `script.js` and connect each pseudocode step to the commented JavaScript.
3. Run `index.html` and demonstrate the result.

## Extra File
- `PSEUDOCODE.md` – simple step-by-step logic before coding.

# Pseudocode – Manual Image Slider

## Goal
Show one image at a time and move with Previous and Next buttons.

## Steps
1. Store all slide information in an array.
2. Create `currentIndex = 0` to start with the first slide.
3. Create a function to show the current slide.
4. Inside that function:
   - Read the slide at `currentIndex`.
   - Update the image, caption, and counter.
   - Disable Previous on the first slide.
   - Disable Next on the last slide.
5. When Previous is clicked, reduce the index by 1.
6. When Next is clicked, increase the index by 1.
7. Show the slide again after changing the index.

## Simple Logic
ARRAY of slides → CURRENT index → BUTTON click → CHANGE index → SHOW slide

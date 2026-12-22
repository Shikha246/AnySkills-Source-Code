# Pseudocode – Looping Image Slider

## Goal
Create an image slider that continues from the last image to the first and from the first to the last.

## Steps
1. Store slide data in an array.
2. Start `currentIndex` at 0.
3. Show the slide stored at the current index.
4. When Next is clicked:
   - Increase the index.
   - If the index moves past the last slide, set it to 0.
5. When Previous is clicked:
   - Decrease the index.
   - If the index becomes less than 0, move to the last slide.
6. Update the image, caption, and counter.

## Simple Logic
NEXT after last → FIRST slide
PREVIOUS before first → LAST slide

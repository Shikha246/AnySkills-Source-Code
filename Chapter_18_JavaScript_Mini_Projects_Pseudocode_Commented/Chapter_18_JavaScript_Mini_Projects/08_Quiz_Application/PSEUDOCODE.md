# Pseudocode – Quiz Application

## Goal
Show questions one by one, check answers, count the score, and display the final result.

## Steps
1. Store all quiz questions in an array.
2. Each question stores:
   - Question text
   - Answer choices
   - Correct answer index
3. Create variables for current question, score, and answer state.
4. Show the current question.
5. Use a loop to create one button for each answer.
6. When an answer is clicked:
   - Check whether it is correct.
   - Add 1 to the score if correct.
   - Highlight the correct answer.
   - Disable all answer buttons.
7. When Next is clicked:
   - Move to the next question.
   - If there are no more questions, show the final score.
8. When Restart is clicked:
   - Reset the score and question number.
   - Start again from question 1.

## Simple Logic
SHOW question → CHOOSE answer → CHECK → UPDATE score → NEXT → FINAL result

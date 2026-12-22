// PRACTICAL 8: QUIZ APPLICATION
// Main idea: Use an array, score variables, loops, conditions, and click events.

// Store all questions and answers in one array.
const questions = [
  {
    question: "Which language adds interactivity to a webpage?",
    answers: ["HTML", "CSS", "JavaScript", "SQL"],
    correctIndex: 2
  },
  {
    question: "Which method selects an element by its id?",
    answers: ["getElementById()", "createElement()", "appendChild()", "push()"],
    correctIndex: 0
  },
  {
    question: "Which event usually runs when a button is pressed with the mouse?",
    answers: ["load", "click", "change", "submit"],
    correctIndex: 1
  },
  {
    question: "Which keyword creates a variable that cannot be reassigned?",
    answers: ["var", "const", "if", "return"],
    correctIndex: 1
  },
  {
    question: "What does an array mainly store?",
    answers: ["One CSS rule", "Multiple values", "Only numbers", "Only functions"],
    correctIndex: 1
  }
];

// These variables remember the current quiz state.
let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

// Get the HTML elements that the quiz will update.
const progress = document.getElementById("progress");
const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("scoreText");
const restartButton = document.getElementById("restartButton");

// Show one question and create its answer buttons.
function showQuestion() {
  // Reset the screen for the new question.
  answerSelected = false;
  nextButton.hidden = true;
  feedback.textContent = "";
  answerButtons.innerHTML = "";

  const currentQuestion = questions[currentQuestionIndex];
  progress.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionText.textContent = currentQuestion.question;

  // Loop through the answers and create one button for each answer.
  currentQuestion.answers.forEach(function (answer, index) {
    const button = document.createElement("button");
    button.textContent = answer;
    button.className = "answer-button";

    // Check this answer when the learner clicks it.
    button.addEventListener("click", function () {
      selectAnswer(button, index);
    });

    answerButtons.appendChild(button);
  });
}

// Check whether the selected answer is correct.
function selectAnswer(selectedButton, selectedIndex) {
  // Stop repeated clicks from changing the score twice.
  if (answerSelected) {
    return;
  }

  answerSelected = true;
  const currentQuestion = questions[currentQuestionIndex];
  const allButtons = answerButtons.querySelectorAll("button");

  if (selectedIndex === currentQuestion.correctIndex) {
    score++;
    selectedButton.classList.add("correct");
    feedback.textContent = "Correct!";
  } else {
    selectedButton.classList.add("wrong");
    feedback.textContent = "Incorrect. The correct answer is highlighted.";

    // Show the correct answer when the learner chooses a wrong answer.
    allButtons[currentQuestion.correctIndex].classList.add("correct");
  }

  // Disable all answer buttons after one answer is chosen.
  allButtons.forEach(function (button) {
    button.disabled = true;
  });

  nextButton.hidden = false;
}

// Move to the next question, or finish the quiz.
nextButton.addEventListener("click", function () {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Show the learner's final score.
function showResult() {
  progress.textContent = "Quiz completed";
  questionText.textContent = "";
  answerButtons.innerHTML = "";
  feedback.textContent = "";
  nextButton.hidden = true;
  resultBox.hidden = false;

  const percentage = Math.round((score / questions.length) * 100);
  scoreText.textContent = `Score: ${score} / ${questions.length} (${percentage}%)`;
}

// Reset the quiz so it can be attempted again.
restartButton.addEventListener("click", function () {
  currentQuestionIndex = 0;
  score = 0;
  answerSelected = false;
  resultBox.hidden = true;
  showQuestion();
});

// Start the app by showing question 1.
showQuestion();

// PRACTICAL 5: MANUAL IMAGE SLIDER
// Main idea: Store slides in an array and move through them with an index.

// Store all slide information in one array.
const slides = [
  { src: "images/slide1.svg", alt: "Mountain Morning", caption: "Mountain Morning" },
  { src: "images/slide2.svg", alt: "Green Valley", caption: "Green Valley" },
  { src: "images/slide3.svg", alt: "Golden Evening", caption: "Golden Evening" }
];

// Start by showing the first slide.
let currentIndex = 0;

// Get the HTML elements that will change.
const sliderImage = document.getElementById("sliderImage");
const counter = document.getElementById("counter");
const caption = document.getElementById("caption");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");

// Show the slide stored at currentIndex.
function showCurrentSlide() {
  const currentSlide = slides[currentIndex];

  // Update the visible image information.
  sliderImage.src = currentSlide.src;
  sliderImage.alt = currentSlide.alt;
  caption.textContent = currentSlide.caption;
  counter.textContent = `${currentIndex + 1} / ${slides.length}`;

  // Stop the learner from moving outside the array.
  previousButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === slides.length - 1;
}

// Move one slide backward.
previousButton.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
    showCurrentSlide();
  }
});

// Move one slide forward.
nextButton.addEventListener("click", function () {
  if (currentIndex < slides.length - 1) {
    currentIndex++;
    showCurrentSlide();
  }
});

// Show the first slide when the page opens.
showCurrentSlide();

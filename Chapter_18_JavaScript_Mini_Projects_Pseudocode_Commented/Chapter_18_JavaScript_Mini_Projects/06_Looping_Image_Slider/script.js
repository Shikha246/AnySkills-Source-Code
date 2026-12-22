// PRACTICAL 6: LOOPING IMAGE SLIDER
// Main idea: Move through an array and loop from end to start.

// Store the slides in an array.
const slides = [
  { src: "images/slide1.svg", alt: "Mountain Morning", caption: "Mountain Morning" },
  { src: "images/slide2.svg", alt: "Green Valley", caption: "Green Valley" },
  { src: "images/slide3.svg", alt: "Golden Evening", caption: "Golden Evening" }
];

// Remember which slide is currently visible.
let currentIndex = 0;

// Get the HTML elements that will be updated.
const sliderImage = document.getElementById("sliderImage");
const counter = document.getElementById("counter");
const caption = document.getElementById("caption");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");

// Show the current slide on the page.
function showCurrentSlide() {
  const slide = slides[currentIndex];
  sliderImage.src = slide.src;
  sliderImage.alt = slide.alt;
  caption.textContent = slide.caption;
  counter.textContent = `${currentIndex + 1} / ${slides.length}`;
}

// Move backward. If we go before the first slide, jump to the last slide.
previousButton.addEventListener("click", function () {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }

  showCurrentSlide();
});

// Move forward. If we go past the last slide, return to the first slide.
nextButton.addEventListener("click", function () {
  currentIndex++;

  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }

  showCurrentSlide();
});

// Show slide 1 when the page first loads.
showCurrentSlide();

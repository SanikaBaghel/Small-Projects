let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const sliderWrapper = document.querySelector('.sliderWrapper');

let autoSlideInterval;

// Show slide and update dots
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    dots[i].classList.toggle('active', i === index);
  });
  currentSlide = index;
}

// Move to next slide
function nextSlide() {
  let nextIndex = (currentSlide + 1) % slides.length;
  showSlide(nextIndex);
}

// Start auto sliding every 5 seconds
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 5000);
}

// Stop auto sliding
function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Button navigation
next.addEventListener('click', () => {
  stopAutoSlide();
  nextSlide();
  startAutoSlide();
});

prev.addEventListener('click', () => {
  stopAutoSlide();
  let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(prevIndex);
  startAutoSlide();
});

// Dot navigation
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    stopAutoSlide();
    showSlide(index);
    startAutoSlide();
  });
});

// Pause on hover
sliderWrapper.addEventListener('mouseenter', stopAutoSlide);
sliderWrapper.addEventListener('mouseleave', startAutoSlide);

// Swipe gesture support for mobile
let touchStartX = 0;
let touchEndX = 0;

sliderWrapper.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

sliderWrapper.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleGesture();
});

function handleGesture() {
  const swipeDistance = touchEndX - touchStartX;
  const swipeThreshold = 50; // minimum px for swipe

  if (Math.abs(swipeDistance) > swipeThreshold) {
    stopAutoSlide();

    if (swipeDistance > 0) {
      // Swipe right: previous slide
      let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(prevIndex);
    } else {
      // Swipe left: next slide
      nextSlide();
    }

    startAutoSlide();
  }
}

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    stopAutoSlide();
    let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
    startAutoSlide();
  } else if (e.key === 'ArrowRight') {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
  }
});

// Initialize first slide and start auto slide
showSlide(currentSlide);
startAutoSlide();

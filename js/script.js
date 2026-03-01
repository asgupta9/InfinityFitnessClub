const slides = Array.from(document.querySelectorAll("[data-slide]"));
const prevButton = document.querySelector("[data-prev]");
const nextButton = document.querySelector("[data-next]");
const dotsContainer = document.querySelector("[data-dots]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navlinks");

let currentIndex = 0;
let autoplayTimer;

function renderDots() {
  dotsContainer.innerHTML = "";

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => {
      showSlide(index);
      restartAutoplay();
    });
    dotsContainer.appendChild(dot);
  });
}

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("is-active"));
  currentIndex = (index + slides.length) % slides.length;
  slides[currentIndex].classList.add("is-active");

  const dots = dotsContainer.querySelectorAll(".dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

function restartAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(nextSlide, 4200);
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (slides.length > 0 && dotsContainer && prevButton && nextButton) {
  nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoplay();
  });

  prevButton.addEventListener("click", () => {
    prevSlide();
    restartAutoplay();
  });

  renderDots();
  showSlide(0);
  restartAutoplay();
}

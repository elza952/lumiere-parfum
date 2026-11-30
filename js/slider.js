const initSlider = (slider) => {
  const track = slider.querySelector(".slider__track");
  const slides = slider.querySelectorAll(".slide");
  const prevButton = slider.querySelector(".slider__arrow--prev");
  const nextButton = slider.querySelector(".slider__arrow--next");
  const dots = slider.querySelectorAll(".slider__dot");
  const autoplayDelay = 5000;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentIndex = 0;
  let autoplayId = null;

  const goToSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, i) => {
      const isActive = i === currentIndex;
      slide.classList.toggle("slide--active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
    });

    dots.forEach((dot, i) => {
      const isActive = i === currentIndex;
      dot.classList.toggle("slider__dot--active", isActive);
      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  const stopAutoplay = () => {
    clearInterval(autoplayId);
    autoplayId = null;
  };

  const startAutoplay = () => {
    stopAutoplay();

    if (prefersReducedMotion) {
      return;
    }

    autoplayId = setInterval(() => goToSlide(currentIndex + 1), autoplayDelay);
  };

  prevButton.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextButton.addEventListener("click", () => goToSlide(currentIndex + 1));

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goToSlide(i));
  });

  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", stopAutoplay);
  slider.addEventListener("focusout", startAutoplay);

  goToSlide(0);
  startAutoplay();
};

const slider = document.querySelector(".slider");

if (slider) {
  initSlider(slider);
}

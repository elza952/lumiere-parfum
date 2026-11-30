const initSlider = (slider) => {
  const track = slider.querySelector(".slider__track");
  const slides = slider.querySelectorAll(".slide");
  const prevButton = slider.querySelector(".slider__arrow--prev");
  const nextButton = slider.querySelector(".slider__arrow--next");
  const dots = slider.querySelectorAll(".slider__dot");
  let currentIndex = 0;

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

  prevButton.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextButton.addEventListener("click", () => goToSlide(currentIndex + 1));

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goToSlide(i));
  });

  goToSlide(0);
};

const slider = document.querySelector(".slider");

if (slider) {
  initSlider(slider);
}

const filterButtons = document.querySelectorAll(".filter__button");
const perfumeCards = document.querySelectorAll(".card[data-family]");
const productsCount = document.getElementById("products-count");

const filterPerfumes = (family) => {
  let visibleCount = 0;

  perfumeCards.forEach((card) => {
    const isVisible = family === "all" || card.dataset.family === family;
    card.hidden = !isVisible;

    if (isVisible) {
      visibleCount += 1;
    }
  });

  productsCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "perfume" : "perfumes"}`;
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((otherButton) => {
      const isActive = otherButton === button;
      otherButton.classList.toggle("filter__button--active", isActive);
      otherButton.setAttribute("aria-pressed", String(isActive));
    });

    filterPerfumes(button.dataset.filter);
  });
});

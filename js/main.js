const currentPage = window.location.pathname.split("/").pop() || "index.html";
const navLinks = document.querySelectorAll(".nav__link");

navLinks.forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("nav__link--active");
    link.setAttribute("aria-current", "page");
  }
});

const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("main-nav");

const setNavOpen = (isOpen) => {
  nav.classList.toggle("nav--open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
};

navToggle.addEventListener("click", () => {
  setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("nav--open")) {
    setNavOpen(false);
    navToggle.focus();
  }
});

const desktopQuery = window.matchMedia("(min-width: 993px)");

desktopQuery.addEventListener("change", (event) => {
  if (event.matches) {
    setNavOpen(false);
  }
});

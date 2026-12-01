const passwordToggles = document.querySelectorAll(".password-toggle");

passwordToggles.forEach((toggle) => {
  const input = document.getElementById(toggle.getAttribute("aria-controls"));

  toggle.addEventListener("click", () => {
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    toggle.textContent = isHidden ? "Hide" : "Show";
    toggle.setAttribute("aria-pressed", String(isHidden));
    input.focus();
  });
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const setError = (input, message) => {
  const group = input.closest(".form__group");
  group.classList.add("form__group--error");
  group.querySelector(".form__error").textContent = message;
  input.setAttribute("aria-invalid", "true");
};

const clearError = (input) => {
  const group = input.closest(".form__group");

  if (!group) {
    return;
  }

  group.classList.remove("form__group--error");
  group.querySelector(".form__error").textContent = "";
  group.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
};

const checkField = (input, getMessage) => {
  const message = getMessage(input.value);

  if (message) {
    setError(input, message);
    return false;
  }

  clearError(input);
  return true;
};

const validateEmail = (value) => {
  if (!value.trim()) {
    return "Please enter your email.";
  }

  if (!emailPattern.test(value.trim())) {
    return "Please enter a valid email address.";
  }

  return "";
};

const handleSubmit = (form, validate) => {
  form.addEventListener("submit", (event) => {
    if (!validate()) {
      event.preventDefault();
      form.querySelector('[aria-invalid="true"]').focus();
    }
  });

  form.addEventListener("input", (event) => clearError(event.target));
};

const loginForm = document.getElementById("login-form");

if (loginForm) {
  const loginEmail = document.getElementById("login-email");
  const loginPassword = document.getElementById("login-password");

  handleSubmit(loginForm, () => {
    const isEmailValid = checkField(loginEmail, validateEmail);
    const isPasswordValid = checkField(loginPassword, (value) =>
      value ? "" : "Please enter your password.",
    );

    return isEmailValid && isPasswordValid;
  });
}

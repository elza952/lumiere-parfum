const passwordToggles = document.querySelectorAll(".password-toggle");

const setPasswordVisibility = (toggle, isVisible) => {
  const input = document.getElementById(toggle.getAttribute("aria-controls"));
  input.type = isVisible ? "text" : "password";
  toggle.textContent = isVisible ? "Hide" : "Show";
  toggle.setAttribute("aria-pressed", String(isVisible));
  return input;
};

passwordToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const isVisible = toggle.getAttribute("aria-pressed") === "true";
    setPasswordVisibility(toggle, !isVisible).focus();
  });
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const linkError = (input, error) => {
  const ids = (input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);

  if (!ids.includes(error.id)) {
    input.setAttribute("aria-describedby", [...ids, error.id].join(" "));
  }
};

const setError = (input, message) => {
  const group = input.closest(".form__group");
  const error = group.querySelector(".form__error");
  group.classList.add("form__group--error");
  error.textContent = message;
  input.setAttribute("aria-invalid", "true");
  linkError(input, error);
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

const handleSubmit = (form, validate, onSuccess) => {
  form.addEventListener("submit", (event) => {
    if (!validate()) {
      event.preventDefault();
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    if (onSuccess) {
      event.preventDefault();
      onSuccess();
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

const phonePattern = /^\+?[\d\s-]{8,16}$/;
const minimumAge = 16;

const parseDate = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const getAge = (birthdate) => {
  const today = new Date();
  const age = today.getFullYear() - birthdate.getFullYear();
  const hasHadBirthday =
    today.getMonth() > birthdate.getMonth() ||
    (today.getMonth() === birthdate.getMonth() && today.getDate() >= birthdate.getDate());

  return hasHadBirthday ? age : age - 1;
};

const validateName = (value) => {
  if (!value.trim()) {
    return "Please enter your full name.";
  }

  if (value.trim().length < 3) {
    return "Your name must be at least 3 characters.";
  }

  return "";
};

const validatePhone = (value) =>
  !value.trim() || phonePattern.test(value.trim()) ? "" : "Please enter a valid phone number.";

const validateBirthdate = (value) => {
  if (!value) {
    return "Please enter your birthdate.";
  }

  const birthdate = parseDate(value);

  if (birthdate > new Date()) {
    return "Birthdate cannot be in the future.";
  }

  if (getAge(birthdate) < minimumAge) {
    return `You must be at least ${minimumAge} years old to register.`;
  }

  return "";
};

const validatePassword = (value) => {
  if (!value) {
    return "Please create a password.";
  }

  if (value.length < 8) {
    return "Password must be at least 8 characters.";
  }

  if (!/[A-Z]/.test(value)) {
    return "Password must contain at least one uppercase letter.";
  }

  if (!/\d/.test(value)) {
    return "Password must contain at least one number.";
  }

  return "";
};

const registerForm = document.getElementById("register-form");

if (registerForm) {
  const registerName = document.getElementById("register-name");
  const registerEmail = document.getElementById("register-email");
  const registerPhone = document.getElementById("register-phone");
  const registerBirthdate = document.getElementById("register-birthdate");
  const registerFamily = document.getElementById("register-family");
  const genderInput = registerForm.querySelector('input[name="gender"]');
  const registerPassword = document.getElementById("register-password");
  const registerConfirm = document.getElementById("register-confirm");
  const registerTerms = document.getElementById("register-terms");
  const registerSuccess = document.getElementById("register-success");

  const showRegisterSuccess = () => {
    const firstName = registerName.value.trim().split(" ")[0];
    registerSuccess.textContent = `Welcome to Lumière, ${firstName}! Your account has been created.`;
    registerSuccess.hidden = false;

    registerForm.reset();
    registerForm
      .querySelectorAll(".password-toggle")
      .forEach((toggle) => setPasswordVisibility(toggle, false));

    registerSuccess.focus();
  };

  registerForm.addEventListener("input", () => {
    registerSuccess.hidden = true;
  });

  const validateConfirm = (value) => {
    if (!value) {
      return "Please confirm your password.";
    }

    return value === registerPassword.value ? "" : "Passwords do not match.";
  };

  const validateRegister = () => {
    const results = [
      checkField(registerName, validateName),
      checkField(registerEmail, validateEmail),
      checkField(registerPhone, validatePhone),
      checkField(registerBirthdate, validateBirthdate),
      checkField(genderInput, () =>
        registerForm.querySelector('input[name="gender"]:checked') ? "" : "Please select an option.",
      ),
      checkField(registerFamily, (value) => (value ? "" : "Please choose a scent family.")),
      checkField(registerPassword, validatePassword),
      checkField(registerConfirm, validateConfirm),
      checkField(registerTerms, () =>
        registerTerms.checked ? "" : "You must agree to the terms to continue.",
      ),
    ];

    return results.every(Boolean);
  };

  handleSubmit(registerForm, validateRegister, showRegisterSuccess);
}

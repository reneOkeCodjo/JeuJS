import { els } from "../helpers/helpers.js";

const form = els("form");

const passwordPattern = {
  hasUppercase: /[A-Z]/,
  hasLowercase: /[a-z]/,
  hasNumber: /[0-9]/,
  hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.\/?]/,
};

const usernamePattern = {
  minLength: /^.{3,20}$/,
};

const validateUsername = (username) => {
  for (const [_, value] of Object.entries(usernamePattern)) {
    if (!value.test(username)) {
      displayError("username", "Username is invalid");
      return false;
    }
  }
  els(`username-error`).textContent = "";
  return true;
};

const displayError = (input, error) => {
  els(`${input}-error`).textContent = error;
};

const validatePassword = (password) => {
  for (const [_, value] of Object.entries(passwordPattern)) {
    if (!value.test(password)) {
      switch (_) {
        case "hasSpecialChar":
          displayError(
            "password",
            "Password must contain at least one special character",
          );
          break;
        case "hasNumber":
          displayError("password", "Password must contain at least one number");
          break;
        case "hasUppercase":
          displayError(
            "password",
            "Password must contain at least one uppercase letter",
          );
          break;
        case "hasLowercase":
          displayError(
            "password",
            "Password must contain at least one lowercase letter",
          );
          break;
        default:
          displayError("password", "Password is invalid");
          break;
      }
      return false;
    }
  }
  displayError("password", "");
  return true;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const usernameInput = els("username");
  const passwordInput = els("password");
  const message = els("message");

  const username = usernameInput.value;
  const password = passwordInput.value;

  const isUsernameValid = validateUsername(username);
  const isPasswordValid = validatePassword(password);

  if (!isUsernameValid || !isPasswordValid) {
    message.textContent = "Invalid username or password";
    return;
  }

  form.submit();
});

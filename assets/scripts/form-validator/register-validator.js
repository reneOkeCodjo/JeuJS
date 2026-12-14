import { els, checker, displayError } from "../helpers/helpers.js";
import { passwordPattern, usernamePattern } from "./constants.js";

const form = els("form");

const validateUsername = (username) => {
  return checker(usernamePattern, username, (key) => {
    displayError("username", usernamePattern[key].message);
  });
};

const validatePassword = (password) => {
  return checker(passwordPattern, password, (key) => {
    displayError("password", passwordPattern[key].message);
  });
};

const validateForm = (e) => {
  e.preventDefault();

  const username = els("username").value;
  const password = els("password").value;
  const message = els("message");

  if (!username || !password) {
    message.textContent = "Please fill in all fields";
    return;
  }

  const isUsernameValid = validateUsername(username);
  const isPasswordValid = validatePassword(password);

  if (!isUsernameValid || !isPasswordValid) {
    message.textContent = "Errors occurs during register, please check your information";
    return;
  }

  // Submit the form
  form.submit();
};

form.addEventListener("submit", validateForm);

import { els, checker, displayError } from "../helpers/helpers.js";
import { passwordPattern, usernamePattern } from "./constants.js";

const form = els("form");

/**
 * Validate username
 * @param {string} username - The username to validate
 * @returns {boolean} - True if the username is valid, false otherwise
 */
const validateUsername = (username) => {
  return checker(usernamePattern, username, (key) => {
    // displayError("username", usernamePattern[key].message);
  });
};

/**
 * Validate password
 * @param {string} password - The password to validate
 * @returns {boolean} - True if the password is valid, false otherwise
 */
const validatePassword = (password) => {
  return checker(passwordPattern, password, (key) => {
    // displayError("password", passwordPattern[key].message);
  });
};

/**
 * Validate the form
 * @param {Event} e - The event object
 */
const validateForm = (e) => {
  e.preventDefault();

  const username = els("username").value;
  const password = els("password").value;
  const message = els("message");

  const isUsernameValid = validateUsername(username);
  const isPasswordValid = validatePassword(password);

  if (!isUsernameValid || !isPasswordValid) {
    message.textContent = "Invalid username or password";
    return;
  }

  // Submit the form
  form.submit();
};

form.addEventListener("submit", validateForm);

/**
 * Get an element by its id
 * @param {string} id - The id of the element
 * @returns {HTMLElement} - The element
 */
const els = (id) => document.getElementById(id);

/**
 * Create an element
 * @param {string} tag - The tag of the element
 * @param {Object} attributes - The attributes of the element
 * @returns {HTMLElement} - The created element
 */
const createElement = (tag, attributes = {}) => {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (key === "style") {
      for (const [styleKey, styleValue] of Object.entries(value)) {
        element.style[styleKey] = styleValue;
      }
    } else if (key === "textContent") {
      element.textContent = value;
    } else {
      element.setAttribute(key, value);
    }
  }
  return element;
};

/**
 * Check if the value matches the pattern
 * @param {Object} pattern - The pattern to check against
 * @param {string} text - The text to check
 * @param {Function} callback - The callback to call if the value does not match the pattern
 * @returns {boolean} - True if the value matches the pattern, false otherwise
 */
const checker = (pattern, text, callback) => {
  for (const [key, value] of Object.entries(pattern)) {
    if (!value.test.test(text)) {
      callback(key);
      return false;
    }
  }
  return true;
};

/**
 * Display an error message for an input in its error container
 * @param {string} input - The input to display the error message for
 * @param {string} error - The error message to display
 */
const displayError = (input, error) => {
  els(`${input}-error`).textContent = error;
};

export { els, createElement, checker, displayError };

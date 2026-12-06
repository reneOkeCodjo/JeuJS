const body = document.body;

// Remove padding from body
body.style.padding = "0";
body.style.margin = "0";

// create a canvas element
const canvas = document.createElement("canvas");

// Get window width and height
const width = window.innerWidth;
const height = window.innerHeight;

// Set canvas width and height
canvas.width = width;
canvas.height = height;

// Set canvas color style to black
canvas.style.backgroundColor = "black";
canvas.style.display = "block";

// Append canvas to body
body.appendChild(canvas);

export { canvas };

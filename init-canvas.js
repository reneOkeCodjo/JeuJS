import { initCanvas, updateCanvasConfig } from "./game-status.js";
import { createElement } from "./helpers.js";

const body = document.body;

// Remove padding from body
body.style.padding = "0";
body.style.margin = "0";

// create a canvas element
const canvas = createElement("canvas", {
    style: {
        backgroundColor: "white",
        display: "block",
    }
});
initCanvas(canvas);

// Get window width and height
const width = window.innerWidth;
const height = window.innerHeight;

// Set canvas width and height
updateCanvasConfig(width, height);


// Append canvas to body
body.appendChild(canvas);

export { canvas };

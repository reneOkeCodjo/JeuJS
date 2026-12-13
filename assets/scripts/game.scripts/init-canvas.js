import { initCanvas, updateCanvasConfig } from "./game-status.js";
import { createElement, els } from "../helpers/helpers.js";

const body = document.body;
const gamePanel = els("game-panel");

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
const width = gamePanel.clientWidth;
const height = gamePanel.clientHeight;

// Set canvas width and height
updateCanvasConfig(width, height);


// Append canvas to body
gamePanel.appendChild(canvas);

export { canvas };

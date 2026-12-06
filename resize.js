import { gameStatus, updateCanvasConfig } from "./game-status.js";
import { grid } from "./init-grid.js";

window.addEventListener("resize", () => {
  const newWidth = window.innerWidth;
  const newHeight = window.innerHeight;

  // Compute ratio of new width and height
  const xRatio = newWidth / gameStatus.canvasConfig.width;
  const yRatio = newHeight / gameStatus.canvasConfig.height;

  updateCanvasConfig(newWidth, newHeight);
  grid.computeCellSize();
});
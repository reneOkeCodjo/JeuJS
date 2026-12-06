import { gameStatus, updateCanvasConfig } from "./game-status.js";
import { game } from "./game.js";

window.addEventListener("resize", () => {
  const newWidth = window.innerWidth;
  const newHeight = window.innerHeight;
  
  updateCanvasConfig(newWidth, newHeight);
  game.grid.computeCellSize();
});
import { updateCanvasConfig } from "./game-status.js";
import { els } from "../helpers/helpers.js";
import { game } from "./game.js";

const gamePanel = els("game-panel");

window.addEventListener("resize", () => {
  const newWidth = gamePanel.clientWidth;
  const newHeight = gamePanel.clientHeight;
  updateCanvasConfig(newWidth, newHeight);
  game.grid.computeCellSize();
});
import { gameStatus } from "./game-status.js";
import {
  mousePositionDebug,
  cellPositionDebug,
  currentPlayerDebug,
} from "./debug.js";
import { BOARD_STATE, game } from "./game.js";
import { ruler } from "./ruler.js";

document.addEventListener("mousemove", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  mousePositionDebug(x, y);
});

function screenToCell(x, y) {
  const { offsetX, offsetY, cellWidth, cellHeight, numRows, numCols } = gameStatus.gridConfig;
  const row = Math.floor((y - offsetY) / cellHeight);
  const col = Math.floor((x - offsetX) / cellWidth);
  if (row < 0 || col < 0 || row >= numRows || col >= numCols) {
    return null;
  }
  return { row, col };
}

document.addEventListener("click", (event) => {
  const x = event.clientX;
  const y = event.clientY;

  const cell = screenToCell(x, y);
  if (!cell) return;
  cellPositionDebug(cell.row, cell.col);
  if (ruler.canplay(cell.row, cell.col, true)) {
    ruler.switchPlayer();
    currentPlayerDebug(ruler.CURRENT_PLAYER);
  }
});

import { gameStatus } from "./game-status.js";
import { mousePositionDebug, cellPositionDebug, currentPlayerDebug } from "./debug.js";
import { BOARD_STATE, game } from "./game.js";
import { ruler } from "./ruler.js";

document.addEventListener("mousemove", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  const row = Math.floor(y / gameStatus.gridConfig.cellHeight);
  const col = Math.floor(x / gameStatus.gridConfig.cellWidth);
  mousePositionDebug(x, y);
});

document.addEventListener("click", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  const row = Math.floor(x / gameStatus.gridConfig.cellHeight);
  const col = Math.floor(y / gameStatus.gridConfig.cellWidth);
  
  cellPositionDebug(row, col);

  const xrow = col;
  const ycol = row;

  if (ruler.canplay(xrow, ycol, true)) {
    ruler.switchPlayer();
    currentPlayerDebug(ruler.CURRENT_PLAYER);
    console.log(game.BLACK_POS, game.WHITE_POS);
  }
});

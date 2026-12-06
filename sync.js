import { gameStatus } from "./game-status.js";
import { mousePositionDebug, cellPositionDebug } from "./debug.js";

document.addEventListener("mousemove", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  const row = Math.floor(y / gameStatus.gridConfig.cellHeight);
  const col = Math.floor(x / gameStatus.gridConfig.cellWidth);
  mousePositionDebug(x, y);
});

const currentPosition = {
  row: null,
  col: null,
};
document.addEventListener("click", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  const row = Math.floor(y / gameStatus.gridConfig.cellHeight);
  const col = Math.floor(x / gameStatus.gridConfig.cellWidth);

  // only catch click on the grid
  if (row >= 0 && row < gameStatus.gridConfig.numRows && col >= 0 && col < gameStatus.gridConfig.numCols){
    currentPosition.row = row;
    currentPosition.col = col;
    cellPositionDebug(currentPosition.row, currentPosition.col);
  }
});

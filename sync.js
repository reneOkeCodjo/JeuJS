import { grid } from "./display-grid.js";
import { debugMousePos, debugGridPos } from "./debug.js";

document.addEventListener("mousemove", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  const row = Math.floor(y / grid.CELL_HEIGHT);
  const col = Math.floor(x / grid.CELL_WIDTH);
  debugMousePos(x, y);
});

const currentPosition = {
  row: null,
  col: null,
};
document.addEventListener("click", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  const row = Math.floor(y / grid.CELL_HEIGHT);
  const col = Math.floor(x / grid.CELL_WIDTH);

  // only catch click on the grid
  if (row >= 0 && row < grid.NUM_ROWS && col >= 0 && col < grid.NUM_COLS){
    currentPosition.row = row;
    currentPosition.col = col;
    debugGridPos(currentPosition.row, currentPosition.col);
  }
});

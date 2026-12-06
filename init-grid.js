import { gameStatus } from "./game-status.js";
import { drawLine } from "./grid-helpers.js";

const ctx = gameStatus.context;

class Grid {
  constructor() {
    const NUM_ROWS = gameStatus.gridConfig.numRows;
    const NUM_COLS = gameStatus.gridConfig.numCols;
    this.grid = Array.from({ length: NUM_ROWS }, () =>
      Array.from({ length: NUM_COLS }, () => null),
    );

    this.computeCellSize();
  }
  computeCellSize() {
    gameStatus.gridConfig.cellWidth = gameStatus.canvasConfig.width / gameStatus.gridConfig.numCols;
    gameStatus.gridConfig.cellHeight = gameStatus.canvasConfig.height / gameStatus.gridConfig.numRows;
  }
  draw() {
    // draw horizontal lines
    for (let i = 0; i <= gameStatus.gridConfig.numRows; i++) {
      drawLine(ctx, 0, i * gameStatus.gridConfig.cellHeight, gameStatus.canvasConfig.width, i * gameStatus.gridConfig.cellHeight);
    }
    // draw vertical lines
    for (let i = 0; i <= gameStatus.gridConfig.numCols; i++) {
      drawLine(ctx, i * gameStatus.gridConfig.cellWidth, 0, i * gameStatus.gridConfig.cellWidth, gameStatus.canvasConfig.height);
    }
  }
}

const grid = new Grid();

export { grid };
import { gameStatus } from "./game-status.js";
import { drawLine } from "./grid-helpers.js";

const ctx = gameStatus.context;

class Grid {
  constructor() {
    this.computeCellSize();
  }
  computeCellSize() {
    const CELL_WIDTH =
      gameStatus.canvasConfig.width / gameStatus.gridConfig.numCols;
    const CELL_HEIGHT =
      gameStatus.canvasConfig.height / gameStatus.gridConfig.numRows;
    const CELL_SIZE = Math.min(CELL_WIDTH, CELL_HEIGHT);

    gameStatus.gridConfig.cellWidth = CELL_SIZE;
    gameStatus.gridConfig.cellHeight = CELL_SIZE;
  }
  draw() {
    const gridHeight = gameStatus.gridConfig.numRows * gameStatus.gridConfig.cellHeight;
    const gridWidth = gameStatus.gridConfig.numCols * gameStatus.gridConfig.cellWidth;
    // draw horizontal lines
    for (let i = 0; i <= gameStatus.gridConfig.numRows; i++) {
      drawLine(
        ctx,
        0,
        i * gameStatus.gridConfig.cellHeight,
        gridWidth,
        i * gameStatus.gridConfig.cellHeight,
      );
    }
    // draw vertical lines
    for (let i = 0; i <= gameStatus.gridConfig.numCols; i++) {
      drawLine(
        ctx,
        i * gameStatus.gridConfig.cellWidth,
        0,
        i * gameStatus.gridConfig.cellWidth,
        gridHeight,
      );
    }
  }
}

export { Grid };

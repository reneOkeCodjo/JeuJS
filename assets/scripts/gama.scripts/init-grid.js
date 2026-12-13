import { gameStatus } from "./game-status.js";
import { drawLine } from "../helpers/grid-helpers.js";

const ctx = gameStatus.context;

class Grid {
  constructor() {
    this.computeCellSize();
  }
  computeCellSize() {
    const { width, height } = gameStatus.canvasConfig;
    const { numRows, numCols, padding } =
      gameStatus.gridConfig;

    const availableWidth = width - 2 * padding ;
    const availableHeight = height - 2 * padding ;

    const CELL_SIZE = Math.min(
      availableWidth / numCols,
      availableHeight / numRows,
    );
    gameStatus.gridConfig.cellWidth = CELL_SIZE;
    gameStatus.gridConfig.cellHeight = CELL_SIZE;
    gameStatus.gridConfig.offsetX = (width - numCols * CELL_SIZE) / 2;
    gameStatus.gridConfig.offsetY = (height - numRows * CELL_SIZE) / 2;
  }
  draw() {
    const { offsetX, offsetY, cellWidth, cellHeight, numRows, numCols } = gameStatus.gridConfig;
    const gridHeight = numRows * cellHeight;
    const gridWidth = numCols * cellWidth;
    // draw horizontal lines
    for (let i = 0; i <= numRows; i++) {
      drawLine(
        ctx,
        offsetX,
        offsetY + i * cellHeight,
        offsetX + gridWidth,
        i * cellHeight + offsetY,
      );
    }
    // draw vertical lines
    for (let i = 0; i <= numCols; i++) {
      drawLine(
        ctx,
        i * cellWidth + offsetX,
        offsetY,
        i * cellWidth + offsetX,
        offsetY + gridHeight,
      );
    }
  }
}

export { Grid };

import { gameStatus } from "./game-status.js";
import { drawLine } from "../helpers/grid-helpers.js";


class Grid {
  constructor() {
    this.computeCellSize();
  }
  /**
   * Compute the cell size
   * @returns {void}
   */
  computeCellSize() {
    // Get the canvas configuration
    const { width, height } = gameStatus.canvasConfig;
    const { numRows, numCols, padding } =
      gameStatus.gridConfig;

    // Compute the available width and height (when removing the padding)
    const availableWidth = width - 2 * padding ;
    const availableHeight = height - 2 * padding ;

    // Compute the cell size
    const CELL_SIZE = Math.min(
      availableWidth / numCols,
      availableHeight / numRows,
    );
    
    // Update the grid configuration
    gameStatus.gridConfig.cellWidth = CELL_SIZE;
    gameStatus.gridConfig.cellHeight = CELL_SIZE;
    gameStatus.gridConfig.offsetX = (width - numCols * CELL_SIZE) / 2;
    gameStatus.gridConfig.offsetY = (height - numRows * CELL_SIZE) / 2;
  }

  /**
   * Draw the grid
   * @returns {void}
   */
  draw() {
    // Get the grid configuration
    const { offsetX, offsetY, cellWidth, cellHeight, numRows, numCols } = gameStatus.gridConfig;

    const ctx = gameStatus.context;
    // Compute the grid height and width
    const gridHeight = numRows * cellHeight;
    const gridWidth = numCols * cellWidth;
    
    // Draw a rouded rectangle at the top left corner of the grid
    ctx.beginPath();
    ctx.roundRect(
      offsetX,
      offsetY,
      gridWidth,
      gridHeight,
      5,
    );
    ctx.fillStyle = "#20c997";
    ctx.fill();
    ctx.closePath();
    
    // draw horizontal lines
    for (let i = 1; i < numRows; i++) {
      drawLine(
        ctx,
        offsetX,
        offsetY + i * cellHeight,
        offsetX + gridWidth,
        i * cellHeight + offsetY,
      );
    }
    // draw vertical lines
    for (let i = 1; i < numCols; i++) {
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

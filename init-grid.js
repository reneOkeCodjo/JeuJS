import { canvas } from "./init-canvas.js";

const ctx = canvas.getContext("2d");

/***
 * Init grid constants
 */

const drawLine = (x1, y1, x2, y2) => {
  ctx.strokeStyle = "white";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
};

class Grid {
  constructor(NUM_ROWS, NUM_COLS) {
    this.NUM_ROWS = NUM_ROWS;
    this.NUM_COLS = NUM_COLS;
    const CELL_WIDTH = canvas.width / NUM_COLS;
    const CELL_HEIGHT = canvas.height / NUM_ROWS;

    /****
     * Make a sqare cells is done by making
     * the height equal to the width if the width is the smaller dimension.
     * Otherwise, make the width equal to the height.
     */
    this.CELL_WIDTH = CELL_WIDTH;
    this.CELL_HEIGHT = CELL_HEIGHT < CELL_WIDTH ? CELL_HEIGHT : CELL_WIDTH;
    this.grid = Array.from({ length: NUM_ROWS * NUM_COLS });
  }

  setCell(row, col, value) {
    this.grid[row * this.NUM_COLS + col] = value;
  }

  getCell(row, col) {
    return this.grid[row * this.NUM_COLS + col];
  }

  draw() {
    for (let row = 0; row <= this.NUM_ROWS; row++) {
      drawLine(
        0,
        row * this.CELL_HEIGHT,
        this.NUM_COLS * this.CELL_WIDTH,
        row * this.CELL_HEIGHT,
      );
    }
    for (let col = 0; col <= this.NUM_COLS; col++) {
      drawLine(
        col * this.CELL_WIDTH,
        0,
        col * this.CELL_WIDTH,
        this.NUM_COLS * this.CELL_HEIGHT,
      );
    }
  }
}
export { Grid };

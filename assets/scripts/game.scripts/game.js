import { Grid } from "./init-grid.js";
import { gameStatus } from "./game-status.js";
import { drawCircle } from "../helpers/grid-helpers.js";

export const BOARD_STATE = {
  BLACK: "noir",
  WHITE: "blanc",
  PLAYABLE: "gris",
  EMPTY: null,
};

class Game {
  constructor() {
    this.grid = new Grid();
    this.board = Array.from({ length: gameStatus.gridConfig.numRows }, () =>
      Array.from({ length: gameStatus.gridConfig.numCols }, () => null),
    );
    this.init();
  }

  /**
   * Initialize the game
   * @returns {void}
   */
  init() {
    function computeMiddlePosition(num) {
      if (num % 2 === 0) return num / 2 - 1;
      return Math.floor(num / 2);
    }
    const MIDDLE_ROW = computeMiddlePosition(gameStatus.gridConfig.numRows);
    const MIDDLE_COL = computeMiddlePosition(gameStatus.gridConfig.numCols);
    // INIT OTHELLO BOARD STARTING POSITIONS
    this.BLACK_POS = [
      [MIDDLE_ROW, MIDDLE_COL],
      [MIDDLE_ROW + 1, MIDDLE_COL + 1],
    ];
    this.WHITE_POS = [
      [MIDDLE_ROW, MIDDLE_COL + 1],
      [MIDDLE_ROW + 1, MIDDLE_COL],
    ];

    this.BLACK_POS.forEach((pos) => {
      this.board[pos[0]][pos[1]] = BOARD_STATE.BLACK;
    });
    this.WHITE_POS.forEach((pos) => {
      this.board[pos[0]][pos[1]] = BOARD_STATE.WHITE;
    });
  }

  /**
   * Reset the game
   * @returns {void}
   */
  reset() {
    const { numRows, numCols } = gameStatus.gridConfig;
    // Override the board
    this.board = Array.from({ length: numRows }, () =>
      Array.from({ length: numCols }, () => null),
    );
    // Initialize the game again
    this.init();
  }

  /**
   * Draw the game
   * @returns {void}
   */
  draw() {
    this.grid.draw();

    // Draw the black pieces
    this.BLACK_POS.forEach((pos) => {
      this.drawPiece(pos[0], pos[1], "black");
    });
    this.WHITE_POS.forEach((pos) => {
      this.drawPiece(pos[0], pos[1], "white");
    });
  }

  /**
   * Draw a piece
   * @param {number} row - The row of the piece
   * @param {number} col - The column of the piece
   * @param {string} color - The color of the piece
   * @returns {void}
   */
  drawPiece(row, col, color) {
    const ctx = gameStatus.context;
    const { offsetX, offsetY, cellWidth, cellHeight } = gameStatus.gridConfig;
    drawCircle(
      ctx,
      offsetX + col * cellWidth,
      offsetY + row * cellHeight,
      cellWidth / 2,
      color,
    );
  }
}

const game = new Game();

export { game };

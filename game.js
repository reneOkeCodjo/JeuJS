import { Grid } from "./init-grid.js";
import { gameStatus } from "./game-status.js";
import { drawCircle } from "./grid-helpers.js";

export const BOARD_STATE = {
  BLACK: "black",
  WHITE: "red",
  PLAYABLE: "grey",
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

  reset() {
    const { numRows, numCols } = gameStatus.gridConfig;
    this.board = Array.from({ length: numRows }, () =>
      Array.from({ length: numCols }, () => null),
    );
    this.init();
    console.log(this.board, this.BLACK_POS, this.WHITE_POS);
  }

  draw() {
    this.grid.draw();
    this.BLACK_POS.forEach((pos) => {
      this.drawPiece(pos[0], pos[1], BOARD_STATE.BLACK);
    });
    this.WHITE_POS.forEach((pos) => {
      this.drawPiece(pos[0], pos[1], BOARD_STATE.WHITE);
    });
  }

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

import { ruler } from "./ruler.js";
import { game } from "./game.js";

/**
 * Computer class
 * @param {Game} game - The game instance
 * @returns {Computer} - The Computer instance
 */
class Computer {
  constructor(game) {
    this.game = game;
    this.CURRENT_PLAYER = ruler.CURRENT_PLAYER;
    this.playablePositions = [];
  }

  /**
   * Add playable positions to the computer
   * @returns {void}
   */
  addPlayablePositions() {
    this.playablePositions = [];
    // Add playable positions to the computer
    this.game.board.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        // Check if the cell is empty
        if (cell === null) {
          // Check if the cell is playable
          if (ruler.canplay(rowIndex, colIndex, false)) {
            this.playablePositions.push({ row: rowIndex, col: colIndex });
          }
        }
      });
    });
  }

  /**
   * Draw the playable positions
   * @returns {void}
   */
  draw() {
    // Draw the playable positions
    this.playablePositions.forEach((position) => {
      // Draw the piece
      this.game.drawPiece(position.row, position.col, "grey");
    });
  }
}

/**
 * Computer instance
 * @type {Computer}
 */
const computer = new Computer(game);

export { computer };

import { ruler } from "./ruler.js";
import { BOARD_STATE, game } from "./game.js";

class Computer {
  constructor(game) {
    this.game = game;
    this.CURRENT_PLAYER = ruler.CURRENT_PLAYER;
    this.playablePositions = [];
  }

  addPlayablePositions() {
    this.playablePositions = [];
    this.game.board.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        if (cell === null) {
                if (ruler.canplay(rowIndex, colIndex, false)) {
                  console.log(this)
                    this.playablePositions.push({ row: rowIndex, col: colIndex });
                }
            }
        });
    });
  }

  draw() {
    this.playablePositions.forEach((position) => {
      this.game.drawPiece(position.row, position.col, BOARD_STATE.PLAYABLE);
    });
  }
}
const computer = new Computer(game);

export { computer };
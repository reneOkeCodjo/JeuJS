import { game, BOARD_STATE } from "./game.js";

/**
 * Ruler class
 * @param {Game} game - The game instance
 * @returns {Ruler} - The Ruler instance
 */
class Ruler {
  constructor(game) {
    this.board = game.board;
    this.CURRENT_PLAYER = BOARD_STATE.BLACK;
    this.directionsAllowed = [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1],
    ];
    this.gameOver = false;
  }
  /**
   * Check if the player can play in the given position
   * @param {number} x - The x coordinate of the position
   * @param {number} y - The y coordinate of the position
   * @param {boolean} flip - Whether to flip the pieces
   * @returns {boolean} - True if the player can play in the given position, false otherwise
   */
  canplay(x, y, flip = false) {
    if (this.board[x][y] !== null) return false;
    let canplay = false;
    for (const direction of this.directionsAllowed) {
      if (this.canflip(x, y, direction, flip)) {
        canplay = true;
        if (!flip) break;
      }
    }

    if (canplay && flip) {
      this.board[x][y] = this.CURRENT_PLAYER;
      if (this.CURRENT_PLAYER === BOARD_STATE.BLACK) {
        this.addPos(x, y, game.BLACK_POS);
      } else {
        this.addPos(x, y, game.WHITE_POS);
      }
    }
    return canplay;
  }

  /**
   * Get the score of the game
   * @returns {object} - The score of the game
   */
  getScore() {
    return {
      black: game.BLACK_POS.length,
      white: game.WHITE_POS.length,
    };
  }

  /**
   * Reset the ruler
   * @returns {void}
   */
  reset() {
    this.CURRENT_PLAYER = BOARD_STATE.BLACK;
    this.board = game.board;
  }

  /**
   * Switch the player
   * @returns {void}
   */
  switchPlayer() {
    this.CURRENT_PLAYER =
      this.CURRENT_PLAYER === BOARD_STATE.BLACK
        ? BOARD_STATE.WHITE
        : BOARD_STATE.BLACK;
  }

  /**
   * Add a position to the list
   * @param {number} x - The x coordinate of the position
   * @param {number} y - The y coordinate of the position
   * @param {array} list - The list of positions
   * @returns {void}
   */
  addPos(x, y, list) {
    list.push([x, y]);
  }

  /**
   * Remove a position from the list
   * @param {number} x - The x coordinate of the position
   * @param {number} y - The y coordinate of the position
   * @param {array} list - The list of positions
   * @returns {array} - The list of positions
   */
  removePos(x, y, list) {
    return list.filter((pos) => !(pos[0] === x && pos[1] === y));
  }
  
  /**
   * Update the board
   * @param {number} x - The x coordinate of the position
   * @param {number} y - The y coordinate of the position
   * @returns {void}
   */
  updateBoard(x, y) {
    this.board[x][y] = this.CURRENT_PLAYER;
    if (this.CURRENT_PLAYER === BOARD_STATE.BLACK) {
      this.addPos(x, y, game.BLACK_POS);
      game.WHITE_POS = this.removePos(x, y, game.WHITE_POS);
    } else {
      this.addPos(x, y, game.WHITE_POS);
      game.BLACK_POS = this.removePos(x, y, game.BLACK_POS);
    }
  }

  /**
   * Check if the player can flip the pieces in the given direction
   * @param {number} x - The x coordinate of the position
   * @param {number} y - The y coordinate of the position
   * @param {array} direction - The direction to check
   * @param {boolean} flip - Whether to flip the pieces
   * @param {number} depth - The depth of the recursion
   * @returns {boolean} - True if the player can flip the pieces in the given direction, false otherwise
   */
  canflip(x, y, direction, flip, depth = 0) {
    const newX = x + direction[0];
    const newY = y + direction[1];
    try {
      // not bounded
      if (this.board[newX][newY] === null) {
        return false;
      }
      // not bounded yet
      if (depth > 0) {
        if (this.board[newX][newY] === this.CURRENT_PLAYER) return true;
      }

      if (this.board[newX][newY] !== this.CURRENT_PLAYER) {
        if (this.canflip(newX, newY, direction, flip, ++depth)) {
          if (flip) {
            this.updateBoard(newX, newY);
          }
          return true;
        }
        return false;
      }
    } catch (error) {
      // out of bounds
      return false;
    }
  }
}

/**
 * Ruler instance
 * @type {Ruler}
 */
const ruler = new Ruler(game);

export { ruler };

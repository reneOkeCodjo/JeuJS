import { game, BOARD_STATE } from "./game.js";

class Ruler {
    constructor (game) {
        this.board = game.board;
        this.CURRENT_PLAYER = BOARD_STATE.BLACK;
        this.OPPONENT_PLAYER = BOARD_STATE.WHITE;
        this.directionsAllowed = [
            [-1, -1],
            [-1, 0],
            [-1, 1],
            [0, -1],
            [0, 1],
            [1, -1],
            [1, 0],
            [1, 1],
        ]
    }
    canplay(x, y) {
        if (this.board[x][y] !== null) return false

        this.directionsAllowed.forEach(direction => {
            if (this.isBoundedByIn(x, y, direction)) {
                this.board[x][y] = this.CURRENT_PLAYER;
                game.BLACK_POS.push([x, y]);
                return true;
            }
        })
        return false
    }   

    isBoundedByIn(x, y, direction, depth = 0) {
        const newX = x + direction[0];
        const newY = y + direction[1];
        console.log(newX, newY, this.board[newX][newY], depth);
        try {
            // not bounded
            if (this.board[newX][newY] === null) {
                return false;
            }
            // not bounded yet
            if (depth > 0) {
                if (this.board[newX][newY] === this.CURRENT_PLAYER) return true
            }
            
            if (this.board[newX][newY] === this.OPPONENT_PLAYER) {
                return this.isBoundedByIn(newX, newY, direction, ++depth);
            }

        } catch (error) {
            // out of bounds
            return false;
        }
    }

}


const ruler = new Ruler(game);

export { ruler };
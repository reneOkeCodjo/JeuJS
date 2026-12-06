import { game, BOARD_STATE } from "./game.js";

class Ruler {
    constructor (game) {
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
        ]
    }
    canplay(x, y, flip = false) {
        if (this.board[x][y] !== null) return false
        let canplay = false;
        this.directionsAllowed.forEach(direction => {
            if (this.canflip(x, y, direction, flip)) {
                if (!flip) return true;
                canplay = true;
                this.board[x][y] = this.CURRENT_PLAYER;
                game.BLACK_POS.push([x, y]);
            }
        })
        return canplay;
    }   

    canflip(x, y, direction, flip, depth = 0) {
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
            
            if (this.board[newX][newY] !== this.CURRENT_PLAYER) {
                if (this.canflip(newX, newY, direction, flip, ++depth)) {
                    if (flip) {
                        this.board[newX][newY] = this.CURRENT_PLAYER;
                        game.BLACK_POS.push([newX, newY]);
                        game.WHITE_POS = game.WHITE_POS.filter(pos => pos[0] !== newX && pos[1] !== newY);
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


const ruler = new Ruler(game);

export { ruler };
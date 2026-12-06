import { game } from "./game.js";

class Ruler {
    constructor (game) {
        this.board = game.board;
    }
    canplay(x, y) {
        if (this.board[x][y] !== null) return false 
        return true
    }   
}
const ruler = new Ruler(game);

export { ruler };
import { gameStatus } from "./game-status.js";
import { els } from "./helpers.js";
import { ruler } from "./ruler.js";

function screenToCell(x, y) {
  const { offsetX, offsetY, cellWidth, cellHeight, numRows, numCols } = gameStatus.gridConfig;
  const row = Math.floor((y - offsetY) / cellHeight);
  const col = Math.floor((x - offsetX) / cellWidth);
  if (row < 0 || col < 0 || row >= numRows || col >= numCols) {
    return null;
  }
  return { row, col };
}

const scorePanel = els("score-panel");
const scoreBlack = els("score-black");
const scoreWhite = els("score-white");

els("game-panel").addEventListener("click", (event) => {
  const rect = gameStatus.canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const cell = screenToCell(x, y);
  if (!cell) return;
  if (ruler.canplay(cell.row, cell.col, true)) {
    const score = ruler.getScore();
    scoreBlack.textContent = score.black;
    scoreWhite.textContent = score.white;
    ruler.switchPlayer();
  }
});

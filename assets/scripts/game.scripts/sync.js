import { gameStatus } from "./game-status.js";
import { els } from "../helpers/helpers.js";
import { ruler } from "./ruler.js";
import { computer } from "./ai.js";

function screenToCell(x, y) {
  const { offsetX, offsetY, cellWidth, cellHeight, numRows, numCols } =
    gameStatus.gridConfig;
  const row = Math.floor((y - offsetY) / cellHeight);
  const col = Math.floor((x - offsetX) / cellWidth);
  if (row < 0 || col < 0 || row >= numRows || col >= numCols) {
    return null;
  }
  return { row, col };
}

const scoreBlack = els("score-black");
const scoreWhite = els("score-white");
const gameCurrentPlayer = els("game-current-player");

function endGame() {
  ruler.gameOver = true;
  const score = ruler.getScore();
  const whiteScore = score.white;
  const blackScore = score.black;
  if (whiteScore > blackScore) {
    gameCurrentPlayer.textContent = `Fin de la partie, le joueur blanc a gagné`;
  } else if (blackScore > whiteScore) {
    gameCurrentPlayer.textContent = `Fin de la partie, le joueur noir a gagné`;
  } else {
    gameCurrentPlayer.textContent = `Fin de la partie, égalité`;
  }
  scoreBlack.textContent = blackScore;
  scoreWhite.textContent = whiteScore;
}

function turnManagement(call = 0) {
  ruler.switchPlayer();
  computer.addPlayablePositions();

  if (computer.playablePositions.length > 0) {
    gameCurrentPlayer.textContent = `Au ${ruler.CURRENT_PLAYER} de jouer ...`;
    return;
  }
  if (call === 1) {
    endGame();
    return;
  }

  // Fake Waiting for the computer
  setTimeout(() => turnManagement(1), 1000);
}

els("game-panel").addEventListener("click", (event) => {
  const rect = gameStatus.canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const cell = screenToCell(x, y);
  if (!cell) return;
  if (ruler.gameOver) return;
  if (ruler.canplay(cell.row, cell.col, true)) {
    const score = ruler.getScore();
    scoreBlack.textContent = score.black;
    scoreWhite.textContent = score.white;
    turnManagement();
  }
});

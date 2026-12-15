import { els } from "../helpers/helpers.js";
import { game } from "./game.js";
import { ruler } from "./ruler.js";
import { computer } from "./ai.js";
import { gameStatus } from "./game-status.js";

const resetButton = els("reset-button");
const logoutButton = els("logout-button");
const scoreBlack = els("score-black");
const scoreWhite = els("score-white");
const gameCurrentPlayer = els("game-current-player");



// Reset game event listener
resetButton.addEventListener("click", () => {
  game.reset();
  ruler.reset();
  ruler.gameOver = false;
  const score = ruler.getScore();
  scoreBlack.textContent = score.black;
  scoreWhite.textContent = score.white;
  gameCurrentPlayer.textContent = `Au ${ruler.CURRENT_PLAYER} de jouer ...`;
  computer.addPlayablePositions();
});

// Grid configuration panel event listeners
/* const numRowsRange = els("num-rows-range");
const numRowsValue = els("num-rows-value");

numRowsRange.addEventListener("input", () => {
  numRowsValue.textContent = numRowsRange.value;
  gameStatus.gridConfig.numRows = numRowsRange.value;
});

const numColsRange = els("num-cols-range");
const numColsValue = els("num-cols-value");

numColsRange.addEventListener("input", () => {
  numColsValue.textContent = numColsRange.value;
  gameStatus.gridConfig.numCols = numColsRange.value;
});

[numRowsRange, numColsRange].forEach(range => {
  range.addEventListener("input", () => {
    game.reset();
    ruler.reset();
    game.grid.computeCellSize();
    computer.addPlayablePositions();
  });
});
 */
logoutButton.addEventListener("click", () => {
  // request auth/logout.php 
  fetch("/auth/logout.php", {
    method: "POST",
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      window.location.href = "/auth";
    }
  });
});


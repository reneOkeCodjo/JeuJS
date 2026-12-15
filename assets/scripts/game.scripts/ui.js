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

const dialog = els("game-over-dialog");
const dialogResetButton = els("game-over-reset-button");
const dialogCloseButton = els("game-over-close-button");

function closeDialog() {
  dialog.close();
}

dialogCloseButton.addEventListener("click", closeDialog);

function resetGame() {
  dialog.close();
  dialogSaveButton.disabled = false;
  dialogSaveButton.textContent = "Save Score";

  game.reset();
  ruler.reset();
  ruler.gameOver = false;
  const score = ruler.getScore();
  scoreBlack.textContent = score.black;
  scoreWhite.textContent = score.white;
  gameCurrentPlayer.textContent = `Au ${ruler.CURRENT_PLAYER} de jouer ...`;
  computer.addPlayablePositions();
}

resetButton.addEventListener("click", resetGame);
dialogResetButton.addEventListener("click", resetGame);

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
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        window.location.href = "/auth";
      }
    });
});

const dialogSaveButton = els("game-over-save-button")

function saveScore() {
  const score = ruler.getScore();
  const { white, black } = score;
  dialogSaveButton.disabled = true;
  dialogSaveButton.textContent = "Saving...";

  fetch("/game/helpers/save-score.php", {
    method: "POST",
    body: JSON.stringify({ white, black }),
  }).then(response => response.json())
    .then(data => {
      if (data.success) {
        setTimeout(() => {
          dialogSaveButton.textContent = "Saved";
        }, 500);
      } else {
        dialogSaveButton.disabled = false;
        alert(data.message || "Failed to save score");
      }
    }).catch(_ => {
      dialogSaveButton.disabled = false;
    });
}
dialogSaveButton.addEventListener("click", saveScore);
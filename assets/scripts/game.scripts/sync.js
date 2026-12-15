import { gameStatus } from "./game-status.js";
import { els } from "../helpers/helpers.js";
import { ruler } from "./ruler.js";
import { computer } from "./ai.js";

/**
 * Screen to cell conversion
 * As the front coordinates are different from the canvas coordinates, 
 * we need to convert the screen coordinates to cell coordinates.
 * By 
 * @param {number} x - The x coordinate
 * @param {number} y - The y coordinate
 * @returns {Object} - The cell object
 */
function screenToCell(x, y) {
  // Get the grid configuration
  const { offsetX, offsetY, cellWidth, cellHeight, numRows, numCols } =
    gameStatus.gridConfig;

  // Calculate the row and column
  const row = Math.floor((y - offsetY) / cellHeight);
  const col = Math.floor((x - offsetX) / cellWidth);
  // Check if the row and column are out of bounds
  if (row < 0 || col < 0 || row >= numRows || col >= numCols) {
    // Return null if the row and column are out of bounds
    return null;
  }
  // Return the cell object
  return { row, col };
}

const scoreBlack = els("score-black");
const scoreWhite = els("score-white");
const gameCurrentPlayer = els("game-current-player");

/**
 * End the game
 * @returns {void}
 */
function endGame() {
  // Set the game over flag to true
  ruler.gameOver = true;
  // Get the score
  const score = ruler.getScore();
  // Get the score values
  const { white, black } = score;
  // Get the dialog element
  const dialog = els("game-over-dialog");
  // Get the end message element
  const endMessage = els("game-over-end-message");
  // Set the score element text content
  scoreElement.textContent = `Score : ${white} - ${black}`;

  // Check if the white player has won
  if (white > black) {
    gameCurrentPlayer.textContent = `Fin de la partie, le joueur blanc a gagné`;
    endMessage.textContent = `Le joueur blanc a gagné`;
  } else if (black > white) {
    gameCurrentPlayer.textContent = `Fin de la partie, le joueur noir a gagné`;
    endMessage.textContent = `Le joueur noir a gagné`;
  } else {
    gameCurrentPlayer.textContent = `Fin de la partie, égalité`;
    endMessage.textContent = `Égalité`;
  }

  dialog.showModal();

}

/**
 * Turn management
 * @param {number} call - The call number
 * @returns {void}
 */
function turnManagement(call = 0) {
  // Switch the player
  ruler.switchPlayer();
  // Add playable positions to the computer
  computer.addPlayablePositions();

  // Check if the computer has playable positions
  if (computer.playablePositions.length > 0) {
    // Set the current player text content if the computer has playable positions
    gameCurrentPlayer.textContent = `Au ${ruler.CURRENT_PLAYER} de jouer ...`;
    return;
  }

  // Check if the call is 1
  if (call === 1) {
    // End the game means no playable positions for both players
    endGame();
    return;
  }

  // Fake Waiting for the computer
  setTimeout(() => turnManagement(1), 1000);
}


els("game-panel").addEventListener("click", (event) => {
  // Get the canvas bounding client rect
  const rect = gameStatus.canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  // Convert the screen coordinates to cell coordinates
  const cell = screenToCell(x, y);
  // Check if the cell is out of bounds
  if (!cell) return;
  // Check if the game is over
  if (ruler.gameOver) return;

  // Check if the player can play in the cell
  if (ruler.canplay(cell.row, cell.col, true)) {
    // Get the score
    const score = ruler.getScore();
    // Set the score element text content
    scoreBlack.textContent = score.black;
    scoreWhite.textContent = score.white;

    // Start the turn management
    turnManagement();
  }
});

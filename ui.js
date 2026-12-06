import { els } from "./helpers.js";
import { game } from "./game.js";
import { ruler } from "./ruler.js";
import { computer } from "./ai.js";

const resetButton = els("reset-button");
const scoreBlack = els("score-black");
const scoreWhite = els("score-white");

resetButton.addEventListener("click", () => {
  game.reset();
  ruler.reset();
  const score = ruler.getScore();
  scoreBlack.textContent = score.black;
  scoreWhite.textContent = score.white;

  computer.addPlayablePositions();
});


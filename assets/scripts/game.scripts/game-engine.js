import { gameStatus } from "./game-status.js";
import { game } from "./game.js";
import { computer } from "./ai.js";


computer.addPlayablePositions();

/**
 * Animate the game
 * @returns {void}
 */
const animate = () => {
    // Set timeout to animate the game
    setTimeout(() => {
        // Clear the canvas
        gameStatus.context.clearRect(0, 0, gameStatus.canvasConfig.width, gameStatus.canvasConfig.height);
        // Draw the game
        game.draw();
        // Draw the computer playable positions for looping animation
        computer.draw();
        // Request animation frame
        requestAnimationFrame(animate);
    }, 1000 / gameStatus.gameConfig.fps);
}

animate();
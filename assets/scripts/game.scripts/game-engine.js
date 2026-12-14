import { gameStatus } from "./game-status.js";
import { game } from "./game.js";
import { computer } from "./ai.js";


computer.addPlayablePositions();

const animate = () => {
    setTimeout(() => {
        gameStatus.context.clearRect(0, 0, gameStatus.canvasConfig.width, gameStatus.canvasConfig.height);
        game.draw();
        computer.draw();
        requestAnimationFrame(animate);
    }, 1000 / gameStatus.gameConfig.fps);
}

animate();
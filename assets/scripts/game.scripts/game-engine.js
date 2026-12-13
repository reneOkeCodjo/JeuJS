import { gameStatus } from "./game-status.js";
import { game } from "./game.js";
import { computer } from "./ai.js";

const fps = 1
// frameDebug(fps);

computer.addPlayablePositions();

const animate = () => {
    setTimeout(() => {
        gameStatus.context.clearRect(0, 0, gameStatus.canvasConfig.width, gameStatus.canvasConfig.height);
        game.draw();
        computer.draw();
        requestAnimationFrame(animate);
    }, 1000 / fps);
}

animate();
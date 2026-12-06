import { gameStatus } from "./game-status.js";
import { frameDebug } from "./debug.js";
import { game } from "./game.js";

const fps = 1
frameDebug(fps);

const animate = () => {
    setTimeout(() => {
        gameStatus.context.clearRect(0, 0, gameStatus.canvasConfig.width, gameStatus.canvasConfig.height);
        game.draw();
        requestAnimationFrame(animate);
    }, 1000 / fps);
}

animate();
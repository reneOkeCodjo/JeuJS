import { gameStatus } from "./game-status.js";
import { frameDebug } from "./debug.js";
import { grid } from "./init-grid.js";

const fps = 30
frameDebug(fps);

const animate = () => {
    setTimeout(() => {
        gameStatus.context.clearRect(0, 0, gameStatus.canvasConfig.width, gameStatus.canvasConfig.height);
        grid.draw();
        requestAnimationFrame(animate);
    }, 1000 / fps);
}

animate();
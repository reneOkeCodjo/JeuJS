/**
 * Game status
 * @type {Object}
 */
export const gameStatus = {
    /**
     * The canvas element
     * @type {HTMLCanvasElement}
     */
    canvas : null,
    /**
     * The canvas configuration
     * @type {Object}
     */
    canvasConfig : {
        width : null,
        height : null,
    },
    /**
     * The grid configuration
     * @type {Object}
     */
    gridConfig : {
        numRows : 8,
        numCols : 8,
        padding : 10,
        offsetX : 0,
        offsetY : 0,
    },
    /**
     * The game configuration
     * @type {Object}
     */
    gameConfig : {
        fps : 10,
    }
}

/**
 * Initialize the canvas
 * @param {HTMLCanvasElement} canvas - The canvas element
 */
export const initCanvas = (canvas) => {
    gameStatus.canvas = canvas;
    gameStatus.context = canvas.getContext("2d");
}

/**
 * Update the canvas configuration
 * @param {number} width - The width of the canvas
 * @param {number} height - The height of the canvas
 */
export const updateCanvasConfig = (width, height) => {
    gameStatus.canvasConfig = {
        width : width,
        height : height,
    };
    gameStatus.canvas.width = width;
    gameStatus.canvas.height = height;
}

/**
 * Update the grid configuration
 * @param {number} numRows - The number of rows in the grid
 * @param {number} numCols - The number of columns in the grid
 * @param {number} cellWidth - The width of the cell
 * @param {number} cellHeight - The height of the cell
 */
export const updateGridConfig = (numRows, numCols, cellWidth, cellHeight) => {
    gameStatus.gridConfig = {
        numRows : numRows,
        numCols : numCols,
        cellWidth : cellWidth,
        cellHeight : cellHeight,
    };
}

/**
 * Update the game configuration
 * @param {number} fps - The frames per second
 */
export const updateGameConfig = (fps) => {
    gameStatus.gameConfig.fps = fps;
}
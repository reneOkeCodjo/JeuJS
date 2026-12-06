export const gameStatus = {
    canvas : null,
    canvasConfig : {
        width : null,
        height : null,
    },
    gridConfig : {
        numRows : 10,
        numCols : 10,
        padding : 10,
        offsetX : 0,
        offsetY : 0,
    },
    gameConfig : {
        fps : null,
    }
}

export const initCanvas = (canvas) => {
    gameStatus.canvas = canvas;
    gameStatus.context = canvas.getContext("2d");
}

export const updateCanvasConfig = (width, height) => {
    gameStatus.canvasConfig = {
        width : width,
        height : height,
    };
    gameStatus.canvas.width = width;
    gameStatus.canvas.height = height;
}

export const updateGridConfig = (numRows, numCols, cellWidth, cellHeight) => {
    gameStatus.gridConfig = {
        numRows : numRows,
        numCols : numCols,
        cellWidth : cellWidth,
        cellHeight : cellHeight,
    };
}

export const updateGameConfig = (fps) => {
    gameStatus.gameConfig.fps = fps;
}
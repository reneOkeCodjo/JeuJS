import { canvas } from "./init-canvas.js";

const ctx = canvas.getContext("2d");

const mousePos = {
    x: null,
    y: null,
}

/***********
 * Display the mouse position in a div
 ***********/
const debugDiv = document.createElement("div");
debugDiv.style.position = "absolute";
debugDiv.style.bottom = "0";
debugDiv.style.right = "0";
debugDiv.style.padding = "10px";
debugDiv.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
debugDiv.style.color = "white";
debugDiv.style.zIndex = "1000";

/***********
 * Display the mouse position in a span
 ***********/
const xSpan = document.createElement("span");
const ySpan = document.createElement("span");
xSpan.textContent = `  X: ${mousePos.x}`;
ySpan.textContent = `  Y: ${mousePos.y}`;
debugDiv.appendChild(xSpan);
debugDiv.appendChild(ySpan);
document.body.appendChild(debugDiv);


/***********
 * Display the grid position in a div
 ***********/
const gridPos = {
    row: null,
    col: null,
}
const gridPosDiv = document.createElement("div");
gridPosDiv.style.bottom = "0";
gridPosDiv.style.right = "0";
gridPosDiv.style.padding = "10px";
gridPosDiv.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
gridPosDiv.style.color = "white";
gridPosDiv.style.zIndex = "1000";

const rowSpan = document.createElement("span");
const colSpan = document.createElement("span");
rowSpan.textContent = `  Row: ${gridPos.row}`;
colSpan.textContent = `  Col: ${gridPos.col}`;
gridPosDiv.appendChild(rowSpan);
gridPosDiv.appendChild(colSpan);
debugDiv.appendChild(gridPosDiv);


/***********
 * Update the mouse position in the div
 ***********/
const debugMousePos = (x, y) => {
    mousePos.x = x;
    mousePos.y = y;
    xSpan.textContent = `X: ${mousePos.x}`; 
    ySpan.textContent = `Y: ${mousePos.y}`;
}

/***********
 * Update the grid position in the div
 ***********/
const debugGridPos = (row, col) => {
    gridPos.row = row;
    gridPos.col = col;
    rowSpan.textContent = `  Row: ${gridPos.row}`;
    colSpan.textContent = `  Col: ${gridPos.col}`;
}


export { debugMousePos, debugGridPos };
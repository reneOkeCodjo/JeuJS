// import { createElement } from "./helpers.js";


// const frameElement = createElement("div", {
//     id: "frame",
//     textContent: "Frame: 0",
//     style: {
//         position: "absolute",
//         bottom: "10px",
//         right: "10px",
//         padding: "10px",
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         color: "white",
//         zIndex: "1000",
//     },
// });
// document.body.appendChild(frameElement);

// const frameDebug = (frame) => {
//     frameElement.textContent = `Frame: ${frame}`;
// }

// const gridPositionElement = createElement("div", {
//     id: "grid-position",
//     textContent: "Grid Position: 0, 0",
//     style: {
//         position: "absolute",
//         top: "10px",
//         right: "10px",
//         padding: "10px",
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         color: "white",
//         zIndex: "1000",
//     },
// });
// document.body.appendChild(gridPositionElement);

// const gridPositionDebug = (xpos, ypos) => {
//     gridPositionElement.textContent = `Grid Position: ${xpos}, ${ypos}`;
// }

// const mousePositionElement = createElement("div", {
//     id: "mouse-position",
//     textContent: "Mouse Position: 0, 0",
//     style: {
//         position: "absolute",
//         top: "10px",
//         left: "10px",
//         padding: "10px",
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         color: "white",
//         zIndex: "1000",
//     },
// });
// document.body.appendChild(mousePositionElement);

// const mousePositionDebug = (xpos, ypos) => {
//     mousePositionElement.textContent = `Mouse Position: ${xpos}, ${ypos}`;
// }

// const cellPositionElement = createElement("div", {
//     id: "cell-position",
//     textContent: "Cell Position: 0, 0",
//     style: {
//         position: "absolute",
//         bottom: "10px",
//         left: "10px",
//         padding: "10px",
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         color: "white",
//         zIndex: "1000",
//     },
// });
// document.body.appendChild(cellPositionElement);

// const cellPositionDebug = (xpos, ypos) => {
//     cellPositionElement.textContent = `Cell Position: ${xpos}, ${ypos}`;
// }

// const currentPlayerElement = createElement("div", {
//     id: "current-player",
//     textContent: "Current Player: Black",
//     style: {
//         position: "absolute",
//         top: "10px",
//         left: "50%",
//         transform: "translateX(-50%)",
//         padding: "10px",
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         color: "white",
//         zIndex: "1000",
//     },
// });
// document.body.appendChild(currentPlayerElement);

// const currentPlayerDebug = (player) => {
//     currentPlayerElement.textContent = `Current Player: ${player}`;
// }
// export { frameDebug, gridPositionDebug, mousePositionDebug, cellPositionDebug, currentPlayerDebug };
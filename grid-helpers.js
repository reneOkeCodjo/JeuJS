const drawLine = (ctx, x1, y1, x2, y2) => {
  ctx.strokeStyle = "black";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.closePath();
};

const drawCircle = (ctx, x, y, radius, color) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x + radius, y + radius, radius, 0, 2 * Math.PI);
  ctx.fill();
  ctx.closePath();
};

export { drawLine, drawCircle };

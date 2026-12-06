const drawLine = (ctx, x1, y1, x2, y2) => {
  ctx.strokeStyle = "black";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.closePath();
};

export { drawLine };

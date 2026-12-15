const drawLine = (ctx, x1, y1, x2, y2) => {
  ctx.strokeStyle = "white";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = .5;
  ctx.stroke();
  ctx.closePath();
};

const drawCircle = (ctx, x, y, radius, color) => {
  const padding = 10;
  const rad_padding = radius - padding / 2;
  const centerX = x + rad_padding + padding / 2;
  const centerY = y + rad_padding + padding / 2;
  
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(centerX, centerY, rad_padding, 0, 2 * Math.PI);
  ctx.fill();
  ctx.closePath();
};

export { drawLine, drawCircle };

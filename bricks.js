const r = require("raylib");

const createBrick = (x, y, width, height, active, color) => {
  return {
    rec: {
      x,
      y,
      width,
      height,
    },
    active,
    color,
  };
};

const createBricks = (brickConfig, colorPallet) => {
  const {
    row: totalRows,
    column: totalColumns,
    width,
    height,
    startX,
    startY,
    gap,
  } = brickConfig;
  const bricks = [];

  for (let row = 0; row < totalRows; row++) {
    for (let column = 0; column < totalColumns; column++) {
      const x = startX + (width + gap) * column;
      const y = startY + (height + gap) * row;
      const color = colorPallet[Math.floor(Math.random() * colorPallet.length)];
      const brick = createBrick(x, y, width, height, true, color);

      bricks.push(brick);
    }
  }
  return bricks;
};

const drawBricks = (bricks) => {
  for (const brick of bricks) {
    if (brick.active) {
      r.DrawRectangleRec(brick.rec, brick.color);
    }
  }
};

module.exports = { createBricks, drawBricks };

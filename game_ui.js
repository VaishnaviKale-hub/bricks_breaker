const r = require("raylib");
const { drawBricks } = require("./bricks");

const draw_ui = (world) => {
  const {
    screen,
    paddle,
    ball: { x, y, radius },
    bricks,
  } = world;

  drawBricks(bricks);

  r.DrawText("BRICKS BREAKER", 180, 50, 50, r.WHITE);

  r.DrawRectangleRec(paddle, r.BROWN);
  r.DrawCircle(x, y, radius, r.WHITE);
};

module.exports = { draw_ui };

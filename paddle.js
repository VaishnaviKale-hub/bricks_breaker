const r = require("raylib");

const movePaddle = (paddle, screen, dt) => {
  if (r.IsKeyDown(r.KEY_RIGHT)) {
    paddle.x += paddle.speed * dt;
  }

  if (r.IsKeyDown(r.KEY_LEFT)) {
    paddle.x -= paddle.speed * dt;
  }

  // Keep paddle inside the screen
  if (paddle.x + paddle.width > screen.width) {
    paddle.x = screen.width - paddle.width;
  }

  if (paddle.x < 0) {
    paddle.x = 0;
  }
};
module.exports = { movePaddle };

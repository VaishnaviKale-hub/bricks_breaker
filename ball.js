const {
  handleCollisionWithPaddle,
  handleWallCollision,
  isCollidingWithPaddle,
  handleBrickCollision,
} = require("./collision");
const r = require("raylib");

const moveBall = (ball, paddle, bricks, screen, game, dt) => {
  if (!ball.isMoving) {
    return;
  }

  ball.x += ball.velocity.x * dt;
  ball.y += ball.velocity.y * dt;

  handleWallCollision(ball, screen);

  if (isCollidingWithPaddle(paddle, ball)) {
    handleCollisionWithPaddle(paddle, ball);
  }

  handleBrickCollision(ball, bricks, game);

  if (ball.count === 0) {
    return r.DrawText("Game Over", 400, 400, 22, r.BLACK);
  }

  if (ball.y - ball.radius > paddle.height + paddle.y) {
    ((paddle.x = 350),
      (paddle.y = 750),
      (paddle.width = 100),
      (paddle.height = 15),
      (paddle.speed = 500),
      (ball.x = 400),
      (ball.y = 735),
      (ball.radius = 15),
      (ball.velocity = {
        x: 200,
        y: -200,
      }),
      (ball.isMoving = false),
      (ball.count -= 1));
  }
};

module.exports = { moveBall };

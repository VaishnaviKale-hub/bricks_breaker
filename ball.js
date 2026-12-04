const {
  handleCollisionWithPaddle,
  handleWallCollision,
  isCollidingWithPaddle,
} = require("./collision");

const moveBall = (ball, paddle, screen, dt) => {
  if (!ball.isMoving) {
    return;
  }

  ball.x += ball.velocity.x * dt;
  ball.y += ball.velocity.y * dt;

  handleWallCollision(ball, screen);

  if (isCollidingWithPaddle(paddle, ball)) {
    handleCollisionWithPaddle(paddle, ball);
  }

  if (ball.y > paddle.height + paddle.y) {
    ball.isMoving = false;
    console.log("GAME OVER");
  }
};

module.exports = { moveBall };

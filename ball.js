const {
  handleCollisionWithPaddle,
  handleWallCollision,
  isCollidingWithPaddle,
} = require("./collision");
const { isBallCollideWithBrick } = require("./rough");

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

  isBallCollideWithBrick(ball, bricks, game);

  if (ball.y > paddle.height + paddle.y) {
    ball.isMoving = false;
    console.log("GAME OVER");
  }
};

module.exports = { moveBall };

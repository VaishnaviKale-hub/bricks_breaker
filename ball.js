const {
  handleCollisionWithPaddle,
  handleWallCollision,
  isCollidingWithPaddle,
  handleBrickCollision,
} = require("./collision");
const r = require("raylib");

const paddleReset = (paddle) => {
  paddle.x = 350;
  paddle.y = 750;
  paddle.width = 100;
  paddle.height = 15;
  paddle.speed = 500;
};

const ballReset = (ball) => {
  ball.x = 400;
  ball.y = 735;
  ball.radius = 15;
  ball.velocity = {
    x: 200,
    y: -200,
  };
  ball.isMoving = false;
};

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

  if (ball.y - ball.radius > paddle.height + paddle.y) {
    paddleReset(paddle);
    ballReset(ball);
    game.lives -= 1;
  }
};

module.exports = { moveBall, ballReset, paddleReset };

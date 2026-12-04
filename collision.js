const r = require("raylib");

const isCollidingWithPaddle = (paddle, ball) => {
  const ballRect = {
    x: ball.x - ball.radius,
    y: ball.y - ball.radius,
    width: ball.radius * 2,
    height: ball.radius * 2,
  };

  const paddleRect = {
    x: paddle.x,
    y: paddle.y,
    width: paddle.width,
    height: paddle.height,
  };

  return r.CheckCollisionRecs(ballRect, paddleRect);
};

const handleCollisionWithPaddle = (paddle, ball) => {
  ball.velocity.y *= -1;
};

const handleWallCollision = (ball, screen) => {
  if (ball.x + ball.radius >= screen.width) {
    ball.x = screen.width - ball.radius;
    ball.velocity.x *= -1;
  }

  if (ball.x - ball.radius <= 0) {
    ball.x = ball.radius;
    ball.velocity.x *= -1;
  }

  if (ball.y - ball.radius <= 0) {
    ball.y = ball.radius;
    ball.velocity.y *= -1;
  }
};

module.exports = {
  isCollidingWithPaddle,
  handleCollisionWithPaddle,
  handleWallCollision,
};

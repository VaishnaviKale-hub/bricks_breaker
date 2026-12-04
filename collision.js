const r = require("raylib");
r.InitAudioDevice();
const sound = r.LoadSound("./sounds/pop.wav");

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

const checkMouseCollision = (rect, mousePosition) => {
  return (
    mousePosition.x >= rect.x &&
    mousePosition.x <= rect.x + rect.width &&
    mousePosition.y >= rect.y &&
    mousePosition.y <= rect.y + rect.height
  );
};
const handleCollisionWithPaddle = (paddle, ball) => {
  r.PlaySound(sound);
  ball.velocity.y *= -1;
};

const handleWallCollision = (ball, screen) => {
  if (ball.x + ball.radius >= screen.width) {
    r.PlaySound(sound);
    ball.x = screen.width - ball.radius;
    ball.velocity.x *= -1;
  }

  if (ball.x - ball.radius <= 0) {
    r.PlaySound(sound);
    ball.x = ball.radius;
    ball.velocity.x *= -1;
  }

  if (ball.y - ball.radius <= 0) {
    r.PlaySound(sound);
    ball.y = ball.radius;
    ball.velocity.y *= -1;
  }
};

const brickCollision = (ball, brick) => {
  const ballRect = {
    x: ball.x - ball.radius,
    y: ball.y - ball.radius,
    width: ball.radius * 2,
    height: ball.radius * 2,
  };

  return r.CheckCollisionRecs(ballRect, brick.rec);
};

const changeVelocityofBall = (ball, brick) => {
  const brickCenter = brick.x + brick.width / 2;
  if (ball.x < brickCenter || ball.x > brickCenter) ball.velocity.x *= -1;
  ball.velocity.y *= -1;
};

const handleBrickCollision = (ball, bricks, game) => {
  for (const index in bricks) {
    if (brickCollision(ball, bricks[index])) {
      r.PlaySound(sound);
      changeVelocityofBall(ball, bricks[index]);
      game.score += 1;
      bricks.splice(index, 1);
      return;
    }
  }
};

module.exports = {
  checkMouseCollision,
  isCollidingWithPaddle,
  handleCollisionWithPaddle,
  handleWallCollision,
  handleBrickCollision,
};

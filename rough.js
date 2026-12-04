const r = require("raylib");

function brickCollision(ball, brick) {
  const ballRect = {
    x: ball.x - ball.radius,
    y: ball.y - ball.radius,
    width: ball.radius * 2,
    height: ball.radius * 2,
  };

  return r.CheckCollisionRecs(ballRect, brick.rec);
}

function changeVelocityofBall(ball, brick) {
  const brickCenter = brick.x + brick.width / 2;
  if (ball.x < brickCenter || ball.x > brickCenter) ball.velocity.x *= -1;
  // else if (ball.x === brickCenter)
  ball.velocity.y *= -1;
}

function isBallCollideWithBrick(ball, bricks, game) {
  console.log("ball in isBallColl", ball);
  for (const brick of bricks) {
    if (brickCollision(ball, brick)) {
      changeVelocityofBall(ball, brick);
      game.score += 1;
      brick.active = false;
      return;
    }
  }
}
module.exports = { isBallCollideWithBrick };

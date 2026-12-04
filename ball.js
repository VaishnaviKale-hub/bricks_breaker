const moveBall = (ball, dt) => {
  if (!ball.isMoving) {
    return;
  }

  ball.x += ball.velocity.x * dt;
  ball.y += ball.velocity.y * dt;
};

module.exports = { moveBall };

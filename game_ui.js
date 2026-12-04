const r = require("raylib");
const { drawBricks } = require("./bricks");

const drawLives = (lives) => {
  let x = 40;
  for (let index = 0; index < lives; index++) {
    r.DrawCircle(x, 120, 10, r.WHITE);
    x += 40;
  }
};

const draw_ui = (world) => {
  const {
    screen,
    paddle,
    ball: { x, y, radius },
    bricks,
    game,
    restartButton,
  } = world;

  drawBricks(bricks);

  r.DrawText("BRICKS BREAKER", 180, 50, 50, r.WHITE);
  r.DrawText(`Score:${world.game.score}`, 650, 100, 30, r.GREEN);
  r.DrawRectangleRec(paddle, r.BROWN);
  r.DrawCircle(x, y, radius, r.WHITE);
  drawLives(world.game.lives);

  if (game.isGameOver) {
    r.DrawRectangleRec(restartButton, r.WHITE);
    r.DrawText("RESTART", 300, 560, 40, r.BLACK);
  }
};

module.exports = { draw_ui };

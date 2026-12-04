const r = require("raylib");
const { createBricks, drawBricks } = require("./bricks");
const { movePaddle } = require("./paddle");
const { moveBall } = require("./ball");

const setup = () => {
  const screen = {
    width: 800,
    height: 800,
    fps: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Word Scramble Game");
  r.SetTargetFPS(screen.fps);

  const paddle = {
    x: 350,
    y: 750,
    width: 100,
    height: 15,
    speed: 400,
  };

  const ball = {
    x: 400,
    y: 735,
    radius: 15,
    velocity: {
      x: 250,
      y: -250,
    },
    isMoving: false,
  };

  const colorPallet = [r.RED, r.ORANGE, r.GREEN, r.BLUE];

  const brickConfig = {
    row: 5,
    column: 10,
    width: 65,
    height: 40,
    startX: 28,
    startY: 150,
    gap: 10,
  };
  const bricks = createBricks(brickConfig, colorPallet);

  return {
    screen,
    paddle,
    ball,
    brickConfig,
    colorPallet,
    bricks,
  };
};

const update = (world) => {
  const { screen, paddle, ball, bricks } = world;
  const dt = r.GetFrameTime();

  if (r.IsKeyPressed(r.KEY_UP)) {
    ball.isMoving = true;
  }

  movePaddle(paddle, screen, dt);
  moveBall(ball, paddle, screen, dt);
};

const draw = (world) => {
  const {
    paddle,
    ball: { x, y, radius },
    bricks,
  } = world;

  r.BeginDrawing();

  r.ClearBackground(r.BLACK);

  r.DrawRectangleRec(paddle, r.BROWN);
  drawBricks(bricks);
  r.DrawCircle(x, y, radius, r.WHITE);

  r.EndDrawing();
};
const running = () => {
  return !r.WindowShouldClose();
};
const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};

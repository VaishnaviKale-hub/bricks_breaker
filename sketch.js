const r = require("raylib");
const { createBricks } = require("./bricks");
const { movePaddle } = require("./paddle");
const { moveBall, ballReset, paddleReset } = require("./ball");
const { draw_ui } = require("./game_ui");
const { checkMouseCollision } = require("./collision");
r.InitAudioDevice();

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
    speed: 500,
  };

  const ball = {
    x: 400,
    y: 735,
    radius: 15,
    velocity: {
      x: 200,
      y: -200,
    },
    isMoving: false,
  };
  const restartButton = {
    x: 290,
    y: 550,
    width: 220,
    height: 60,
  };

  const colorPallet = [r.BROWN, r.GRAY, r.DARKGRAY, r.DARKBROWN, r.LIGHTGRAY];

  const brickConfig = {
    row: 5,
    column: 10,
    width: 65,
    height: 40,
    startX: 28,
    startY: 150,
    gap: 10,
  };
  let bricks = createBricks(brickConfig, colorPallet);

  const game = {
    score: 0,
    lives: 3,
    bgm: r.LoadMusicStream("./sounds/bg.wav"),
    isGameOver: false,
  };
  r.PlayMusicStream(game.bgm);
  return {
    screen,
    paddle,
    ball,
    brickConfig,
    colorPallet,
    bricks,
    game,
    restartButton,
  };
};

const isRestartClicked = (restartButton) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    // console.log(restartButton);
    const mousePosition = r.GetMousePosition();
    return checkMouseCollision(restartButton, mousePosition);
  }
  return false;
};

const update = (world) => {
  const { screen, paddle, ball, bricks, game, restartButton } = world;
  const dt = r.GetFrameTime();

  if (r.IsKeyPressed(r.KEY_UP)) {
    ball.isMoving = true;
  }

  if (game.lives === 0) {
    game.isGameOver = true;
    ball.isMoving = false;
    r.DrawText("GAME OVER", 170, 400, 80, r.RED);
  }

  if (bricks.length === 0) {
    game.isGameOver = true;
    ball.isMoving = false;
    r.DrawText("You Won", 200, 400, 80, r.GOLD);
  }

  if (isRestartClicked(restartButton) && !ball.isMoving) {
    game.lives = 3;
    game.score = 0;
    game.isGameOver = false;
    ballReset(ball);
    paddleReset(paddle);
    world.bricks = createBricks(world.brickConfig, world.colorPallet);
  }

  r.UpdateMusicStream(world.game.bgm);
  movePaddle(paddle, screen, dt);
  moveBall(ball, paddle, bricks, screen, game, dt);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);
  draw_ui(world);
  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = (world) => {
  r.UnloadMusicStream(world.game.bgm);
  r.CloseAudioDevice();
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};

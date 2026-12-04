const sketch = require("./sketch");
const r = require("raylib");

const loop = (world) => {
  while (sketch.running()) {
    sketch.update(world);
    sketch.draw(world);
  }
};
const main = () => {
  const world = sketch.setup();
  loop(world);
  sketch.teardown(world);
};

main();

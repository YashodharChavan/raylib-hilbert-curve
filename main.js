const sketch = require("./sketch");

const loop = (world) => {
    while (sketch.isRunning()) {
        sketch.update(world);
        sketch.draw(world);
    }
};

const main = () => {
    const world = sketch.setup();
    loop(world);
    sketch.tearDown();
};

main();

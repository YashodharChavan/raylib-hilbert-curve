const r = require("raylib");
const g = require("./geometry");

const calculateOrigin = function (screen, offset) {
    return {
        x: (screen.width - offset) / 2,
        y: (screen.height + offset) / 2,
    };
};

const calculateCurveSide = function (config) {
    const { order, length } = config;

    return length / 2 ** (order - 1);
};

function setup() {
    const world = {
        screen: {
            width: 900,
            height: 900,
        },
        config: {
            order: 5,
            length: 400,
        },
        origin: {},
        zoom: {
            minScale: 0.1,
            scale: 1,
            maxScale: 100,
        },
    };

    world.config.turnAngles = generateTurnArray(world.config);
    world.config.length = calculateCurveSide(world.config);

    const totalSegments = 2 ** world.config.order - 1;
    const offset = totalSegments * world.config.length;

    world.origin = calculateOrigin(world.screen, offset);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "HILBERT CURVES");
    r.SetTargetFPS(60);

    return world;
}

function isRunning() {
    return !r.WindowShouldClose();
}

const rotateAnglesRight = function (angles) {
    const rotatedAngles = [];

    for (const angle of angles) {
        rotatedAngles.push(g.normalizeAngle(angle - 90));
    }
    return rotatedAngles;
};

const rotateAnglesLeft = function (angles) {
    const rotatedAngles = [];

    for (const angle of angles) {
        rotatedAngles.push(g.normalizeAngle(angle + 90));
    }
    return rotatedAngles;
};

const generateTurnArray = function (config) {
    const { order } = config;
    let turnAngles = [270, 0, 90];

    for (let i = 1; i < order; i++) {
        const firstPart = rotateAnglesRight(turnAngles.toReversed());
        const secondPart = rotateAnglesLeft(turnAngles.toReversed());

        turnAngles = [
            ...firstPart,
            270,
            ...turnAngles,
            0,
            ...turnAngles,
            90,
            ...secondPart,
        ];
    }

    return turnAngles;
};

function detectZoom(world) {
    const { zoom } = world;
    const wheel = r.GetMouseWheelMove();
    if (wheel === 0) return;

    const mouse = {
        x: r.GetMouseX(),
        y: r.GetMouseY(),
    };

    const oldScale = zoom.scale;
    const zoomFactor = Math.pow(1.1, wheel);

    const newScale = Math.max(
        zoom.minScale,
        Math.min(zoom.maxScale, oldScale * zoomFactor),
    );

    const scaleRatio = newScale / oldScale;

    world.origin = {
        x: mouse.x - (mouse.x - world.origin.x) * scaleRatio,
        y: mouse.y - (mouse.y - world.origin.y) * scaleRatio,
    };

    zoom.scale = newScale;
}

function drawHilbertCurve({ config, zoom, origin }) {
    const { turnAngles, length } = config;
    const { scale } = zoom;
    const segmentLength = length * scale;

    let start = origin;
    for (let angle of turnAngles) {
        const end = {
            x: start.x + segmentLength * Math.cos(g.toRadians(angle)),
            y: start.y + segmentLength * Math.sin(g.toRadians(angle)),
        };

        r.DrawLineEx(start, end, 3, r.WHITE);
        start = end;
    }
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawHilbertCurve(world);
    detectZoom(world);

    r.EndDrawing();
}

function update(world) {}

function tearDown() {
    r.CloseWindow();
}

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};

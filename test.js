const initialAngles = [270, 0, 90];
const order = 2;

const normalizeAngle = function (angle) {
    return (angle + 360) % 360;
};

const rotateAnglesRight = function (angles) {
    const rotatedAngles = [];

    for (const angle of angles) {
        rotatedAngles.push(normalizeAngle(angle - 90));
    }
    return rotatedAngles;
};

const rotateAnglesLeft = function (angles) {
    const rotatedAngles = [];

    for (const angle of angles) {
        rotatedAngles.push(normalizeAngle(angle + 90));
    }
    return rotatedAngles;
};

const gen = function (initialAngles, order) {
    let turnAngles = initialAngles;
    console.log(turnAngles);
    for (let i = 1; i < order; i++) {
        const firstPart = rotateAnglesRight(turnAngles.toReversed());
        const secondPart = rotateAnglesLeft (turnAngles.toReversed());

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

console.log(gen(initialAngles, order));

const square = (x) => {
    return x * x;
};

const cartesianDistance = (x1, y1, x2, y2) => {
    return (square(x2 - x1) + square(y2 - y1)) ** 0.5;
};

const getCenterOffset = (parentDimension, childDimension) => {
    return (parentDimension - childDimension) / 2;
};

const toRadians = (degrees) => {
    return (degrees * Math.PI) / 180;
};

const toDegrees = (radians) => {
    return (radians * 180) / Math.PI;
};

const getXOnCircle = (originX, radius, theta) => {
    return originX + radius * Math.cos(toRadians(theta));
};

const getYOnCircle = (originY, radius, theta) => {
    return originY + radius * Math.sin(toRadians(theta));
};

const normalizeAngle = (angle) => {
    return (angle + 360) % 360;
};

module.exports = {
    cartesianDistance,
    getCenterOffset,
    getXOnCircle,
    getYOnCircle,
    toRadians,
    toDegrees,
    normalizeAngle,
};

const ctx = bonsaiCanvas.getContext("2d");
// canvas dim
const canvasSize = 600;
const centerX = canvasSize / 2;
const centerY = canvasSize / 2;
//css variables
const styles = getComputedStyle(document.documentElement);
const primaryColor = styles.getPropertyValue("--color-primary").trim();
const accentColor = styles.getPropertyValue("--color-accent").trim();
//trunk geomatry
const trunk = {
    start: { x: 300, y: 520 },
    control1: { x: 100, y: 400 },
    control2: { x: 500, y: 250 },
    end: { x: 300, y: 100 }
};
const trunkBaseWidth = 20;
const trunkTipWidth = 2;
const trunkSegments = 100;

//resize based on pix
function resizeCanvas() {
    const pixelRatio = window.devicePixelRatio || 1;

    const displaySize = bonsaiCanvas.getBoundingClientRect().width;

    const resolution = Math.round(displaySize * pixelRatio);

    bonsaiCanvas.width = resolution;
    bonsaiCanvas.height = resolution;

    const scale = resolution / canvasSize;

    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    drawBonsai();
}
//draw a line
function drawLine(x1, y1, x2, y2, color, width) {
    ctx.beginPath();

    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);

    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.stroke();
}
//draw circle
function drawCircle(x, y, radius, color, width) {
    ctx.beginPath();

    ctx.arc(x, y, radius, 0, Math.PI * 2);


    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.stroke();
}
//draw node
function drawNode(x, y, radius, color) {
    ctx.beginPath();

    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fillStyle = color;
    ctx.fill();
}
//canvas clear
function clearCanvas() {
    ctx.clearRect(0, 0, canvasSize, canvasSize);
}
//bezier curve
function drawCurve(x1, y1, cx, cy, x2, y2, color, width) {
    ctx.beginPath();

    ctx.moveTo(x1, y1);

    ctx.quadraticCurveTo(cx, cy, x2, y2);

    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.stroke();
}

function drawCubicCurve(x1, y1, cx1, cy1, cx2, cy2, x2, y2, color, width) {
    ctx.beginPath();

    ctx.moveTo(x1, y1);

    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x2, y2);

    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.stroke();
}
//calculate a position along a cubic bezier curve
function cubicBezier(t, p0, p1, p2, p3) {
    const u = 1 - t;
    return (
        u ** 3 * p0 +
        3 * u ** 2 * t * p1 +
        3 * u * t ** 2 * p2 +
        t ** 3 * p3
    )
}
//trunk coordinates receiver
function getTrunkPoint(t) {
    const x = cubicBezier(
        t,
        trunk.start.x,
        trunk.control1.x,
        trunk.control2.x,
        trunk.end.x
    );

    const y = cubicBezier(
        t,
        trunk.start.y,
        trunk.control1.y,
        trunk.control2.y,
        trunk.end.y
    );

    return { x, y };
}

// calculate trunk thickness
function getTrunkWidth(t) {
    return trunkBaseWidth +
        (trunkTipWidth - trunkBaseWidth) * t;
}

// draw tapered trunk
function drawTrunk() {
    ctx.save();

    ctx.lineCap = "round";

    for (let i = 0; i < trunkSegments; i++) {
        const t1 = i / trunkSegments;
        const t2 = (i + 1) / trunkSegments;

        const start = getTrunkPoint(t1);
        const end = getTrunkPoint(t2);

        const width = getTrunkWidth(t1);

        drawLine(
            start.x, start.y,
            end.x, end.y,
            primaryColor, width
        );
    }

    ctx.restore();
}
// draw bonsai
function drawBonsai() {
    clearCanvas();

    //trunk
    drawTrunk();
    //calculate branch attachment points
    const branch1 = getTrunkPoint(0.22);
    const branch2 = getTrunkPoint(0.40);
    const branch3 = getTrunkPoint(0.62);
    const branch4 = getTrunkPoint(0.80);

    //lower-left branch
    drawCurve(
        branch1.x, branch1.y,
        160, 440,
        100, 350,
        primaryColor, 2
    );

    //lower-right branch
    drawCurve(
        branch2.x, branch2.y,
        400, 380,
        480, 300,
        primaryColor, 2
    );

    //upper-left branch
    drawCurve(
        branch3.x, branch3.y,
        220, 280,
        140, 190,
        primaryColor, 2
    );

    //upper-right branch
    drawCurve(
        branch4.x, branch4.y,
        440, 190,
        490, 120,
        primaryColor, 2
    );

    //nodes
    drawNode(branch1.x, branch1.y, 5, accentColor);
    drawNode(branch2.x, branch2.y, 5, accentColor);
    drawNode(branch3.x, branch3.y, 5, accentColor);
    drawNode(branch4.x, branch4.y, 5, accentColor);
}

// listeners
window.addEventListener("resize", resizeCanvas);

// initial render
resizeCanvas();
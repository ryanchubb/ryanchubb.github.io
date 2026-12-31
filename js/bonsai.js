const ctx = bonsaiCanvas.getContext("2d");
// canvas dim
const canvasSize = 600;
const centerX = canvasSize / 2;
const centerY = canvasSize / 2;
//css variables
const styles = getComputedStyle(document.documentElement);
const primaryColor = styles.getPropertyValue("--color-primary").trim();
const accentColor = styles.getPropertyValue("--color-accent").trim();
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

function drawCubicCurve(x1, y1, cx1, cy1, cx2, cy2, x2, y2, color, width){
    ctx.beginPath();

    ctx.moveTo(x1,y1);

    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x2,y2);

    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.stroke();
}
// draw bonsai
function drawBonsai() {
    clearCanvas();

    // trunk
    drawCubicCurve(300, 520, 100, 400, 500, 250, 300, 100, primaryColor, 3)

    // lower-left branch
    drawCurve(
        centerX, 400,
        200, 410,
        150, 320,
        primaryColor, 2
    );

    // upper-left branch
    drawCurve(
        centerX, 250,
        220, 260,
        180, 180,
        primaryColor, 2
    );

    // lower-right branch
    drawCurve(
        centerX, 350,
        390, 360,
        450, 280,
        primaryColor, 2
    );

    // upper-right branch
    drawCurve(
        centerX, 200,
        370, 210,
        420, 130,
        primaryColor, 2
    );

    // connection nodes
    drawNode(centerX, 400, 5, accentColor);
    drawNode(centerX, 350, 5, accentColor);
    drawNode(centerX, 250, 5, accentColor);
    drawNode(centerX, 200, 5, accentColor);
}

// listners
window.addEventListener("resize", resizeCanvas);

// initial render
resizeCanvas();
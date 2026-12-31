const ctx = bonsaiCanvas.getContext("2d");
// canvas dim
bonsaiCanvas.width = 600;
bonsaiCanvas.height = 600;

const centerX = bonsaiCanvas.width / 2;
const centerY = bonsaiCanvas.height / 2;
//css variables
const styles = getComputedStyle(document.documentElement);
const primaryColor = styles.getPropertyValue("--color-primary").trim();
const accentColor = styles.getPropertyValue("--color-accent").trim();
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
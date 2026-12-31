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
const trunkBaseWidth = 32;
const trunkTipWidth = 3;
const trunkSegments = 100;
const trunkWireSegments = 24;
//foliage settings
const foliagePointCount = 24;
const foliageVariation = 0.12;
const foliageFrequency = 3;
//foliage config
const foliageClusters = [
    {
        x: 100,
        y: 350,
        radiusX: 82,
        radiusY: 32
    },
    {
        x: 480,
        y: 300,
        radiusX: 96,
        radiusY: 38
    },
    {
        x: 140,
        y: 190,
        radiusX: 100,
        radiusY: 45
    },
    {
        x: 490,
        y: 120,
        radiusX: 74,
        radiusY: 30
    },
    {
        x: 287,
        y: 82,
        radiusX: 112,
        radiusY: 48
    }
];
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
//calculate direction of trunk
function getTrunkDirection(t) {
    const step = 0.001;

    const before = getTrunkPoint(Math.max(0, t - step));
    const after = getTrunkPoint(Math.min(1, t + step));

    const dx = after.x - before.x;
    const dy = after.y - before.y;

    const length = Math.hypot(dx, dy);

    return {
        x: dx / length,
        y: dy / length
    };
}
// calculate perp direction
function getTrunkNormal(t) {
    const direction = getTrunkDirection(t);

    return {
        x: -direction.y,
        y: direction.x
    };
}
//calculate trunk edge positions
function getTrunkEdges(t) {
    const point = getTrunkPoint(t);
    const normal = getTrunkNormal(t);
    const halfWidth = getTrunkWidth(t) / 2;

    return {
        left: {
            x: point.x - normal.x * halfWidth,
            y: point.y - normal.y * halfWidth
        },
        right: {
            x: point.x + normal.x * halfWidth,
            y: point.y + normal.y * halfWidth
        }
    };
}
//draw trunk outline
function drawTrunkOutline() {
    ctx.save();

    ctx.lineCap = "round";

    for (let i = 0; i < trunkSegments; i++) {
        const t1 = i / trunkSegments;
        const t2 = (i + 1) / trunkSegments;

        const start = getTrunkEdges(t1);
        const end = getTrunkEdges(t2);
        //left edge
        drawLine(
            start.left.x, start.left.y,
            end.left.x, end.left.y,
            primaryColor, 1.5
        );
        //right edge
        drawLine(
            start.right.x, start.right.y,
            end.right.x, end.right.y,
            primaryColor, 1.5
        );
    }
    const base = getTrunkEdges(0);

    drawLine(
        base.left.x, base.left.y,
        base.right.x, base.right.y,
        primaryColor, 1.5
    );
    //close trunk tip
    const tip = getTrunkEdges(1);

    drawLine(
        tip.left.x, tip.left.y,
        tip.right.x, tip.right.y,
        primaryColor, 1.5
    );
    ctx.restore();
}
//wireframe
function drawTrunkWireFrame() {
    ctx.save();

    ctx.lineCap = "round";
    ctx.globalAlpha = 0.65;

    for (let i = 0; i < trunkWireSegments; i++) {
        const t1 = i / trunkWireSegments;
        const t2 = (i + 1) / trunkWireSegments;

        const start = getTrunkEdges(t1);
        const end = getTrunkEdges(t2);

        //alternating
        if (i % 2 == 0) {
            drawLine(
                start.left.x, start.left.y,
                end.right.x, end.right.y,
                primaryColor, 1
            );
        } else {
            drawLine(
                start.right.x, start.right.y,
                end.left.x, end.left.y,
                primaryColor, 1
            );
        }
    }
    ctx.restore();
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
//calculate organic variation
function getFoliageVariation(angle) {
    const wave1 = Math.sin(angle * foliageFrequency);
    const wave2 = Math.sin(angle * 5 + 1.2);
    const wave3 = Math.cos(angle * 7 + 0.5);

    return 1 + (
        wave1 * 0.6 +
        wave2 * 0.3 +
        wave3 * 0.1
    ) * foliageVariation;
}
//generate points around an ellipse
function generateEllipsePoints(x, y, radiusX, radiusY, count) {
    const points = [];

    for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;

        const variation = getFoliageVariation(angle);

        const pointX = x + Math.cos(angle) * radiusX * variation;
        const pointY = y + Math.sin(angle) * radiusY * variation;

        points.push({
            x: pointX,
            y: pointY
        });
    }
    return points;
}
//display foliage points
function drawFoliagePoints(points) {
    for (const point of points) {
        drawNode(
            point.x,
            point.y,
            2,
            primaryColor
        );
    }
}
//foliage outline
function drawFoliageOutline(points) {
    ctx.save()

    ctx.lineCap = "round";
    ctx.globalAlpha = 0.8;

    for (let i = 0; i < points.length; i++) {
        const current = points[i];
        const next = points[(i + 1) % points.length];

        drawLine(
            current.x, current.y,
            next.x, next.y,
            primaryColor, 1
        );
    }
    ctx.restore();
}
//internal foliage geo
function drawFoliageWireFrame(points) {
    ctx.save();

    ctx.lineCap = "round";
    ctx.globalAlpha = 0.45;

    for (let i = 0; i < points.length; i += 2) {
        const current = points[i];
        const next = points[(i + 2) % points.length];

        drawLine(
            current.x, current.y,
            next.x, next.y,
            primaryColor, 0.8
        );
    }

    ctx.restore();
}
// connect two foliage layers
function connectFoliageLayers(outer, inner) {
    ctx.save();

    ctx.lineCap = "round";
    ctx.globalAlpha = 0.4;

    for (let i = 0; i < outer.length; i++) {
        const current = outer[i];
        const target = inner[i];
        const next = inner[(i + 1) % inner.length];

        // straight connection
        drawLine(
            current.x, current.y,
            target.x, target.y,
            primaryColor, 0.7
        );

        // diagonal connection
        drawLine(
            current.x, current.y,
            next.x, next.y,
            primaryColor, 0.7
        );
    }

    ctx.restore();
}
// draw complete foliage cluster
function drawFoliageCluster(x, y, radiusX, radiusY) {

    // outer layer
    const outer = generateEllipsePoints(
        x,
        y,
        radiusX,
        radiusY,
        foliagePointCount
    );

    // middle layer
    const middle = generateEllipsePoints(
        x - radiusX * 0.04,
        y - radiusY * 0.08,
        radiusX * 0.68,
        radiusY * 0.65,
        foliagePointCount
    );

    // inner layer
    const inner = generateEllipsePoints(
        x + radiusX * 0.06,
        y - radiusY * 0.16,
        radiusX * 0.18,
        radiusY * 0.14,
        foliagePointCount
    );

    // draw outlines
    drawFoliageOutline(outer);
    drawFoliageOutline(middle);
    drawFoliageOutline(inner);

    // draw internal geometry
   drawFoliageWireFrame(outer);

    // connect layers
    connectFoliageLayers(outer, middle);
    connectFoliageLayers(middle, inner);
}
//draw all clusters
function drawFoliage() {
    for(const cluster of foliageClusters) {
        drawFoliageCluster(
            cluster.x,
            cluster.y,
            cluster.radiusX,
            cluster.radiusY,

        );
    }
}

// draw bonsai
function drawBonsai() {
    clearCanvas();

    //trunk
    drawTrunkOutline();
    drawTrunkWireFrame();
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
    // foliage
    drawFoliage();
}
// listeners
window.addEventListener("resize", resizeCanvas);

// initial render
resizeCanvas();
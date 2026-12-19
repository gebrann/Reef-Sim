const MAX_DEPTH = 6;
const SPREAD = 0.4;
const corals = [];

function initCorals() {
for (let i = 0; i < 7; i++) {
    corals.push({
        xFrac: (i + 0.5) / 7,
        len: 45 + Math.random() * 35,
        phase: Math.random() * Math.PI * 2,
        color: `hsl(${i * 50}, 80%, 60%)`
    });
}
}


function branch(x, y, len, angle, depth, phase) {
    if (depth === 0) return;
    const sway = Math.sin(time * 1.5 + phase) * 0.05 * (MAX_DEPTH - depth);
    const a = angle + sway;
    const x1 = x + len * Math.cos(a);
    const y1 = y + len * Math.sin(a);
    ctx.lineWidth = depth * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    branch(x1, y1, len * 0.7, a - SPREAD, depth - 1, phase);
    branch(x1, y1, len * 0.7, a + SPREAD, depth - 1, phase);
}

function drawCorals() {
    ctx.lineCap = 'round';
    for (const c of corals) {
        ctx.strokeStyle = c.color;
        branch(c.xFrac * W, H, c.len, -Math.PI / 2, MAX_DEPTH, c.phase);
    }
}

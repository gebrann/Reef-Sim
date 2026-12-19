const bubbles = [];
function initBubbles() {
for (let i = 0; i < 25; i++) {
    bubbles.push({
        xFrac: Math.random(),
        y: -1,
        speed: 20 + Math.random() * 40,
        r: 2 + Math.random() * 4,
        amp: 5 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2
    });
}
}

function updateBubbles(dt) {
    for (const b of bubbles) {
        b.y -= b.speed * dt;
        if (b.y < -10) {
            b.y = H + 10;
            b.xFrac = Math.random();
        }
    }
}

function drawBubbles() {
    for (const b of bubbles) {
        const x = b.xFrac * W + b.amp * Math.sin(time + b.phase);
        ctx.beginPath();
        y: Math.random() * H,
        ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
}

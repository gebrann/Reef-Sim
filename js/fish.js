const fishes = [];
function initFish() {
    for (let i = 0; i < 5; i++) {
        fishes.push({
            amp: 15 + Math.random() * 20,
            x: Math.random() * 60,
            baseY: 0.3 + Math.random() * 0.5,
            vx: 40 + Math.random() * 20,
            freq: 1 + Math.random(),
            phase: Math.random() * Math.PI * 2,
            y: 0, angle: 0
        });
    }
}

function updateFish(dt) {
    for (const f of fishes) {
        f.x += f.vx * dt;
        const wave = f.freq * f.x / 100 + f.phase;
        f.y = f.baseY * H + f.amp * Math.sin(wave);
        const vy = f.amp * f.freq * f.vx / 100 * Math.cos(wave);
        f.angle = Math.atan2(vy, f.vx);
        if (f.x > W + 40) f.x = -40;
    }
}

function drawFish() {
    for (const f of fishes) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.fillStyle = 'orange';
        ctx.beginPath();
        ctx.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(-20, -7);
        ctx.lineTo(-20, 7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
}
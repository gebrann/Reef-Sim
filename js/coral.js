const canvas = document.getElementById('reef');
const ctx = canvas.getContext('2d');
const MAX_DEPTH = 6;
const SPREAD = 0.4;
const corals = [];
for (let i = 0; i < 7; i++) {
    corals.push({
        xFrac: (i + 0.5) / 7,
        len: 45 + Math.random() * 35,
        phase: Math.random() * Math.PI * 2,
        color: `hsl(${i * 50}, 80%, 60%)`
    });
}
const fishes = [];
for (let i = 0; i < 5; i++) {
    fishes.push({
        x: Math.random() * 60,
        baseY: 0.3 + Math.random() * 0.5,
        vx: 40 + Math.random() * 60,
        amp: 15 + Math.random() * 20,
        freq: 1 + Math.random(),
        phase: Math.random() * Math.PI * 2,
        y: 0, angle: 0
    });
}
let W, H;

const bubbles = [];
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

function resize() {
    const dpr = window.devicePixelRatio || 1;
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

let lastTime = null;
let time = 0;

function loop(now) {
    if (lastTime === null) lastTime = now;
    let dt = (now - lastTime) / 1000;
    lastTime = now;
    dt = Math.min(dt, 0.05);
    time += dt;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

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

function update(dt) {
    for (const f of fishes) {
        f.x += f.vx * dt;
        f.y = f.baseY * H + f.amp * Math.sin(f.freq * f.x / 100 + f.phase);
        const vy = f.amp * f.freq * Math.cos(f.freq * f.x / 100 + f.phase);
        f.angle = Math.atan2(vy, f.vx);
        if (f.x > W + 40) f.x = -40;
    }
}

function draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0a5a8a');
    g.addColorStop(1, '#04243a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (const c of corals) {
        ctx.strokeStyle = c.color;
        branch(c.xFrac * W, H, c.len, -Math.PI / 2, MAX_DEPTH, c.phase);
    }
    for (const f of fishes) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.fillStyle = 'orange';
        ctx.beginPath();
        ctx.ellipse( 0, 0, 14, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(-20, -7);
        ctx.lineTo(-20, 7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
    for (const b of bubbles) {
        const x = b.xFrac * W + b.amp * Math.sin(time + b.phase);
        ctx.beginPath();
        if (b.y < 0) {
            b.y = Math.random() * H;
        }
        ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
}

const canvas = document.getElementById('reef');
const ctx = canvas.getContext('2d');
let W, H;
let lastTime = null;
let time = 0;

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

initCorals();
initFish();
initBubbles();

function update(dt) {
    updateFish(dt);
    updateBubbles(dt);
}

function draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0a5a8a');
    g.addColorStop(1, '#04243a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    drawCorals();
    drawBubbles();
    drawFish();
}

function loop(now) {
    if (lastTime === null) lastTime = now;
    let dt = (now - lastTime) / 1000;
    lastTime = now
    dt = Math.min(dt, 0.05);
    time += dt;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
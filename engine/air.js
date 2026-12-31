  /* 长空 / 天象 / 转场共用的绘制工具：云、风、光点、轮廓采样与点阵重组 */

  // 包一层淡入淡出：保证每个动作在 t=0 与 t=1 时纸面是空的
  const airAct = (name, duration, draw) => ({
    name, duration,
    draw(ctx, t, S) {
      const a = smooth(0.002, 0.05, t) * (1 - smooth(0.93, 0.995, t));
      if (a <= 0) return;
      ctx.save();
      ctx.globalAlpha = a;
      draw(ctx, t, S);
      S.flush(ctx);
      ctx.restore();
    },
  });

  function spot(ctx, x, y, r, a) {
    if (a <= 0 || r <= 0) return;
    ctx.fillStyle = white(a);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  function stroke(ctx, pts, w, a) {
    if (a <= 0 || pts.length < 2) return;
    ctx.strokeStyle = white(a);
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
  }
  function shape(ctx, pts, a) {
    if (a <= 0) return;
    ctx.fillStyle = white(a);
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.fill();
  }
  function glow(ctx, x, y, r, a) {
    if (a <= 0 || r <= 0) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, white(a));
    g.addColorStop(1, white(0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  // 一团云：几枚柔边圆叠在一起，底部压平
  function cloud(ctx, x, y, s, a, seed = 1) {
    if (!FX.water || a <= 0) return;
    const rnd = mulberry32(seed * 131 + 7);
    for (let i = 0; i < 9; i++) {
      const dx = (i - 4) * 6.4 * s + (rnd() - 0.5) * 5 * s;
      const r = (5 + 7 * rnd()) * s * (1 - Math.abs(i - 4) * 0.09);
      glow(ctx, x + dx, y - r * 0.45, r * 1.25, a);
    }
    for (let i = 0; i < 4; i++) stroke(ctx, [[x - (26 - i * 7) * s, y + i * 1.7], [x + (18 + rnd() * 12) * s, y + i * 1.7]], 0.8, a * 0.8);
  }

  // 漂过的风线
  function wind(ctx, t, a, o = {}) {
    if (!FX.water || a <= 0) return;
    const { n = 9, seed = 21, speed = 1.4, y0 = 8, y1 = 90 } = o;
    const rnd = mulberry32(seed);
    for (let i = 0; i < n; i++) {
      const len = 10 + rnd() * 24, y = lerp(y0, y1, rnd()), x = ((rnd() + t * speed * (0.6 + rnd())) % 1) * 260 - 40;
      const pts = [];
      for (let k = 0; k <= 8; k++) pts.push([x + (len * k) / 8, y + Math.sin(k * 0.6 + i) * 1.2]);
      stroke(ctx, pts, 0.7, a * (0.4 + 0.6 * rnd()));
    }
  }

  // 飘落的细屑（羽毛、花屑）
  function motes(ctx, t, x, y, o = {}) {
    if (!FX.bubbles) return;
    const { n = 12, seed = 31, spread = 40, drop = 34, a = 0.8 } = o;
    const rnd = mulberry32(seed);
    for (let i = 0; i < n; i++) {
      const ph = (rnd() + t * (0.8 + rnd())) % 1;
      const px = x + (rnd() - 0.5) * spread + 5 * Math.sin(ph * 8 + i), py = y + ph * drop;
      const ang = Math.sin(ph * 10 + i) * 1.1, l = 1.2 + rnd() * 2;
      stroke(ctx, [[px - Math.cos(ang) * l, py - Math.sin(ang) * l], [px + Math.cos(ang) * l, py + Math.sin(ang) * l]], 0.8, a * Math.sin(Math.PI * ph));
    }
  }

  // ── 轮廓采样：把任意绘制过程变成一组点，用来做“点阵打散再重组” ──
  let airSheet = null;
  function sampleShape(draw, n, seed = 1) {
    if (!airSheet) { airSheet = document.createElement('canvas'); airSheet.width = 192; airSheet.height = 108; }
    const c = airSheet.getContext('2d', { willReadFrequently: true });
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, 192, 108);
    draw(c);
    const d = c.getImageData(0, 0, 192, 108).data, all = [];
    for (let y = 0; y < 108; y++) for (let x = 0; x < 192; x++) {
      const k = (y * 192 + x) * 4;
      if (d[k + 3] > 90 && d[k] > 60) all.push([x + 0.5, y + 0.5, d[k] / 255]);
    }
    if (!all.length) return [];
    const rnd = mulberry32(seed), out = [];
    for (let i = 0; i < n; i++) out.push(all[Math.floor(((i + rnd()) / n) * all.length)]);
    // 按相对重心的角度排序，重组时点的走向不交叉
    let cx = 0, cy = 0;
    for (const p of out) { cx += p[0] / n; cy += p[1] / n; }
    return out.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
  }

  /* 主题包：天象。烟花、花叶、雷雨、星夜、蒲公英、飞雪，每项三套编舞 */

  const stars = (ctx, t, n, seed, a = 1, maxY = 86) => {
    const rnd = mulberry32(seed);
    for (let i = 0; i < n; i++) {
      const x = rnd() * 192, y = rnd() * maxY, r = 0.45 + rnd() * rnd() * 0.9, ph = rnd() * TAU;
      spot(ctx, x, y, r, a * (0.35 + 0.55 * Math.abs(Math.sin(t * 8 + ph))));
    }
  };

  // ── 烟花 ──
  function rocket(ctx, x, y, tau) {
    if (!live(tau)) return;
    const at = (v) => [x + 3 * Math.sin(v * 7), lerp(112, y, easeOutCubic(v))];
    for (let i = 0; i < 14; i++) { const v = tau - i * 0.016; if (v > 0) { const p = at(v); spot(ctx, p[0] + Math.sin(i * 9) * 0.5, p[1], 1.5 - i * 0.08, 0.95 - i * 0.065); } }
  }
  // dirs: 返回每颗火星的单位速度向量
  function burst(ctx, x, y, tau, o = {}) {
    if (!live(tau)) return;
    const { n = 90, R = 36, fall = 16, seed = 1, trail = 0.12, dirs = null, core = true, hold = 0.55 } = o;
    const rnd = mulberry32(seed);
    const fade = 1 - smooth(hold, 1, tau);
    for (let i = 0; i < n; i++) {
      let d;
      if (dirs) d = dirs(i / n);
      else { const a = (i / n) * TAU + rnd() * 0.2, s = i % 3 === 0 ? 0.55 + rnd() * 0.15 : 0.86 + rnd() * 0.18; d = [Math.cos(a) * s, Math.sin(a) * s]; }
      const at = (v) => { const k = 1 - Math.pow(1 - v, 3); return [x + d[0] * R * k, y + d[1] * R * k + fall * v * v]; };
      const pts = [];
      for (let j = 0; j <= 5; j++) pts.push(at(Math.max(0, tau - trail * (1 - j / 5))));
      stroke(ctx, pts, 0.75, 0.55 * fade);
      const p = pts[5], tw = tau > 0.6 ? (Math.sin(tau * 60 + i * 2.4) > -0.2 ? 1 : 0.25) : 1;
      spot(ctx, p[0], p[1], 1.15, fade * tw);
    }
    if (core) glow(ctx, x, y, 8 + R * 0.6, 0.6 * Math.max(0, 1 - tau * 4));
  }
  // “AI” 字形的节点与连线
  const aiNodes = [], aiLinks = [];
  (() => {
    const seg = (x0, y0, x1, y1, n) => {
      const first = aiNodes.length;
      for (let i = 0; i <= n; i++) aiNodes.push([lerp(x0, x1, i / n), lerp(y0, y1, i / n)]);
      for (let i = 0; i < n; i++) aiLinks.push([first + i, first + i + 1, true]);
    };
    seg(48, 70, 72, 16, 11); seg(72, 16, 96, 70, 11); seg(59, 50, 85, 50, 5);
    seg(128, 16, 128, 70, 10); seg(114, 16, 142, 16, 5); seg(114, 70, 142, 70, 5);
    const rnd = mulberry32(77);
    for (let i = 0; i < aiNodes.length; i += 2) {
      const near = aiNodes.map((p, k) => [Math.hypot(p[0] - aiNodes[i][0], p[1] - aiNodes[i][1]), k]).filter(([d]) => d > 9 && d < 34);
      if (near.length) aiLinks.push([i, near[Math.floor(rnd() * near.length)][1], false]);
    }
  })();

  const skyline = (ctx) => {
    const rnd = mulberry32(61);
    for (let x = -4; x < 196; ) {
      const w = 7 + rnd() * 11, h = 5 + rnd() * 14;
      ctx.fillStyle = white(0.34); ctx.fillRect(x, 100 - h, w - 1.4, h + 10);
      for (let i = 0; i < 4; i++) spot(ctx, x + 2 + rnd() * (w - 5), 102 - rnd() * h, 0.7, 0.9);
      x += w;
    }
  };

  // ── 花与叶 ──
  function petal(ctx, x, y, s, rot, flip, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s * (0.25 + 0.75 * Math.abs(flip)));
    ctx.fillStyle = white(a);
    ctx.beginPath();
    ctx.moveTo(-3.4, 0);
    ctx.bezierCurveTo(-2, -3.4, 3.4, -3, 3.6, -0.9);
    ctx.lineTo(2.2, 0);
    ctx.lineTo(3.6, 0.9);
    ctx.bezierCurveTo(3.4, 3, -2, 3.4, -3.4, 0);
    ctx.fill();
    ctx.restore();
  }
  function maple(ctx, x, y, s, rot, flip, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s * (0.3 + 0.7 * Math.abs(flip)), s);
    const r = [10, 4, 8.4, 3.4, 6.2, 3, 4.5, 2, 4.5, 3, 6.2, 3.4, 8.4, 4];
    shape(ctx, r.map((v, i) => { const t = -Math.PI / 2 + (i / r.length) * TAU; return [Math.cos(t) * v, Math.sin(t) * v]; }), a);
    stroke(ctx, [[0, -6], [0, 3], [1, 11]], 0.9, a * 0.35);
    ctx.restore();
  }
  function blossomBough(ctx, t, sway) {
    const main = [[-6, 14], [28, 20 + sway], [56, 16 + sway * 1.5], [84, 24 + sway * 2], [108, 22 + sway * 2.6]];
    stroke(ctx, main, 4.4, 0.52);
    stroke(ctx, [[30, 20 + sway], [42, 36 + sway], [58, 42 + sway * 2]], 2.4, 0.52);
    stroke(ctx, [[60, 17 + sway], [72, 4], [88, 2]], 2, 0.52);
    const rnd = mulberry32(17), anchors = [...main.slice(1), [42, 36 + sway], [58, 42 + sway * 2], [72, 5], [88, 3], [16, 17], [96, 23 + sway * 2]];
    anchors.forEach(([x, y]) => { for (let i = 0; i < 2; i++) blossom(ctx, x + (rnd() - 0.5) * 20, y + (rnd() - 0.5) * 15, 0.7 + rnd() * 0.55, rnd() * TAU); });
  }

  // ── 雨与雷 ──
  function rain(ctx, t, o = {}) {
    const { n = 150, slant = 0.18, a = 0.7, len = 7, seed = 71, speed = 9, floor = 96 } = o;
    const rnd = mulberry32(seed);
    for (let i = 0; i < n; i++) {
      const ph = (rnd() + t * speed * (0.8 + 0.5 * rnd())) % 1, x = rnd() * 250 - 40, y = -12 + ph * (floor + 12), l = len * (0.5 + rnd());
      stroke(ctx, [[x + slant * (y - l), y - l], [x + slant * y, y]], 0.55 + rnd() * 0.4, a * (0.35 + 0.65 * rnd()));
    }
  }
  function ripples(ctx, t, a, seed = 81) {
    if (!FX.water) return;
    const rnd = mulberry32(seed);
    for (let i = 0; i < 24; i++) {
      const ph = (rnd() + t * 6 * (0.7 + rnd() * 0.6)) % 1, x = rnd() * 192, y = 95 + rnd() * 7, r = 1 + ph * 8;
      ctx.strokeStyle = white(a * (1 - ph)); ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.22, 0, 0, TAU); ctx.stroke();
    }
  }
  function bolt(ctx, x0, y0, x1, y1, seed, a, w = 2) {
    if (a <= 0) return;
    const rnd = mulberry32(seed), pts = [[x0, y0]];
    for (let i = 1; i < 10; i++) pts.push([lerp(x0, x1, i / 10) + (rnd() - 0.5) * 17, lerp(y0, y1, i / 10) + (rnd() - 0.5) * 5]);
    pts.push([x1, y1]);
    stroke(ctx, pts, w * 3.2, a * 0.22);
    stroke(ctx, pts, w, a);
    for (let k = 0; k < 3; k++) {
      let [x, y] = pts[2 + k * 2];
      const br = [[x, y]], dir = k % 2 ? 1 : -1;
      for (let i = 0; i < 4; i++) { x += dir * (4 + rnd() * 6); y += 3 + rnd() * 6; br.push([x, y]); }
      stroke(ctx, br, w * 0.45, a * 0.75);
    }
  }
  const storm = (ctx, t, a, lit = 0) => {
    for (let i = 0; i < 6; i++) cloud(ctx, i * 38 + 6 * Math.sin(t * 4 + i), 14 + (i % 2) * 6, 1.25, a * (0.42 + lit), 100 + i);
  };

  // ── 雪 ──
  function crystal(ctx, x, y, R, rot, grow, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    for (let i = 0; i < 6; i++) {
      ctx.rotate(TAU / 6);
      const L = R * Math.min(1, grow * 1.35);
      stroke(ctx, [[0, 0], [L, 0]], Math.max(0.8, R * 0.07), a);
      for (let j = 1; j <= 3; j++) {
        const at = (R * j) / 3.6, b = R * (0.34 - j * 0.06) * clamp((grow - j * 0.17) * 2.4, 0, 1);
        if (b <= 0 || at > L) continue;
        for (const k of [1, -1]) stroke(ctx, [[at, 0], [at + b * 0.7, k * b * 0.75]], Math.max(0.6, R * 0.042), a);
      }
      spot(ctx, L, 0, R * 0.055 * grow, a);
    }
    ctx.restore();
    spot(ctx, x, y, R * 0.13 * grow, a);
  }
  function snowfall(ctx, t, o = {}) {
    const { n = 130, seed = 91, a = 0.85, speed = 1.6, drift = 8, wind: push = 0, big = 1.5 } = o;
    const rnd = mulberry32(seed);
    for (let i = 0; i < n; i++) {
      const ph = (rnd() + t * speed * (0.6 + 0.8 * rnd())) % 1, x0 = rnd() * 260, d = rnd();
      const x = ((((x0 + push * t * (0.6 + d) + drift * Math.sin(ph * 7 + i)) % 260) + 260) % 260) - 34;
      spot(ctx, x, -6 + ph * 108, 0.45 + d * d * big, a * (0.45 + 0.55 * d));
    }
  }
  function ground(ctx, h, t) {
    if (h <= 0) return;
    const pts = [[-4, 112]];
    for (let x = -4; x <= 196; x += 8) pts.push([x, 104 - h * (1 + 0.35 * Math.sin(x * 0.071) + 0.2 * Math.sin(x * 0.19))]);
    pts.push([196, 112]);
    shape(ctx, pts, 0.55);
    stroke(ctx, pts.slice(1, -1), 1.4, 0.9);
  }
  function pine(ctx, x, h) {
    stroke(ctx, [[x, 104], [x, 104 - h]], 1.6, 0.6);
    for (let i = 0; i < 5; i++) { const y = 104 - h + i * h * 0.17, w = 3 + i * h * 0.075; shape(ctx, [[x, y - h * 0.12], [x + w, y + h * 0.09], [x - w, y + h * 0.09]], 0.45); stroke(ctx, [[x - w * 0.8, y + h * 0.07], [x, y - h * 0.09], [x + w * 0.8, y + h * 0.07]], 0.9, 0.85); }
  }

  // ── 蒲公英 ──
  function seed(ctx, x, y, s, ang, a = 1) {
    const hx = x - Math.sin(ang) * 7 * s, hy = y - Math.cos(ang) * 7 * s;
    stroke(ctx, [[x, y], [hx, hy]], Math.max(0.5, 0.55 * s), 0.85 * a);
    spot(ctx, x, y, 1.1 * s, a);
    for (let i = 0; i < 9; i++) {
      const t = ang - Math.PI / 2 + (i / 8 - 0.5) * 2.9, ex = hx + Math.cos(t) * 6 * s, ey = hy + Math.sin(t) * 6 * s;
      stroke(ctx, [[hx, hy], [ex, ey]], Math.max(0.45, 0.35 * s), 0.7 * a);
      spot(ctx, ex, ey, Math.max(0.5, 0.65 * s), a);
    }
  }
  // 蒲公英头：gone 为已被吹走的比例，从迎风面开始
  function puff(ctx, x, y, R, sway, gone, t, o = {}) {
    stroke(ctx, [[x - 8, 112], [x - 5 + sway * 0.4, (112 + y) / 2], [x + sway, y]], 1.8, 0.65);
    const cx = x + sway, rnd = mulberry32(o.seed || 23);
    spot(ctx, cx, y, R * 0.17, 0.9);
    const n = 110;
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996, r = Math.sqrt((i + 0.5) / n), dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      const order = clamp(0.5 + dx * 0.42 + (rnd() - 0.5) * 0.4, 0, 1);
      const px = cx + dx * R, py = y + dy * R, lift = rnd(), ph = rnd() * TAU;
      const k = clamp((gone * 1.15 - order) * 3, 0, 1);
      if (k <= 0) {
        stroke(ctx, [[cx + dx * R * 0.18, y + dy * R * 0.18], [px, py]], 0.45, 0.55);
        spot(ctx, px, py, 0.95, 0.95);
        continue;
      }
      const u = clamp(gone * 1.15 - order, 0, 1);
      const blow = o.blow || 0;
      const fx = px - (210 * u + 250 * blow * (0.6 + 0.4 * lift)) * (o.dir || -1) * (0.55 + lift), fy = py - 80 * u * (lift - 0.25) - 70 * blow * (0.5 + lift) + 7 * Math.sin(u * 14 + ph);
      if (i % 2 === 0) seed(ctx, fx, fy, 0.55 + 0.35 * r, 0.8 + 0.4 * Math.sin(u * 9 + ph), 1); else spot(ctx, fx, fy, 0.8, 0.9);
    }
  }

  const WEATHER_ACTS = {
    fireworks: [
      airAct('牡丹绽放', 9000, (ctx, t) => {
        stars(ctx, t, 30, 3, 0.55, 60); skyline(ctx);
        for (const [a, x, y, R, s] of [[0.03, 56, 38, 34, 1], [0.2, 138, 30, 30, 2], [0.38, 98, 44, 42, 3], [0.54, 40, 28, 26, 4], [0.58, 154, 46, 32, 5]]) {
          rocket(ctx, x, y, win(t, a, a + 0.11));
          burst(ctx, x, y, win(t, a + 0.11, a + 0.4), { R, seed: s, n: 84 });
        }
      }),
      airAct('垂柳金雨', 10000, (ctx, t) => {
        stars(ctx, t, 24, 4, 0.5, 60); skyline(ctx);
        for (const [a, x, y, R, s] of [[0.02, 70, 30, 40, 7], [0.22, 128, 26, 44, 8], [0.42, 96, 20, 54, 9]]) {
          rocket(ctx, x, y, win(t, a, a + 0.12));
          burst(ctx, x, y, win(t, a + 0.12, a + 0.54), { R, seed: s, n: 70, fall: 52, trail: 0.42, hold: 0.65 });
        }
      }),
      airAct('智能绽放', 13000, (ctx, t) => {
        skyline(ctx);
        stars(ctx, t, 20, 9, 0.4, 70);
        const ring = (tilt) => (u) => { const a = u * TAU, x = Math.cos(a), y = Math.sin(a) * 0.34; return [x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt)]; };
        rocket(ctx, 96, 44, win(t, 0.02, 0.14));
        glow(ctx, 96, 44, 34, 0.6 * Math.max(0, 1 - win(t, 0.14, 0.24)) * (t > 0.14 ? 1 : 0));
        // 火星炸开后并不散去，而是飞到各自的位置拼出 AI
        const open = win(t, 0.14, 0.36), fall = win(t, 0.74, 0.98);
        if (t > 0.14 && fall < 1) {
          const rnd = mulberry32(404);
          const pos = aiNodes.map(([tx, ty], i) => {
            const v = clamp((open - rnd() * 0.12) / 0.88, 0, 1), back = 1 + 2.2 * Math.pow(v - 1, 3) + 1.2 * Math.pow(v - 1, 2);
            const drop = Math.max(0, fall - rnd() * 0.3);
            return [lerp(96, tx, back) + 5 * drop * Math.sin(i * 7), lerp(44, ty, back) + 52 * drop * drop, v, drop];
          });
          const fade = 1 - smooth(0.4, 1, fall);
          // 字母成形后，节点之间连出神经网络般的连线，信号沿线传递
          const net = smooth(0.38, 0.5, t) * (1 - smooth(0.72, 0.8, t));
          if (net > 0) aiLinks.forEach(([i, k, stroke1], n) => {
            const a = pos[i], b = pos[k];
            stroke(ctx, [a, b], stroke1 ? 1.5 : 0.6, net * (stroke1 ? 0.75 : 0.4));
            const q = (t * 7 + n * 0.137) % 1;
            if (n % 3 === 0) spot(ctx, lerp(a[0], b[0], q), lerp(a[1], b[1], q), 1.2, net);
          });
          pos.forEach(([x, y, v, drop], i) => {
            if (v < 1) stroke(ctx, [[lerp(96, x, 0.7), lerp(44, y, 0.7)], [x, y]], 0.8, 0.6 * (1 - v));
            if (drop > 0) stroke(ctx, [[x, y - 14 * drop], [x, y]], 0.6, 0.5 * fade);
            const tw = 0.75 + 0.25 * Math.sin(t * 90 + i * 2.4);
            spot(ctx, x, y, i % 4 === 0 ? 2.1 : 1.35, fade * tw);
          });
        }
        rocket(ctx, 26, 30, win(t, 0.42, 0.52)); rocket(ctx, 168, 34, win(t, 0.48, 0.58));
        burst(ctx, 26, 30, win(t, 0.52, 0.8), { R: 22, n: 44, dirs: ring(0.5), fall: 8 });
        burst(ctx, 26, 30, win(t, 0.53, 0.81), { R: 11, n: 20, seed: 3, fall: 8 });
        burst(ctx, 168, 34, win(t, 0.58, 0.86), { R: 22, n: 44, dirs: ring(-0.55), fall: 8 });
        burst(ctx, 168, 34, win(t, 0.59, 0.87), { R: 11, n: 20, seed: 4, fall: 8 });
      }),
    ],

    petals: [
      airAct('风过樱落', 11000, (ctx, t) => {
        const gust = smooth(0.3, 0.45, t) * (1 - smooth(0.66, 0.8, t));
        blossomBough(ctx, t, 1.6 * Math.sin(t * 17) * (0.4 + gust));
        const rnd = mulberry32(51);
        for (let i = 0; i < 90; i++) {
          const lag = rnd() * 0.66, x0 = rnd() * 112, y0 = 6 + rnd() * 36, ph = rnd() * TAU, s = 0.5 + rnd() * 0.75;
          const u = win(t, lag, lag + 0.42);
          if (!live(u)) continue;
          petal(ctx, x0 + u * (40 + 130 * gust) + 9 * Math.sin(u * 8 + ph), y0 + u * (84 - 30 * gust), s, u * 9 + ph, Math.cos(u * 17 + ph), 0.92 * (1 - smooth(0.85, 1, u)));
        }
      }),
      airAct('枫叶旋舞', 10000, (ctx, t) => {
        const rnd = mulberry32(52);
        const come = smooth(0, 0.3, t), go = smooth(0.74, 0.98, t);
        for (let i = 0; i < 54; i++) {
          const h = rnd(), a0 = rnd() * TAU, s = 0.35 + rnd() * rnd() * 0.85, ph = rnd() * TAU;
          const a = a0 + t * (13 - 5 * h), r = 7 + 56 * h + 120 * (1 - come) + 90 * go;
          maple(ctx, 96 + Math.cos(a) * r, 94 - h * 76 - 40 * go * h + Math.sin(a) * r * 0.2, s * (1 + 0.25 * Math.sin(a)), a + ph, Math.cos(t * 24 + ph), 0.55 + 0.4 * (0.5 + 0.5 * Math.sin(a)));
        }
        for (const [a, x, s] of [[0.1, 30, 2.1], [0.42, 156, 2.6]]) { const u = win(t, a, a + 0.48); if (live(u)) maple(ctx, x + 14 * Math.sin(u * 9), -20 + 140 * u, s, Math.sin(u * 7), Math.cos(u * 11), 0.9); }
      }),
      airAct('花吹雪', 9000, (ctx, t) => {
        const rnd = mulberry32(53);
        const front = -60 + 330 * win(t, 0.02, 0.9);
        for (let i = 0; i < 380; i++) {
          const lag = rnd() * rnd() * 150, y = rnd() * 116 - 6, s = 0.35 + rnd() * rnd() * 1.1, ph = rnd() * TAU;
          const x = front - lag + 12 * Math.sin(t * 15 + ph), alpha = 0.55 + 0.4 * rnd();
          if (x < -12 || x > 204) continue;
          petal(ctx, x, y + 15 * Math.sin(x * 0.04 + t * 7) + 4 * Math.sin(t * 31 + ph), s, t * 22 + ph, Math.cos(t * 40 + ph), alpha);
        }
      }),
    ],

    thunder: [
      airAct('积云惊雷', 9500, (ctx, t) => {
        const flash = (c) => Math.max(0, 1 - Math.abs(t - c) * 26) * (Math.sin((t - c) * 420) > -0.5 ? 1 : 0.35);
        const f1 = flash(0.36), f2 = flash(0.56), f3 = flash(0.72);
        if (f1 + f2 + f3 > 0) { ctx.fillStyle = white(0.1 * Math.max(f1, f2, f3)); ctx.fillRect(0, 0, 192, 108); }
        storm(ctx, t, smooth(0, 0.3, t), 0.25 * Math.max(f1, f2, f3));
        rain(ctx, t, { n: Math.round(170 * smooth(0.36, 0.6, t) * (1 - smooth(0.82, 0.95, t))), a: 0.55 });
        bolt(ctx, 60, 20, 44, 96, 11, f1, 2.6);
        bolt(ctx, 132, 18, 148, 96, 12, f2, 3.1);
        bolt(ctx, 92, 20, 100, 96, 13, f3, 3.8);
        ripples(ctx, t, 0.7 * smooth(0.4, 0.55, t));
      }),
      airAct('风雨斜扫', 8500, (ctx, t) => {
        const force = Math.sin(Math.PI * win(t, 0.05, 0.95));
        if (force <= 0) return;
        storm(ctx, t * 3, force * 0.8);
        rain(ctx, t, { n: Math.round(220 * force), slant: 0.3 + 0.45 * force, len: 9, speed: 11 });
        for (let i = 0; i < 26; i++) {
          const x = i * 8 - 4, bend = 16 * force + 4 * Math.sin(t * 40 + i);
          stroke(ctx, [[x, 106], [x + bend * 0.35, 94], [x + bend, 86 + (i % 3) * 3]], 1, 0.6);
        }
        wind(ctx, t * 3, 0.6 * force, { n: 10, y0: 30, y1: 80 });
        ripples(ctx, t, 0.5 * force, 82);
      }),
      airAct('雨后彩虹', 11000, (ctx, t) => {
        const stop = smooth(0.24, 0.46, t), sweep = smooth(0.34, 0.66, t);
        storm(ctx, t, (1 - smooth(0.28, 0.6, t)) * 0.9);
        rain(ctx, t, { n: Math.round(150 * (1 - stop)), a: 0.55 });
        if (sweep > 0) for (let i = 0; i < 6; i++) {
          ctx.strokeStyle = white([0.95, 0.3, 0.75, 0.22, 0.55, 0.16][i]);
          ctx.lineWidth = 3.6;
          ctx.beginPath(); ctx.arc(96, 108, 84 - i * 4.4, Math.PI, Math.PI + Math.PI * sweep); ctx.stroke();
        }
        const sun = smooth(0.4, 0.62, t);
        if (sun > 0) {
          spot(ctx, 160, 24, 8 * sun, 0.95);
          for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + t * 3; stroke(ctx, [[160 + Math.cos(a) * 11, 24 + Math.sin(a) * 11], [160 + Math.cos(a) * (13 + 5 * sun), 24 + Math.sin(a) * (13 + 5 * sun)]], 1.1, 0.8 * sun); }
        }
        cloud(ctx, 24 - 10 * t, 96, 1.3, 0.4 * sun, 14); cloud(ctx, 172 + 10 * t, 98, 1.3, 0.4 * sun, 15);
        ripples(ctx, t, 0.6 * (1 - stop));
      }),
    ],

    starnight: [
      airAct('流星雨', 9500, (ctx, t) => {
        stars(ctx, t, 90, 5, 0.8);
        const rnd = mulberry32(44);
        for (let i = 0; i < 24; i++) {
          const a = i < 20 ? 0.04 + i * 0.037 : 0.3 + (i - 20) * 0.13, x0 = 40 + rnd() * 200, y0 = -10 + rnd() * 40, big = i >= 20 ? 1.9 : 1;
          const u = win(t, a, a + 0.14);
          if (!live(u)) continue;
          const x = x0 - 120 * u, y = y0 + 68 * u, len = 30 * Math.sin(Math.PI * u) * big;
          for (let j = 0; j < 12; j++) stroke(ctx, [[x + (len * j) / 12, y - (len * 0.566 * j) / 12], [x + (len * (j + 1)) / 12, y - (len * 0.566 * (j + 1)) / 12]], (1.7 - j * 0.12) * big, 0.95 - j * 0.07);
          spot(ctx, x, y, 1.4 * big, 1);
          if (big > 1) glow(ctx, x, y, 9, 0.5);
        }
        shape(ctx, [[-4, 110], [-4, 94], [30, 84], [56, 93], [92, 80], [132, 96], [164, 86], [196, 92], [196, 110]], 0.4);
      }),
      airAct('极光帷幕', 12000, (ctx, t) => {
        stars(ctx, t, 60, 6, 0.6);
        const rise = smooth(0.04, 0.3, t) * (1 - smooth(0.76, 0.96, t));
        for (let band = 0; band < 2; band++) for (let x = -2; x < 196; x += 2.6) {
          const y = 66 - band * 20 + 13 * Math.sin(x * 0.033 + t * 7 + band * 2) + 6 * Math.sin(x * 0.09 - t * 11);
          const h = (24 + 20 * Math.abs(Math.sin(x * 0.051 + t * 5 + band))) * rise;
          if (h < 1) continue;
          const flicker = 0.45 + 0.55 * Math.abs(Math.sin(x * 0.17 + t * 9 + band * 3));
          for (let j = 0; j < 7; j++) stroke(ctx, [[x, y - (h * j) / 7], [x + 0.6, y - (h * (j + 1)) / 7]], 1.6, (0.9 - j * 0.125) * flicker * (band ? 0.65 : 1));
        }
        shape(ctx, [[-4, 110], [-4, 90], [24, 76], [48, 92], [84, 72], [118, 94], [150, 80], [196, 98], [196, 110]], 0.6);
        for (const [x, h] of [[14, 22], [30, 15], [168, 26], [184, 18]]) pine(ctx, x, h);
      }),
      airAct('彗星横天', 14000, (ctx, t) => {
        stars(ctx, t, 80, 7, 0.6);
        const u = win(t, 0.01, 0.98);
        if (!live(u)) return;
        const x = 62 + 112 * u, y = 52 - 24 * Math.sin(Math.PI * u * 0.8);
        const glowIn = smooth(0, 0.18, u) * (1 - smooth(0.8, 1, u));
        const len = 70 + 70 * smooth(0, 0.45, u);
        // 尘埃尾：弯而宽，越远越淡越散
        const dust = (v) => [x - len * v, y + len * (0.16 * v + 0.3 * v * v)];
        for (let i = 46; i >= 1; i--) {
          const v = i / 46, p = dust(v);
          glow(ctx, p[0], p[1], 2.6 + 15 * v, 0.3 * Math.pow(1 - v, 1.5) * glowIn);
        }
        // 离子尾：细直，沿长度渐隐
        for (const [dy, w, k] of [[-0.03, 1.5, 1.05], [0.02, 0.8, 0.9], [-0.085, 0.6, 0.72]]) {
          const ex = x - len * k, ey = y + len * (0.16 + dy) * k;
          const g = ctx.createLinearGradient(x, y, ex, ey);
          g.addColorStop(0, white(0.85 * glowIn)); g.addColorStop(0.45, white(0.35 * glowIn)); g.addColorStop(1, white(0));
          ctx.strokeStyle = g; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
        }
        const rnd = mulberry32(45);
        for (let i = 0; i < 170; i++) {
          const v = (rnd() + t * (0.6 + rnd() * 0.5)) % 1, off = rnd() - 0.5, p = dust(v);
          spot(ctx, p[0] + (rnd() - 0.5) * 4, p[1] + off * (3 + 22 * v), 0.35 + 0.8 * (1 - v) * rnd(), 0.85 * Math.pow(1 - v, 1.3) * Math.sin(Math.PI * Math.min(1, v * 6 + 0.02) / 2) * glowIn);
        }
        glow(ctx, x, y, 17, 0.75 * glowIn); spot(ctx, x, y, 3.6, glowIn);
      }),
    ],

    dandelion: [
      airAct('风起飞散', 11000, (ctx, t) => {
        const gust = smooth(0.26, 0.9, t);
        const sway = 9 * Math.sin(t * 13) * smooth(0.18, 0.3, t) + 7 * smooth(0.24, 0.4, t);
        puff(ctx, 56, 52 + 60 * (1 - easeOutCubic(win(t, 0, 0.2))), 27, sway, gust, t, { dir: -1 });
        wind(ctx, t * 2, 0.4 * smooth(0.22, 0.34, t) * (1 - smooth(0.7, 0.85, t)), { n: 7, y0: 20, y1: 70 });
      }),
      airAct('一朵远行', 11500, (ctx, t) => {
        const u = win(t, 0.01, 0.97);
        cloud(ctx, 150 - 60 * t, 26, 0.9, 0.2, 16); cloud(ctx, 60 - 40 * t, 86, 1.2, 0.2, 17);
        if (live(u)) seed(ctx, -30 + 254 * u + 10 * Math.sin(u * 11), 76 - 26 * u + 14 * Math.sin(u * 7.5), 3.3, 0.35 * Math.cos(u * 11) + 0.2);
        for (const [a, y, s] of [[0.2, 30, 1.1], [0.34, 90, 0.9]]) { const v = win(t, a, a + 0.6); if (live(v)) seed(ctx, -14 + 220 * v, y + 8 * Math.sin(v * 9), s, 0.4 * Math.sin(v * 8), 0.8); }
      }),
      airAct('漫天飞絮', 11000, (ctx, t) => {
        const low = 1 - easeOutCubic(win(t, 0, 0.2)), blow = easeInCubic(win(t, 0.66, 0.97));
        // 结尾一阵大风把飞絮斜斜地卷向高处，花梗留在原地
        for (const [x, y, R, s, a] of [[24, 84, 11, 2, 0.3], [160, 80, 14, 3, 0.4], [112, 92, 9, 4, 0.5]]) puff(ctx, x, y + 60 * low, R, 2 * Math.sin(t * 9 + x) + 8 * blow, smooth(a, a + 0.34, t), t, { seed: s, dir: -1, blow });
        const rnd = mulberry32(46);
        for (let i = 0; i < 46; i++) {
          const lag = rnd() * 0.42, x0 = rnd() * 190 - 40, s = 0.45 + rnd() * rnd() * 1.1, ph = rnd() * TAU;
          const v = win(t, lag, lag + 0.66);
          if (!live(v)) continue;
          seed(ctx, x0 + 40 * v + 11 * Math.sin(v * 8 + ph) + 230 * blow * (0.5 + 0.3 * s), 120 - 120 * v - 60 * blow, s, 0.45 * Math.sin(v * 10 + ph) + 0.5 * blow, 0.9);
        }
        wind(ctx, t * 3, 0.55 * blow * (1 - smooth(0.9, 0.98, t)), { n: 11, y0: 16, y1: 88 });
      }),
    ],

    snow: [
      airAct('初雪', 11000, (ctx, t) => {
        const amt = smooth(0.02, 0.3, t);
        snowfall(ctx, t, { n: Math.round(150 * amt * (1 - 0.6 * smooth(0.82, 0.95, t))) });
        const h = 2 + 11 * smooth(0.1, 0.85, t);
        ground(ctx, h, t);
        pine(ctx, 34, 40); pine(ctx, 52, 26); pine(ctx, 158, 34);
        for (let i = 0; i < 5; i++) { const v = win(t, 0.12 + i * 0.13, 0.32 + i * 0.13); if (live(v)) crystal(ctx, 74 + i * 18 + 5 * Math.sin(v * 7), -8 + 100 * v, 4 + (i % 2) * 2, v * 3, 1, 0.95); }
      }),
      airAct('六角冰晶', 13000, (ctx, t) => {
        const R = 42, grow = smooth(0.03, 0.42, t), rot = 1.5 * easeOutCubic(win(t, 0, 0.7));
        snowfall(ctx, t, { n: 46, a: 0.45, speed: 0.8, big: 0.7 });
        glow(ctx, 96, 52, 50, 0.26 * smooth(0.36, 0.48, t) * (1 - smooth(0.52, 0.66, t)));
        // 大冰晶从梢向根慢慢消融，同时小雪花在原位长出来、飘开、落下
        const melt = smooth(0.52, 0.76, t);
        if (melt < 1) crystal(ctx, 96, 52, R * (1 - 0.55 * melt), rot, grow, 0.98 * (1 - smooth(0.25, 1, melt)));
        const rnd = mulberry32(48);
        for (let i = 0; i < 60; i++) {
          const arm = i % 6, f = 1 - (Math.floor(i / 6) / 10) * 0.92;
          const side = (rnd() - 0.5) * R * 0.2, size = 1.8 + rnd() * 3.6, lag = rnd() * 0.04, drift = rnd();
          const born = 0.5 + (1 - f) * 0.18 + lag;
          const v = win(t, born, born + 0.36);
          if (v <= 0 || v >= 1) continue;
          const a = rot + ((arm + 1) / 6) * TAU, r = f * R + 26 * easeOutCubic(v) * (0.4 + drift);
          const x = 96 + Math.cos(a) * r - Math.sin(a) * side + 6 * Math.sin(v * 5 + i) * v;
          const y = 52 + Math.sin(a) * r + Math.cos(a) * side + 30 * v * v;
          // 小冰晶在生命后段一边淡出、一边缩小，自然收进整幕的淡出
          crystal(ctx, x, y, size * (0.4 + 0.6 * smooth(0, 0.35, v)) * (1 - 0.5 * smooth(0.4, 1, v)), a + v * (i % 2 ? 1.6 : -1.6), 1, smooth(0, 0.14, v) * (1 - smooth(0.4, 1, v)));
        }
      }),
      airAct('暴风雪', 9000, (ctx, t) => {
        const force = Math.sin(Math.PI * win(t, 0.04, 0.96));
        if (force <= 0) return;
        snowfall(ctx, t, { n: Math.round(340 * force), speed: 3, wind: 620, drift: 12, big: 1.4 });
        wind(ctx, t * 3.4, 0.75 * force, { n: 16, y0: 6, y1: 96 });
        ground(ctx, 9 * force, t);
        pine(ctx, 150, 30 * force); pine(ctx, 168, 22 * force);
      }),
    ],
  };

  const WEATHER_PACK = {
    id: 'weather', title: '天象',
    names: { fireworks: '烟花', petals: '花叶', thunder: '雷雨', starnight: '星夜', dandelion: '蒲公英', snow: '飞雪' },
    acts: WEATHER_ACTS,
  };

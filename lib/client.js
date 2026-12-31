window.__ModuleLoader__.load({
  id: "dsh-dot-stage-skin",
  factory(require) {
    'use strict';

  const DS_WAVE_FISH_BUTTON = "<svg class=\"dsdot-fish\" viewBox=\"0 0 36 36\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"dsdot-fish-grad\" x1=\"0.46\" y1=\"0\" x2=\"35.54\" y2=\"0\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#aeb6be\"/><stop offset=\"1\" stop-color=\"#4c535a\"/></linearGradient></defs><g class=\"dsdot-fish-col\" style=\"--dsdot-i:0;--dsdot-amp:0.18\"><rect x=\"0.46\" y=\"9.42\" width=\"1.8\" height=\"4.84\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/><rect x=\"0.46\" y=\"15.84\" width=\"1.8\" height=\"3.52\" rx=\"0.9\" fill=\"#8a8a8a\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:1;--dsdot-amp:0.23\"><rect x=\"3.02\" y=\"7.66\" width=\"1.8\" height=\"7.92\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/><rect x=\"3.02\" y=\"17.16\" width=\"1.8\" height=\"6.16\" rx=\"0.9\" fill=\"#8a8a8a\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:2;--dsdot-amp:0.33\"><rect x=\"5.58\" y=\"5.9\" width=\"1.8\" height=\"12.32\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/><rect x=\"5.58\" y=\"19.8\" width=\"1.8\" height=\"7.92\" rx=\"0.9\" fill=\"#8a8a8a\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:3;--dsdot-amp:0.46\"><rect x=\"8.14\" y=\"5.46\" width=\"1.8\" height=\"14.08\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/><rect x=\"8.14\" y=\"21.12\" width=\"1.8\" height=\"8.36\" rx=\"0.9\" fill=\"#8a8a8a\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:4;--dsdot-amp:0.62\"><rect x=\"10.7\" y=\"5.9\" width=\"1.8\" height=\"13.64\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/><rect x=\"10.7\" y=\"21.12\" width=\"1.8\" height=\"7.92\" rx=\"0.9\" fill=\"#8a8a8a\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:5;--dsdot-amp:0.81\"><rect x=\"13.26\" y=\"6.78\" width=\"1.8\" height=\"16.28\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/><rect x=\"13.26\" y=\"24.64\" width=\"1.8\" height=\"3.52\" rx=\"0.9\" fill=\"#8a8a8a\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:6;--dsdot-amp:1.02\"><rect x=\"15.82\" y=\"8.1\" width=\"1.8\" height=\"15.84\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:7;--dsdot-amp:1.26\"><rect x=\"18.38\" y=\"10.74\" width=\"1.8\" height=\"18.48\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:8;--dsdot-amp:1.51\"><rect x=\"20.94\" y=\"13.38\" width=\"1.8\" height=\"16.72\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g><g class=\"dsdot-fish-col\" style=\"--dsdot-i:9;--dsdot-amp:1.79\"><rect x=\"23.5\" y=\"15.14\" width=\"1.8\" height=\"15.4\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g><g class=\"dsdot-fish-tail\" style=\"--dsdot-i:10;--dsdot-amp:2.09;--dsdot-angle:11;transform-origin:24.8px 19.5px\"><g class=\"dsdot-fish-seg\"><rect x=\"26.06\" y=\"8.1\" width=\"1.8\" height=\"3.08\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/><rect x=\"26.06\" y=\"16.02\" width=\"1.8\" height=\"9.24\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g><g class=\"dsdot-fish-seg\"><rect x=\"28.62\" y=\"8.98\" width=\"1.8\" height=\"12.32\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g><g class=\"dsdot-fish-fin\" style=\"--dsdot-i:12;--dsdot-angle:14;transform-origin:30px 15.5px\"><g class=\"dsdot-fish-seg\"><rect x=\"31.18\" y=\"9.86\" width=\"1.8\" height=\"4.84\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g><g class=\"dsdot-fish-seg\"><rect x=\"33.74\" y=\"9.86\" width=\"1.8\" height=\"2.2\" rx=\"0.9\" fill=\"url(#dsdot-fish-grad)\"/></g></g></g></svg>";
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ═══════════════════════════ 迷你 3D：体积 + 光照 + 透视，让生物能转身、翻滚、有远近 ═══════════════════════════ */

  const lerp = (a, b, u) => a + (b - a) * u;
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeInCubic = (t) => Math.pow(clamp(t, 0, 1), 3);
  const smooth = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const gray = (v) => { const g = Math.round(clamp(v, 0, 1) * 255); return `rgb(${g},${g},${g})`; };
  const white = (a) => `rgba(255,255,255,${clamp(a, 0, 1).toFixed(3)})`;
  const LIGHT = (() => { const v = [-0.3, -0.8, 0.52], l = Math.hypot(...v); return v.map((c) => c / l); })();

  // Catmull-Rom 插值的一维轮廓：[[s, value], ...]
  function profile(points) {
    return (s) => {
      s = clamp(s, 0, 1);
      let i = 1;
      while (i < points.length - 1 && s > points[i][0]) i++;
      const p0 = points[Math.max(0, i - 2)], p1 = points[i - 1], p2 = points[i], p3 = points[Math.min(points.length - 1, i + 1)];
      const u = clamp((s - p1[0]) / (p2[0] - p1[0]), 0, 1), u2 = u * u, u3 = u2 * u;
      return Math.max(0, 0.5 * (2 * p1[1] + (p2[1] - p0[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (3 * p1[1] - p0[1] - 3 * p2[1] + p3[1]) * u3));
    };
  }

  // 位姿：先绕身体轴 roll，再在画面内 pitch（正 = 低头），再绕竖轴 yaw（转向观众 / 掉头）
  function pose({ x = 96, y = 54, z = 0, yaw = 0, pitch = 0, roll = 0, scale = 1, flex = null } = {}) {
    // 动物大小：只放大/缩小生物本身（围绕它自己的锚点），不改变游动轨迹，也不影响海面与水花。
    scale *= (FX && FX.animalScale) || 1;
    const cr = Math.cos(roll), sr = Math.sin(roll), cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
    const rot = (p) => {
      const y1 = p[1] * cr - p[2] * sr, z1 = p[1] * sr + p[2] * cr;
      const x2 = p[0] * cp - y1 * sp, y2 = p[0] * sp + y1 * cp;
      return [x2 * cy - z1 * sy, y2, x2 * sy + z1 * cy];
    };
    // flex: { L 体长, k 弓背曲率(正 = 头尾下垂), amp 上下甩尾, side 左右甩尾, phase }
    const warp = (p) => {
      if (!flex) return p;
      const s = clamp(0.5 - p[0] / flex.L, 0, 1.3), w = Math.sin(flex.phase - s * 3.6) * s * s;
      const py = p[1] + (flex.amp || 0) * w, pz = p[2] + (flex.side || 0) * w, k = flex.k || 0;
      if (Math.abs(k) < 1e-4) return [p[0], py, pz];
      const th = p[0] * k;
      return [Math.sin(th) / k - py * Math.sin(th), (1 - Math.cos(th)) / k + py * Math.cos(th), pz];
    };
    const nrm = (n, px) => {
      const th = px * ((flex && flex.k) || 0), c = Math.cos(th), sn = Math.sin(th);
      return rot([n[0] * c - n[1] * sn, n[0] * sn + n[1] * c, n[2]]);
    };
    const at = (p) => { const q = rot(warp(p)); return [x + q[0] * scale, y + q[1] * scale, z + q[2] * scale]; };
    return { rot, at, nrm, scale };
  }

  // 一帧里的所有面片收集起来，按远近排序后一次画完
  function scene() {
    const items = [];
    const project = (p) => { const k = 340 / (340 - clamp(p[2], -200, 200)); return [96 + (p[0] - 96) * k, 54 + (p[1] - 54) * k, k]; };
    return {
      project,
      poly(pts, v, bias = 0, alpha = 1) {
        let z = 0;
        for (const p of pts) z += p[2];
        items.push({ z: z / pts.length + bias, pts, v, alpha });
      },
      dot(p, r, v, bias = 0.5, alpha = 1) { items.push({ z: p[2] + bias, p, r, v, alpha }); },
      line(a, b, w, v, bias = 0, alpha = 1) { items.push({ z: (a[2] + b[2]) / 2 + bias, a, b, w, v, alpha }); },
      flush(ctx) {
        const base = ctx.globalAlpha;
        items.sort((m, n) => m.z - n.z);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        for (const it of items) {
          // 远处的东西更淡，近处更实
          const depth = clamp(1 + it.z / 260, 0.55, 1.08);
          const color = gray(it.v * depth);
          ctx.globalAlpha = base * it.alpha;
          if (it.pts) {
            ctx.beginPath();
            it.pts.forEach((p, i) => { const q = project(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
            if (it.alpha === 1) { ctx.strokeStyle = color; ctx.lineWidth = 0.45; ctx.stroke(); }
          } else if (it.p) {
            const q = project(it.p);
            ctx.beginPath();
            ctx.arc(q[0], q[1], Math.max(0.2, it.r * q[2]), 0, TAU);
            ctx.fillStyle = color;
            ctx.fill();
          } else {
            const a = project(it.a), b = project(it.b);
            ctx.beginPath();
            ctx.moveTo(a[0], a[1]);
            ctx.lineTo(b[0], b[1]);
            ctx.lineWidth = it.w * a[2];
            ctx.strokeStyle = color;
            ctx.stroke();
          }
        }
        ctx.globalAlpha = base;
        items.length = 0;
      },
    };
  }

  const shade = (n, albedo) => albedo * (0.4 + 0.66 * Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]));

  // 流线型身体：沿身长放一圈圈椭圆截面。s: 0 吻端 → 1 尾柄；th: 0 背 → π 腹
  function body(S, P, o) {
    const { L, ry, rz = 0.75, bend = () => [0, 0], mid = () => 0, color, rings = 34, seg = 18 } = o;
    const rzAt = typeof rz === 'function' ? rz : (s) => ry(s) * rz;
    const grid = [];
    for (let i = 0; i <= rings; i++) {
      const s = i / rings, a = ry(s), b = rzAt(s), d = bend(s), c = mid(s), x = L * (0.5 - s);
      const slope = (ry(Math.min(1, s + 0.01)) - ry(Math.max(0, s - 0.01))) / (0.02 * L);
      const row = [];
      for (let j = 0; j <= seg; j++) {
        const th = (j / seg) * TAU;
        const n = [slope, -Math.cos(th), Math.sin(th) * (a + 0.01) / (b + 0.01)];
        const l = Math.hypot(...n);
        row.push({ p: P.at([x, d[0] + c - a * Math.cos(th), d[1] + b * Math.sin(th)]), n: P.nrm(n.map((v) => v / l), x) });
      }
      grid.push(row);
    }
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < seg; j++) {
        const A = grid[i][j], B = grid[i][j + 1], C = grid[i + 1][j + 1], D = grid[i + 1][j];
        const n = [0, 1, 2].map((k) => (A.n[k] + B.n[k] + C.n[k] + D.n[k]) / 4);
        if (n[2] < -0.25) continue;
        const th = ((j + 0.5) / seg) * TAU;
        S.poly([A.p, B.p, C.p, D.p], shade(n, color((i + 0.5) / rings, th > Math.PI ? TAU - th : th)));
      }
    }
  }

// 鳍 / 翼：一组局部坐标点；可带二次曲线控制点 [x,y,z,'q']
  function fin(S, P, pts, albedo, bias = 0) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (p[3] !== 'q') { out.push(p); continue; }
      const a = out[out.length - 1], b = pts[(i + 1) % pts.length];
      for (let k = 1; k < 7; k++) {
        const u = k / 7, m = 1 - u;
        out.push([0, 1, 2].map((d) => m * m * a[d] + 2 * m * u * p[d] + u * u * b[d]));
      }
    }
    const w = out.map((p) => P.at(p));
    // Newell 法线，双面受光
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < w.length; i++) {
      const a = w[i], b = w[(i + 1) % w.length];
      nx += (a[1] - b[1]) * (a[2] + b[2]);
      ny += (a[2] - b[2]) * (a[0] + b[0]);
      nz += (a[0] - b[0]) * (a[1] + b[1]);
    }
    let l = Math.hypot(nx, ny, nz) || 1;
    if (nz < 0) l = -l;
    S.poly(w, shade([nx / l, ny / l, nz / l], albedo), bias);
  }

  const eye = (S, P, p, r) => { S.dot(P.at(p), r * P.scale * 1.5, 0.95, 1.2); S.dot(P.at([p[0], p[1], p[2] * 1.03]), r * P.scale, 0, 1.6); };
  const curve = (S, P, pts, w, v) => { for (let i = 1; i < pts.length; i++) S.line(P.at(pts[i - 1]), P.at(pts[i]), w * P.scale, v, 1.4); };

  // 任意脊线的软管（触手、海马）：pts 为世界坐标，radius(u) 为半径
  function hose(S, pts, radius, albedo) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], u = (i - 0.5) / (pts.length - 1), r = radius(u), v = albedo(u, i);
      S.line(a, b, r * 2, v * 0.62);
      S.line([a[0] - r * 0.2, a[1] - r * 0.3, a[2]], [b[0] - r * 0.2, b[1] - r * 0.3, b[2]], r * 1.15, v, 0.3);
    }
  }

  const SEA = 94;

  /* ═══════════════════════════ 水：水面、水花、水珠、气泡 ═══════════════════════════ */

  const FX = { water: true, bubbles: true, animalScale: 1 };

  function sea(ctx, t, x0 = 0, x1 = 192) {
    if (!FX.water) return;
    const env = smooth(0, 0.08, t) * (1 - smooth(0.82, 0.96, t));
    for (let k = 0; k < 9; k++) {
      const rnd = mulberry32(40 + k);
      const x = lerp(x0, x1, rnd()) + 14 * Math.sin(TAU * (t * 0.7 + rnd()));
      const len = 8 + rnd() * 22, y = SEA + 0.5 + rnd() * 4;
      ctx.fillStyle = white(env * (0.25 + 0.35 * rnd()));
      ctx.fillRect(x - len / 2, y, len, 0.9);
    }
  }

  // 出水 / 入水：拔起的水柱 + 带拖丝的水珠 + 贴水面扩散的白沫。tau 0→1
  function splash(ctx, x, tau, o = {}) {
    if (!FX.water || tau <= 0 || tau >= 1) return;
    const { power = 1, seed = 1, dir = 0, y = SEA } = o;
    const rnd = mulberry32(seed * 977 + 13);
    const rise = Math.sin(Math.PI * Math.pow(tau, 0.62));
    const w = (7 + 22 * easeOutCubic(tau)) * power, h = 25 * power * rise;
    for (let layer = 0; layer < 3; layer++) {
      const n = 22, lw = w * (1 - layer * 0.24), lh = h * (1 - layer * 0.2);
      ctx.beginPath();
      ctx.moveTo(x - lw, y + 1.5);
      for (let i = 1; i < n; i++) {
        const u = i / n;
        const jag = 0.45 + 0.75 * rnd();
        const hump = Math.pow(Math.sin(Math.PI * u), 0.8);
        ctx.lineTo(x - lw + 2 * lw * u + dir * lh * 0.55 * hump, y - lh * hump * jag * (i % 2 ? 1 : 0.62));
      }
      ctx.lineTo(x + lw, y + 1.5);
      ctx.closePath();
      ctx.fillStyle = white((0.24 + layer * 0.12) * (1 - tau * 0.75));
      ctx.fill();
    }
    const count = Math.round(70 * power);
    for (let i = 0; i < count; i++) {
      const vx = (rnd() - 0.5) * 62 * power + dir * 26 * power * rnd();
      const vy = -(22 + 78 * rnd() * rnd()) * power;
      const g = 110 * power;
      const at = (u) => [x + (rnd.ox || 0) + vx * u, y + vy * u + g * u * u];
      const p = at(tau), q = at(Math.max(0, tau - 0.035));
      if (p[1] > y + 2) continue;
      ctx.beginPath();
      ctx.moveTo(q[0], q[1]);
      ctx.lineTo(p[0], p[1]);
      ctx.lineCap = 'round';
      ctx.lineWidth = (0.6 + 1.5 * rnd() * rnd()) * Math.min(1.3, power + 0.3);
      ctx.strokeStyle = white((0.55 + 0.45 * rnd()) * (1 - smooth(0.6, 1, tau)));
      ctx.stroke();
    }
    for (let i = 0; i < 26; i++) {
      const off = (rnd() - 0.5) * 2 * w * 1.5;
      ctx.fillStyle = white(0.65 * (1 - tau) * rnd());
      ctx.fillRect(x + off, y + rnd() * 3.2 - 0.6, 1.5 + rnd() * 4.5, 0.9);
    }
  }

  // 找出轨迹穿过水面的时刻，在那里自动溅起水花
  function splashes(ctx, path, t, o = {}) {
    const { power = 1, seed = 3, life = 0.2 } = o;
    let prev = path(0), k = 0;
    for (let i = 1; i <= 160; i++) {
      const u = i / 160, p = path(u);
      if ((prev.y - SEA) * (p.y - SEA) < 0) {
        const entering = p.y > SEA;
        splash(ctx, p.x, (t - u + 0.012) / life, { power: power * (entering ? 1.12 : 0.9), seed: seed + k, dir: Math.sign(p.x - prev.x) * (entering ? 0.5 : -0.2) });
        k++;
      }
      prev = p;
    }
  }

  // 离水时从身上甩落的水珠
  function shed(ctx, path, t, o = {}) {
    if (!FX.water) return;
    const { seed = 9, count = 46, span = 0.13 } = o;
    const rnd = mulberry32(seed);
    for (let i = 0; i < count; i++) {
      const lag = ((rnd() + t * 2.3) % 1) * span;
      const p = path(clamp(t - lag, 0, 1));
      const k = lag / span;
      const px = p.x + (rnd() - 0.5) * (8 + 14 * k), py = p.y + (rnd() - 0.3) * 8 + 22 * k * k;
      if (py > SEA || p.y > SEA - 3 || k < 0.15) continue;
      ctx.fillStyle = white(0.9 * (1 - k));
      ctx.beginPath();
      ctx.arc(px, py, 0.35 + rnd() * 0.75, 0, TAU);
      ctx.fill();
    }
  }

  function bubbles(ctx, t, x, y, o = {}) {
    if (!FX.bubbles) return;
    const { n = 10, seed = 5, rise = 34, spread = 14, alpha = 0.8 } = o;
    const rnd = mulberry32(seed);
    for (let i = 0; i < n; i++) {
      const ph = (rnd() + t * (1.6 + rnd())) % 1;
      const bx = x + (rnd() - 0.5) * spread + 2.4 * Math.sin(ph * 9 + i), by = y - ph * rise;
      ctx.strokeStyle = white(alpha * Math.sin(Math.PI * ph));
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.arc(bx, by, 0.6 + rnd() * 1.4 * ph, 0, TAU);
      ctx.stroke();
    }
  }

  // 只画水面以上的部分
  function above(ctx, fn) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-20, -40, 232, SEA + 41);
    ctx.clip();
    fn();
    ctx.restore();
  }

  // 抛物线跃起：返回位置和切线角
  function leap(x0, x1, height, depth = 14) {
    return (u) => {
      const x = lerp(x0, x1, u), y = SEA + depth - (height + depth) * 4 * u * (1 - u);
      return { x, y, angle: Math.atan2(-(height + depth) * 4 * (1 - 2 * u), x1 - x0) };
    };
  }
  // 时间窗：把全局 t 映射到某个角色自己的进度
  const win = (t, a, b) => (t - a) / (b - a);
  const live = (u) => u > 0 && u < 1;

  // 出水时被身体带起的水幕：沿刚飞过的轨迹拉起，再受重力垮下
  function curtain(ctx, path, u, o = {}) {
    if (!FX.water || u <= 0 || u >= 1) return;
    const { seed = 4, width = 9 } = o;
    let exit = null;
    for (let i = 0; i <= 50; i++) if (path(i / 50).y < SEA) { exit = i / 50; break; }
    if (exit === null) return;
    const age = u - exit;
    if (age <= 0 || age > 0.42) return;
    const top = [], end = Math.min(u - 0.04, exit + 0.24);
    const rnd = mulberry32(seed);
    for (let i = 0; i <= 12; i++) {
      const v = lerp(exit, Math.max(exit, end), i / 12), p = path(v), fall = 420 * (u - v) * (u - v);
      top.push([p.x + (rnd() - 0.5) * 5, Math.min(SEA, p.y + fall + rnd() * 5)]);
    }
    const fade = 1 - age / 0.42;
    ctx.beginPath();
    ctx.moveTo(top[0][0] - width, SEA + 1);
    for (const p of top) ctx.lineTo(p[0], p[1]);
    ctx.lineTo(top[12][0] + width * 0.4, SEA + 1);
    ctx.closePath();
    ctx.fillStyle = white(0.3 * fade);
    ctx.fill();
    for (const p of top) {
      for (let j = 0; j < 4; j++) {
        const y = lerp(p[1], SEA, rnd());
        ctx.fillStyle = white(0.8 * fade * rnd());
        ctx.fillRect(p[0] + (rnd() - 0.5) * 9, y, 0.8, 1.5 + rnd() * 4);
      }
    }
  }

  // 沿任意轨迹游动时的朝向
  function heading(path, u) {
    const a = path(u - 0.004), b = path(u + 0.004);
    const dx = b.x - a.x, dy = b.y - a.y, dz = (b.z || 0) - (a.z || 0);
    return { yaw: Math.atan2(dz, dx), pitch: Math.atan2(dy, Math.hypot(dx, dz)) };
  }
  // 经过若干关键点的平滑 3D 轨迹
  function route(pts) {
    return (u) => {
      const n = pts.length - 1, f = clamp(u, -0.05, 1.05) * n, i = clamp(Math.floor(f), 0, n - 1), v = f - i;
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
      const c = [0, 1, 2].map((d) => 0.5 * (2 * p1[d] + (p2[d] - p0[d]) * v + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * v * v + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * v * v * v));
      return { x: c[0], y: c[1], z: c[2] };
    };
  }

  // 身体在一次跃起中的姿态：出水猛甩尾 → 顶点弓背舒展 → 低头入水
  const archAt = profile([[0, 0.0005], [0.18, 0.007], [0.45, 0.019], [0.7, 0.015], [0.9, 0.005], [1, 0.0005]]);
  // 时间重映射：出水入水快、顶点滞空
  const hang = (u) => u + 0.065 * Math.sin(TAU * u);

  // 跃出水面的通用舞步
  function jumper(ctx, S, t, cfg) {
    const { a, b, path, model, scale = 1, z = 0, yaw = 0.22, roll = -0.12, power = 1, seed = 1, twist = () => 0, extra = 0, len = 68, fish = false, arch = 1, turn = 0.55 } = cfg;
    const u = win(t, a, b);
    const onT = (w) => { const p = path(hang(clamp(win(w, a, b), 0, 1))); return { x: p.x, y: p.y, angle: p.angle }; };
    if (scale > 0.6) curtain(ctx, (v) => path(hang(v)), u, { seed: seed * 3, width: 11 * scale });
    if (live(u)) {
      const v = hang(u), p = path(v);
      const forward = Math.cos(p.angle) >= 0;
      const pitch = forward ? p.angle : Math.PI - p.angle;
      const thrust = 1 - smooth(0.12, 0.42, u), entry = smooth(0.7, 0.95, u);
      const beat = 1.6 + 6.5 * thrust + 3.5 * entry;
      const flex = { L: len, k: archAt(u) * arch * (68 / len), phase: u * 30 + seed, amp: beat * (len / 68) * (fish ? 0.45 : 1), side: fish ? beat * 1.25 * (len / 68) : 0 };
      above(ctx, () => {
        model(S, pose({ x: p.x, y: p.y, z, scale, flex, yaw: (forward ? 0 : Math.PI) + yaw + turn * Math.cos(Math.PI * u) * (forward ? 1 : -1), pitch: pitch + extra + (fish ? 0.09 * Math.sin(u * 34) * (thrust + 0.25) : 0), roll: roll + twist(u) + 0.22 * Math.sin(u * 7 + seed) }), u);
        S.flush(ctx);
      });
    }
    const sp = (w) => (w <= a || w >= b ? { x: path(w <= a ? 0 : 1).x, y: SEA + 1 } : onT(w));
    splashes(ctx, sp, t, { power, seed: seed * 10, life: Math.min(0.22, 0.99 - b + 0.08) });
    shed(ctx, onT, t, { seed: seed * 7, count: Math.round(56 * power) });
  }

  // 水下巡游的通用舞步
  function swimmer(S, t, a, b, path, model, o = {}) {
    const u = win(t, a, b);
    if (!live(u)) return;
    const p = path(u), h = heading(path, u);
    const flex = o.flex ? o.flex(u) : null;
    model(S, pose({ flex, x: p.x, y: p.y, z: p.z, yaw: h.yaw, pitch: h.pitch + (o.pitch || 0), roll: (o.roll ? o.roll(u) : -0.15) * (o.back ? Math.cos(h.yaw) : 1), scale: o.scale || 1 }), u);
  }

  /* 主题包：海洋。换主题 = 照这个结构另写一个 packs/xxx.js（见 packs/starter.js） */

  /* ═══════════════════════════ 生物模型 ═══════════════════════════ */

  /* 海豚：细长吻突 + 额隆 + 镰形背鳍 + 极细尾柄 + 水平尾叶 */
  const DOLPHIN_R = profile([[0, 0.55], [0.05, 1.15], [0.12, 1.5], [0.155, 3.7], [0.22, 5.9], [0.34, 7.3], [0.47, 6.9], [0.62, 5.1], [0.76, 3.0], [0.88, 1.55], [1, 1.0]]);
  function dolphin(S, P, ph, amp = 3.4) {
    const L = 68, X = (s) => L * (0.5 - s);
    const bend = (s) => [amp * Math.sin(ph - s * 2.6) * s * s, 0];
    const Y = (s) => bend(s)[0];
    body(S, P, {
      L, ry: DOLPHIN_R, rz: 0.72, bend,
      mid: (s) => (s < 0.15 ? 1.6 : 1.6 * (1 - smooth(0.15, 0.3, s))),
      color: (s, th) => (th < 1.25 + 0.35 * Math.sin(s * 7) ? 0.8 : th < 2.15 ? 1 : 0.5),
    });
    fin(S, P, [[X(0.4), Y(0.4) - 6.4, 0], [X(0.47), Y(0.47) - 13, 0, 'q'], [X(0.63), Y(0.6) - 16.5, 0], [X(0.57), Y(0.57) - 11, 0, 'q'], [X(0.59), Y(0.59) - 5.2, 0]], 0.95);
    for (const k of [1, -1]) {
      fin(S, P, [[X(0.27), 3.6, 4.2 * k], [X(0.38), 9, 7.5 * k, 'q'], [X(0.49), 14.5, 9.5 * k], [X(0.42), 9.5, 7 * k, 'q'], [X(0.36), 4.8, 4.4 * k]], 0.82, k * 2);
      const e = Y(1), tilt = Math.cos(ph - 2.6) * amp * 0.9;
      fin(S, P, [[X(0.94), e, 0], [X(1.04), e + tilt * 0.4, 7 * k, 'q'], [X(1.17), e + tilt - 1.5, 12.5 * k], [X(1.08), e + tilt * 0.6, 4 * k, 'q'], [X(1.07), e + tilt * 0.5, 0]], 0.9);
    }
    eye(S, P, [X(0.19), 0.3, DOLPHIN_R(0.19) * 0.72], 0.8);
    curve(S, P, [[X(0.01), 1.9, 0.5], [X(0.1), 2.5, 1.4], [X(0.19), 3.2, 3.8]], 0.55, 0.12);
  }

  /* 虎鲸：圆钝的头、高耸背鳍、桨状胸鳍，黑背白腹 + 眼斑 + 鞍斑 */
  const ORCA_R = profile([[0, 1.2], [0.05, 5.0], [0.13, 7.8], [0.27, 10.6], [0.4, 11.2], [0.55, 9.6], [0.7, 6.4], [0.83, 3.4], [0.93, 2.0], [1, 1.5]]);
  function orca(S, P, ph, amp = 3) {
    const L = 76, X = (s) => L * (0.5 - s);
    const bend = (s) => [amp * Math.sin(ph - s * 2.4) * s * s, 0];
    const Y = (s) => bend(s)[0];
    body(S, P, {
      L, ry: ORCA_R, rz: 0.78, bend, seg: 26, rings: 44,
      color: (s, th) => {
        if (s > 0.11 && s < 0.23 && th > 0.8 && th < 1.4) return 1;
        const belly = s < 0.5 ? 2.15 : s < 0.78 ? 2.15 - 0.95 * Math.sin((s - 0.5) / 0.28 * Math.PI) : 2.5;
        if (th > belly && s < 0.9) return 1;
        if (s > 0.55 && s < 0.68 && th < 0.75) return 0.78;
        return 0.4;
      },
    });
    fin(S, P, [[X(0.34), Y(0.34) - 9.8, 0], [X(0.42), Y(0.42) - 22, 0, 'q'], [X(0.53), Y(0.5) - 31, 0], [X(0.5), Y(0.5) - 20, 0, 'q'], [X(0.57), Y(0.57) - 8.2, 0]], 0.56);
    for (const k of [1, -1]) {
      fin(S, P, [[X(0.24), 6, 6.5 * k], [X(0.27), 18, 14 * k, 'q'], [X(0.42), 20, 15 * k], [X(0.46), 16, 11 * k, 'q'], [X(0.35), 7, 7 * k]], 0.55, k * 2);
      const e = Y(1), tilt = Math.cos(ph - 2.4) * amp * 0.9;
      fin(S, P, [[X(0.94), e, 0], [X(1.03), e + tilt * 0.4, 10 * k, 'q'], [X(1.18), e + tilt - 2, 17 * k], [X(1.11), e + tilt * 0.6, 6 * k, 'q'], [X(1.08), e + tilt * 0.5, 0]], 0.62);
    }
    eye(S, P, [X(0.11), 0.5, ORCA_R(0.11) * 0.76], 0.85);
  }

  /* 鲨鱼：尖吻、三角背鳍、长胸鳍、上长下短的歪尾，左右摆尾 */
  const SHARK_R = profile([[0, 0.4], [0.05, 2.6], [0.14, 5.6], [0.28, 8.6], [0.4, 9], [0.56, 7.2], [0.72, 4.6], [0.86, 2.3], [1, 1.3]]);
  function shark(S, P, ph, amp = 4.2, jaw = 0) {
    const L = 76, X = (s) => L * (0.5 - s);
    const bend = (s) => [0, amp * Math.sin(ph - s * 3) * s * s];
    const Z = (s) => bend(s)[1];
    body(S, P, {
      L, ry: SHARK_R, rz: 0.72, bend, seg: 20,
      color: (s, th) => (th > 1.85 + 0.25 * Math.sin(s * 23) * (s < 0.7 ? 1 : 0) ? 1 : 0.6),
    });
    fin(S, P, [[X(0.33), -8.4, Z(0.33)], [X(0.41), -17, Z(0.4), 'q'], [X(0.52), -23, Z(0.5)], [X(0.49), -14, Z(0.5), 'q'], [X(0.54), -7, Z(0.54)]], 0.72);
    fin(S, P, [[X(0.77), -3.6, Z(0.77)], [X(0.84), -8, Z(0.83)], [X(0.85), -2.6, Z(0.85)]], 0.7);
    for (const k of [1, -1]) fin(S, P, [[X(0.28), 5.5, 5 * k], [X(0.39), 13, 12 * k, 'q'], [X(0.53), 19, 17 * k], [X(0.45), 12, 10 * k, 'q'], [X(0.4), 6.5, 5.5 * k]], 0.66, k * 2);
    const z1 = Z(1), z2 = Z(1) * 1.45;
    fin(S, P, [[X(0.94), -1.4, Z(0.94)], [X(1.04), -10, z1, 'q'], [X(1.2), -20, z2], [X(1.12), -7, z1, 'q'], [X(1.06), 0, z1], [X(1.1), 6, z1, 'q'], [X(1.13), 13, z2], [X(1.02), 7, z1, 'q'], [X(0.94), 1.4, Z(0.94)]], 0.74);
    if (jaw > 0.05) {
      fin(S, P, [[X(0.06), 2.4, SHARK_R(0.06) * 0.8], [X(0.19), 3 + 5 * jaw, SHARK_R(0.19) * 0.8], [X(0.2), 2.8, SHARK_R(0.2) * 0.85]], 0.04, 6);
      for (let i = 0; i < 5; i++) fin(S, P, [[X(0.075 + i * 0.023), 2.6 + i * 0.1, 7], [X(0.087 + i * 0.023), 4.8 + i * 0.3 * jaw, 7], [X(0.098 + i * 0.023), 2.7 + i * 0.1, 7]], 1.3, 9);
    } else curve(S, P, [[X(0.05), 2.4, 2], [X(0.13), 4, 4.2], [X(0.19), 3.6, 5.6]], 0.7, 0.08);
    for (let i = 0; i < 4; i++) { const s = 0.235 + i * 0.024, z = SHARK_R(s) * 0.73; curve(S, P, [[X(s), -2.5, z], [X(s + 0.008), 0.5, z + 0.3], [X(s), 3.4, z - 0.4]], 0.65, 0.1); }
    eye(S, P, [X(0.09), -0.9, SHARK_R(0.09) * 0.73], 0.85);
  }

  /* 海龟：拱起的甲壳 + 盾片，翼状前鳍划水，宽桨状后鳍 */
  function turtle(S, P, ph) {
    const R = profile([[0, 2], [0.12, 6], [0.4, 9], [0.7, 7.6], [0.9, 4.6], [1, 1.4]]);
    const W = profile([[0, 6], [0.12, 14.5], [0.4, 19.5], [0.66, 17], [0.88, 9], [1, 2]]);
    const stroke = Math.sin(ph), sweep = Math.cos(ph);
    for (const k of [1, -1]) {
      // 前鳍：宽大的翼，根部在甲壳前缘，划水时上下扇 + 前后掠
      const lift = (d) => -d * 0.55 * stroke, back = (d) => -d * 0.32 * (1 - sweep);
      const Q = (x, d, q) => [x + back(d), 2 + lift(d), k * (11 + d), q];
      fin(S, P, [Q(19, 0), Q(24, 17, 'q'), Q(6, 34), Q(-1, 40, 'q'), Q(-4, 34), Q(1, 20, 'q'), Q(4, 0)], 0.84, k * 3);
      // 后鳍：短而宽的桨
      const r = 0.3 * Math.sin(ph - 1.6);
      const B = (x, d, q) => [x, 3 - d * r * 0.5, k * (10 + d), q];
      fin(S, P, [B(-14, 0), B(-19, 13, 'q'), B(-30, 17), B(-38, 17, 'q'), B(-34, 9), B(-28, 2, 'q'), B(-23, -1)], 0.8, k);
    }
    fin(S, P, [[-25, 2, -3], [-36, 3, 0], [-25, 2, 3]], 0.8);
    body(S, P, {
      L: 56, ry: R, rz: W, seg: 40, rings: 34, mid: (s) => -1.2 * Math.sin(Math.PI * s),
      color: (s, th) => {
        const a = th; // 0 背脊 → π 腹甲
        if (a > 1.62) return 1;
        if (a > 1.4) return 0.98;
        if (s < 0.07 || s > 0.93 || a > 1.18) return (s * 17) % 1 < 0.17 ? 0.28 : 0.86;
        const central = a < 0.5;
        const u = s * 4.6 + (central ? 0 : 0.5);
        const f = u % 1, edge = Math.min(f, 1 - f) * 2;
        const seam = Math.abs(a - 0.5 - 0.09 * (1 - Math.min(1, Math.abs((s * 4.6) % 1 - 0.5) * 3))) < 0.085 || edge < 0.17;
        return seam ? 0.25 : 0.6 + 0.35 * edge;
      },
    });
    const nod = 0.8 * Math.sin(ph - 0.6);
    hose(S, [P.at([22, 2, 0]), P.at([30, 0.5 + nod * 0.5, 0]), P.at([35, nod, 0])], () => 5.4 * P.scale, () => 0.82);
    body(S, pose3(P, [39.5, nod, 0]), { L: 17, ry: profile([[0, 1], [0.15, 3.6], [0.45, 5.8], [0.8, 4.8], [1, 3.6]]), rz: 0.92, rings: 12, color: (s, th) => (((s * 4) % 1 < 0.2 && th < 1.4) ? 0.42 : th > 2 ? 1 : 0.82) });
    eye(S, P, [42.5, nod - 1.8, 5], 1.05);
    curve(S, P, [[47.6, nod + 1.2, 1.5], [44, nod + 2.6, 4], [41, nod + 2.2, 5.2]], 0.55, 0.15);
  }
  // 子部件：在父坐标系里平移
  const pose3 = (P, o) => ({ rot: P.rot, nrm: P.nrm, scale: P.scale, at: (p) => P.at([p[0] + o[0], p[1] + o[1], p[2] + o[2]]) });

  /* 蝠鲼：整张翼面由中心向翼尖传递波动 */
  function manta(S, P, ph, amp = 11) {
    const half = 44, NZ = 24, NX = 6;
    const front30 = profile([[0, 47], [0.18, 46], [0.5, 38], [0.8, 28], [1, 19]]), lead = (a) => front30(a) - 30;
    const back30 = profile([[0, 12], [0.18, 16], [0.5, 22], [0.8, 21], [1, 18]]), trail = (a) => back30(a) - 30;
    const rows = [];
    for (let i = -NZ; i <= NZ; i++) {
      const w = i / NZ, a = Math.abs(w), x1 = lead(a) + (a > 0.99 ? 0 : 0.5), x0 = Math.min(trail(a), x1 - 0.3);
      const row = [];
      for (let j = 0; j <= NX; j++) {
        const c = j / NX, x = lerp(x1, x0, c);
        const wave = -amp * Math.sin(ph - a * 1.8 - c * 0.7) * Math.pow(a, 1.45);
        const hump = 5.5 * Math.pow(Math.max(0, 1 - a * 2.6), 0.8) * Math.sin(Math.PI * (0.12 + 0.8 * c));
        row.push({ x, z: w * half, wave, hump });
      }
      rows.push(row);
    }
    const up = P.rot([0, -1, 0]);
    const top = up[2] >= 0; // 看到的是背面还是腹面
    const n = top ? up : up.map((v) => -v);
    for (let i = 0; i < 2 * NZ; i++) {
      for (let j = 0; j < NX; j++) {
        const q = [rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]];
        const w = q.map((v) => P.at([v.x, v.wave - (top ? v.hump : -v.hump * 0.4), v.z]));
        const a = Math.abs((i + 0.5) / NZ - 1), c = (j + 0.5) / NX;
        let albedo;
        if (top) albedo = a > 0.14 && a < 0.5 && c > 0.12 && c < 0.45 - a * 0.3 ? 1.15 : 0.62 + 0.2 * (1 - a);
        else albedo = a > 0.72 || c > 0.86 ? 0.55 : 1.15;
        const slope = (q[0].wave - q[1].wave) / (half / NZ);
        S.poly(w, shade(n, albedo) * clamp(1 + slope * 0.28 * (top ? 1 : -1), 0.6, 1.3));
      }
    }
    if (!top) for (const k of [1, -1]) for (let g = 0; g < 4; g++) curve(S, P, [[8 - g * 4, 0.8, 3 * k], [7 - g * 4, 0.8, 9 * k]], 0.8, 0.12);
    for (const k of [1, -1]) {
      fin(S, P, [[15, -1, 4.5 * k], [24, 0, 7 * k, 'q'], [27, 3, 4.5 * k], [22, 1, 4 * k, 'q'], [16, 0, 2.5 * k]], 0.95, 2);
      eye(S, P, [13, 0, 8.6 * k], 0.8);
    }
    const tail = [];
    for (let i = 0; i <= 16; i++) { const s = i / 16; tail.push(P.at([-16 - 46 * s, 6 * s * Math.sin(ph * 0.7 - s * 4), 3 * s * Math.sin(ph * 0.5 - s * 3)])); }
    hose(S, tail, (u) => (1.6 * (1 - u) + 0.3) * P.scale, () => 0.85);
  }

  /* 小鱼：纺锤身、深叉尾、背鳍臀鳍、亮色侧线 */
  const FISH_R = profile([[0, 0.3], [0.14, 2.1], [0.34, 3.1], [0.6, 2.3], [0.85, 0.85], [1, 0.6]]);
  function smallFish(S, P, ph) {
    const bend = (s) => [0, 1.8 * Math.sin(ph - s * 3.2) * s * s];
    body(S, P, { L: 17, ry: FISH_R, rz: 0.55, bend, rings: 8, seg: 10, color: (s, th) => (th < 1.1 ? 0.7 : th < 1.75 ? 1.25 : 0.85) });
    const z = bend(1)[1];
    fin(S, P, [[-7.6, 0, z], [-13.5, -4.8, z * 1.8], [-10.8, 0, z * 1.3], [-13.5, 4.8, z * 1.8]], 0.95);
    fin(S, P, [[1.5, -2.8, 0], [-2.5, -5.4, 0], [-3.5, -2.4, 0]], 0.75);
    eye(S, P, [5.6, -0.4, 1.3], 0.55);
  }

  /* 旗鱼：长吻、巨大的帆状背鳍、新月尾 */
  function sailfish(S, P, ph, sail = 1) {
    const R = profile([[0, 0.45], [0.16, 0.9], [0.23, 3.2], [0.36, 6.4], [0.52, 6], [0.7, 4], [0.86, 1.7], [1, 0.9]]);
    const L = 88, X = (s) => L * (0.5 - s), bend = (s) => [0, 3.6 * Math.sin(ph - s * 3) * s * s], Z = (s) => bend(s)[1];
    body(S, P, { L, ry: R, rz: 0.55, bend, color: (s, th) => (th > 1.8 ? 1 : s > 0.3 && s < 0.82 && (s * 19) % 1 < 0.3 ? 0.98 : 0.55) });
    const h = (v) => -5 - v * sail;
    const top = [[X(0.27), -4.5, 0], [X(0.3), h(15), 0], [X(0.38), h(17), 0], [X(0.46), h(22), 0], [X(0.55), h(21), 0], [X(0.65), h(12), 0], [X(0.74), -3.4, Z(0.74)]];
    fin(S, P, [...top, [X(0.6), -5, 0], [X(0.42), -5.5, 0]], 0.5);
    for (let i = 1; i < 6; i++) curve(S, P, [[X(0.3 + i * 0.07), -5.5, 0.4], top[i]], 0.55, 0.95);
    for (const k of [1, -1]) fin(S, P, [[X(0.33), 4, 3 * k], [X(0.5), 12, 6 * k], [X(0.4), 4.5, 3.2 * k]], 0.8, k);
    fin(S, P, [[X(0.33), 5.5, 0], [X(0.58), 17, 0], [X(0.4), 5.6, 0]], 0.9);
    const z = Z(1) * 1.3;
    fin(S, P, [[X(0.97), 0, Z(0.97)], [X(1.03), -7, Z(1), 'q'], [X(1.17), -16, z], [X(1.05), -4, z, 'q'], [X(1.04), 0, Z(1)], [X(1.05), 4, z, 'q'], [X(1.17), 15, z], [X(1.03), 7, Z(1), 'q']], 0.9);
    eye(S, P, [X(0.25), -0.8, 2.4], 0.85);
  }

  /* 飞鱼：展开的大胸鳍像翅膀 */
  function flyingFish(S, P, ph, open = 1) {
    body(S, P, { L: 30, ry: profile([[0, 0.3], [0.18, 2.3], [0.42, 3.1], [0.75, 1.8], [1, 0.7]]), rz: 0.7, rings: 10, seg: 10, color: (s, th) => (th < 1.3 ? 0.68 : 1.05) });
    const beat = 0.12 * Math.sin(ph * 3);
    for (const k of [1, -1]) {
      const w = (x, d) => [x - (1 - open) * d * 0.7, -0.5 - d * (0.42 + beat), k * (2 + d * open)];
      fin(S, P, [w(7, 0), w(5, 10), w(-4, 22), w(-7, 17), w(-6, 8), w(-1, 0)], k > 0 ? 1.0 : 0.7, k * 3);
      for (const e of [w(-4, 22), w(-7, 16), w(-6, 9)]) curve(S, P, [w(5, 0), e], 0.45, 0.35);
      fin(S, P, [[-5, 1.5, k * 1.6], [-10, 3, k * 9 * open], [-9, 1.8, k * 2]], 0.8, k);
    }
    fin(S, P, [[-14, -0.5, 0], [-20, -6, 0], [-17.5, 0, 0], [-23, 9, 0], [-14, 1.2, 0]], 0.9);
    eye(S, P, [10.5, -0.6, 1.8], 0.8);
  }

  /* 企鹅：鱼雷身、黑背白肚、桨状翅膀、橙喙（这里用亮度表现） */
  function penguin(S, P, ph, flap = 1) {
    const R = profile([[0, 0.7], [0.1, 1.5], [0.15, 4.6], [0.27, 5], [0.33, 4.7], [0.55, 8.4], [0.74, 7.6], [0.9, 4], [1, 1]]);
    const L = 42;
    body(S, P, { L, ry: R, rz: 0.88, seg: 22, color: (s, th) => (s < 0.13 ? 1.2 : s > 0.31 && th > 1.65 ? 1.15 : s > 0.17 && s < 0.3 && th > 0.8 && th < 1.25 ? 1.1 : 0.42) });
    const a = 0.75 * Math.sin(ph) * flap;
    for (const k of [1, -1]) {
      const w = (x, d, q) => [x - d * 0.45, -a * d * 0.8 + d * 0.18, k * (6.5 + d * 0.9), q];
      fin(S, P, [w(5, 0), w(4, 10, 'q'), w(-3, 18), w(-6, 14, 'q'), w(-5, 0)], 0.6, k * 3);
      fin(S, P, [[-19, 1.5, 2.5 * k], [-28, 2, 5.5 * k], [-28, 3.5, 2 * k], [-20, 3, 1 * k]], 0.85, k);
    }
    eye(S, P, [L * 0.5 - 9, -1.6, 4.6], 0.8);
  }

  /* 海马：竖直的身子、卷曲的尾、马首、背上扇动的小鳍 */
  function seahorse(S, P, ph, curl = 1) {
    const spine = [[11, -23.5], [5, -25], [1, -28], [-4, -26], [-6, -19], [-3, -13], [2, -8], [4, -1], [2, 7], [-2, 13], [-3, 20]];
    let [x, y] = spine[spine.length - 1], head = Math.PI * 0.55;
    for (let i = 1; i <= 13; i++) {
      head -= (0.12 + i * 0.034) * (curl + 0.14 * Math.sin(ph * 0.5));
      const step = 3.8 - i * 0.17;
      x += Math.cos(head) * step; y += Math.sin(head) * step;
      spine.push([x, y]);
    }
    const rad = profile([[0, 1.2], [0.05, 1.5], [0.09, 4.4], [0.14, 4], [0.2, 2.8], [0.3, 6.6], [0.37, 5.8], [0.48, 3.4], [0.7, 2], [1, 0.6]]);
    const pts = spine.map((p) => P.at([p[0], p[1], 0]));
    for (let i = 8; i < pts.length; i++) pts[i][2] += 0.01 * i;
    const flutter = (i) => 1.6 * Math.sin(ph * 6 + i * 1.3);
    fin(S, P, [[-3, -8, 0], [-10, -8 + flutter(0), 1], [-13, -3 + flutter(1), 1], [-12, 3 + flutter(2), 1], [-7, 7 + flutter(3), 1], [-1, 6, 0]], 0.55, -2);
    hose(S, pts, (u) => rad(u) * P.scale, (u, i) => (i % 2 ? 1.05 : 0.72));
    for (const [cx, cy] of [[0, -31], [-5, -29], [-8, -23]]) fin(S, P, [[cx + 3, cy + 3, 0], [cx - 1, cy - 2.5, 0], [cx + 4, cy + 1, 0]], 0.95, 1);
    eye(S, P, [0, -24.5, 3.5], 1.1);
  }

  /* 水母：3D 伞盖（边缘亮、中央透）+ 口腕 + 触手。拍动快收慢放 */
  const jellyBeat = (c) => { const f = ((c % 1) + 1) % 1; return f < 0.32 ? smooth(0, 0.32, f) : 1 - smooth(0.32, 1, f); };
  function jelly(S, x, y, z, s, clock, lean = 0, seed = 0) {
    const k = jellyBeat(clock), W = 23 * s * (1 - 0.2 * k), H = 23 * s * (0.86 + 0.3 * k);
    const P = pose({ x, y, z, pitch: lean, roll: 0.3 });
    const NR = 9, NA = 28;
    const pt = (i, j) => {
      const u = i / NR, a = (j / NA) * TAU, th = u * Math.PI * 0.55;
      const frill = i === NR ? 1.4 * s * Math.sin(a * 8 + clock * 4) - 2.2 * s * k : 0;
      return P.at([W * Math.sin(th) * Math.cos(a), -H * Math.cos(th) + H * 0.2 + frill, W * Math.sin(th) * Math.sin(a)]);
    };
    for (let i = 0; i < NR; i++) {
      for (let j = 0; j < NA; j++) {
        const a = ((j + 0.5) / NA) * TAU;
        if (Math.sin(a) < 0) continue;
        const rim = 1 - Math.abs(Math.sin(a)) * Math.sin(((i + 0.5) / NR) * Math.PI * 0.55);
        const lit = i === NR - 1 ? 1 : 0.42 + 0.55 * Math.pow(rim, 1.6) + (i < 3 && Math.cos(a) < 0 ? 0.18 : 0);
        S.poly([pt(i, j), pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j)], lit);
      }
    }
    for (let g = 0; g < 4; g++) { // 四叶生殖腺
      const a = (g / 4) * TAU + 0.5;
      S.dot(P.at([Math.cos(a) * W * 0.28, -H * 0.42, Math.sin(a) * W * 0.28]), 3.1 * s, 1, 9 * s);
    }
    const strand = (a, r, len, width, v, waves) => {
      const pts = [];
      for (let i = 0; i <= 18; i++) {
        const u = i / 18;
        const sw = Math.sin(u * waves - clock * TAU + a * 2 + seed) * 4.5 * s * u;
        pts.push(P.at([Math.cos(a) * r * W * (1 - 0.35 * u * k) + sw - Math.sin(lean) * 6 * u * u, H * 0.18 + len * s * u, Math.sin(a) * r * W * (1 - 0.3 * u) + sw * 0.4]));
      }
      for (let i = 1; i < pts.length; i++) S.line(pts[i - 1], pts[i], width(i / 18) * s, v);
    };
    for (let j = 0; j < 14; j++) strand((j / 14) * TAU, 0.95, 40 + 14 * Math.sin(j * 2.7 + seed), (u) => 1.3 - 0.8 * u, 0.7, 7);
    for (let j = 0; j < 4; j++) strand((j / 4) * TAU + 0.8, 0.22, 30 + 6 * Math.sin(j * 1.9), (u) => 1 + 4.2 * (1 - u) * (0.6 + 0.4 * Math.abs(Math.sin(u * 22))), 0.92, 9);
  }

  /* 章鱼：大外套膜 + 八条带吸盘的腕足。jet=1 时收拢成流线型喷射 */
  function octopus(S, x, y, z, s, t, jet, heading) {
    const P = pose({ x, y, z, scale: s });
    // heading: 脑袋指向的方向（0 = 向上）
    const c = Math.cos(heading), sn = Math.sin(heading);
    const W = (p) => P.at([p[0] * c - p[1] * sn, p[0] * sn + p[1] * c, p[2]]);
    const pulse = jet * 0.14 * Math.sin(t * 46);
    for (let k = 0; k < 8; k++) {
      const u = k / 7 - 0.5;
      const pts = [];
      let px = u * 20, py = 9, a = lerp(u * 3.3, u * 0.55, jet);
      for (let i = 0; i <= 22; i++) {
        const v = i / 22;
        pts.push(W([px, py, 8 * Math.cos(k * 2.4) * (1 - jet * 0.6) * v + (k % 2 ? 3 : -3)]));
        const curl = (u < 0 ? -1 : 1) * (1 - jet) * 3.6 * Math.pow(v, 2.6);
        const wave = Math.sin(v * 7 - t * 26 + k * 1.7) * lerp(0.75, 0.32, jet) * v;
        const h = a + curl * 0.8 + wave;
        px += Math.sin(h) * 2.5 * (1 + jet * 0.3); py += Math.cos(h) * 2.5 * (1 + jet * 0.3);
      }
      hose(S, pts, (v) => (3.6 * Math.pow(1 - v, 0.9) + 0.5) * s, () => 0.9);
      for (let i = 3; i < 19; i += 2) S.dot([pts[i][0] + 0.6 * s, pts[i][1] + 0.8 * s, pts[i][2] + 1.5], (1.3 - i * 0.05) * s, 0.22, 1);
    }
    const c0 = W([0, -11, 0]);
    body(S, pose({ x: c0[0], y: c0[1], z: c0[2], pitch: heading - Math.PI / 2, scale: s }), {
      L: 44, ry: profile([[0, 2], [0.08, 9], [0.28, 14.5], [0.5, 12.5], [0.68, 8.6], [0.84, 10.5], [1, 8]]), rz: (v) => 12 * Math.sin(Math.PI * (0.08 + 0.84 * v)) * (1 + pulse), rings: 30, seg: 22,
      color: (v, th) => (Math.sin(v * 31 + th * 3) * Math.sin(v * 17 - th * 5) > 0.55 ? 0.68 : 0.98),
    });
    for (const k of [-1, 1]) {
      S.dot(W([k * 8, 3, 8]), 4.6 * s, 1.0, 6);
      const e = W([k * 8.6, 3, 9]);
      S.line([e[0] - 2.4 * s, e[1], e[2]], [e[0] + 2.4 * s, e[1], e[2]], 2 * s, 0, 8);
    }
  }

  // 墨汁：几团翻滚扩散的墨云
  function inkCloud(ctx, x, y, tau) {
    if (!live(tau)) return;
    const rnd = mulberry32(88);
    for (let i = 0; i < 26; i++) {
      const a = rnd() * TAU, d = rnd() * 30 * easeOutCubic(tau);
      const r = (3 + 9 * rnd()) * (0.4 + tau);
      const cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d * 0.7;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, white(0.95 * (1 - tau * tau)));
      g.addColorStop(1, white(0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      ctx.fill();
    }
  }

  /* 座头鲸：粗壮的头、超长胸鳍、喉部褶沟、小背峰、宽大尾叶 */
  const HUMP_R = profile([[0, 1.6], [0.06, 6.2], [0.17, 10.4], [0.32, 12.4], [0.48, 10.8], [0.64, 7.2], [0.79, 3.8], [0.9, 2.1], [1, 1.6]]);
  function humpback(S, P, ph, amp = 3) {
    const L = 96, X = (s) => L * (0.5 - s), bend = (s) => [amp * Math.sin(ph - s * 2.4) * s * s, 0], Y = (s) => bend(s)[0];
    body(S, P, {
      L, ry: HUMP_R, rz: 0.8, bend, seg: 24, rings: 44,
      color: (s, th) => (th > 2.05 && s < 0.56 ? (Math.floor(th * 9) % 2 ? 1.1 : 0.55) : th > 2.4 ? 0.9 : 0.58),
    });
    fin(S, P, [[X(0.6), Y(0.6) - 7.6, 0], [X(0.66), Y(0.66) - 11.5, 0, 'q'], [X(0.71), Y(0.71) - 9, 0], [X(0.73), Y(0.73) - 4.6, 0]], 0.62);
    const row = 0.3 * Math.sin(ph * 0.6);
    for (const k of [1, -1]) fin(S, P, [[X(0.27), 7, 8 * k], [X(0.36), 19 + row * 12, 19 * k, 'q'], [X(0.6), 27 + row * 20, 27 * k], [X(0.56), 24 + row * 18, 23 * k], [X(0.52), 22 + row * 14, 20 * k, 'q'], [X(0.37), 8, 9 * k]], k > 0 ? 1.05 : 0.7, k * 3);
    // 尾叶：一整片宽大的双叶扇面（中央有缺刻），不是两根尖刺
    const e = Y(1), tilt = Math.cos(ph - 2.4) * amp;
    fin(S, P, [
      [X(0.94), e, 0],
      [X(1.02), e + tilt * 0.15, 10, 'q'], [X(1.08), e + tilt * 0.45, 22],
      [X(1.14), e + tilt * 0.9, 28],
      [X(1.20), e + tilt, 22], [X(1.18), e + tilt * 0.8, 12],
      [X(1.06), e + tilt * 0.4, 0],
      [X(1.18), e + tilt * 0.8, -12], [X(1.20), e + tilt, -22],
      [X(1.14), e + tilt * 0.9, -28],
      [X(1.08), e + tilt * 0.45, -22, 'q'], [X(1.02), e + tilt * 0.15, -10],
    ], 0.7, 2);
    for (let i = 0; i < 6; i++) { const s = 0.02 + i * 0.028; S.dot(P.at([X(s), -HUMP_R(s) * 0.86, HUMP_R(s) * 0.45]), 0.85 * P.scale, 1, 1.5); }
    curve(S, P, [[X(0.015), 1.5, 2.5], [X(0.12), 3.4, 7.4], [X(0.22), 5.4, 8.8]], 0.8, 0.1);
    eye(S, P, [X(0.23), 3.4, HUMP_R(0.23) * 0.79], 0.9);
  }

  const ACTS = {
    whale: [
      { name: '经典跃身', duration: 5700, draw(ctx, t, S) {
        sea(ctx, t);
        jumper(ctx, S, t, {
          a: 0.06, b: 0.94, path: leap(28, 150, 52, 26),
          model: (S2, P, u) => humpback(S2, P, u * 10 + 0.5, 2.4),
          len: 96, arch: 0.95, scale: 1.04, seed: 21, power: 1.15, yaw: 0.28, roll: -0.06, turn: 0.3,
          twist: (u) => -0.95 * smooth(0.16, 0.5, u) * (1 - 0.35 * smooth(0.72, 0.95, u)),
        });
      } },
      { name: '喷水扬尾', duration: 9200, draw(ctx, t, S) {
        const L = 26; // 水面抬高一些，给尾叶留出下潜的空间
        ctx.translate(0, -16);
        sea(ctx, t);
        const u = win(t, 0.02, 0.95);
        if (live(u)) {
          const dive = smooth(0.56, 0.8, u), sink = smooth(0.82, 1, u);
          const x = -50 + 190 * easeOutCubic(u * 1.05), y = SEA + 3 + 5 * smooth(0.9, 1, 1 - u) - 30 * Math.sin(Math.PI * dive) + 80 * sink + 8 * dive;
          above(ctx, () => { humpback(S, pose({ x, y, pitch: 1.45 * dive, yaw: 0.3 - 0.25 * u, scale: 0.98, flex: { L: 96, k: 0.02 * Math.sin(Math.PI * smooth(0.45, 0.75, u)), phase: u * 16, amp: 2 } }), u * 18, 2); S.flush(ctx); });
          for (const [s0, hx] of [[0.14, 30], [0.34, 30]]) { // 两次喷气
            const tau = win(u, s0, s0 + 0.18);
            if (!live(tau) || !FX.water) continue;
            const bx = x + hx, rnd = mulberry32(Math.round(s0 * 100));
            for (let i = 0; i < 110; i++) {
              const a = -Math.PI / 2 + (rnd() - 0.5) * 0.9, v = 26 + 30 * rnd(), k = easeOutCubic(tau * (0.6 + 0.4 * rnd()));
              ctx.fillStyle = white((1 - tau) * (0.4 + 0.6 * rnd()));
              ctx.beginPath();
              ctx.arc(bx + Math.cos(a) * v * k * 1.2, y - 13 + Math.sin(a) * v * k + 24 * tau * tau, 0.5 + rnd() * 1.3, 0, TAU);
              ctx.fill();
            }
          }
          splash(ctx, x + 22, win(u, 0.72, 0.98), { power: 0.8, seed: 160 });
        }
        splash(ctx, 4, win(t, 0.03, 0.3), { power: 0.7, seed: 161 });
      } },
      { name: '母子深游', duration: 10000, draw(ctx, t, S) {
        const big = route([[-110, 30, -40], [10, 52, 0], [96, 60, 20], [180, 46, 0], [310, 24, -30]]);
        const calf = route([[-130, 72, 0], [-6, 84, 30], [82, 90, 45], [172, 74, 30], [300, 50, 0]]);
        swimmer(S, t, 0, 0.97, big, (S2, P, u) => humpback(S2, P, u * 17, 4), { scale: 0.98, roll: (u) => -0.3 + 0.55 * Math.sin(u * 4), flex: (u) => ({ L: 96, k: 0.004 * Math.sin(u * 9), phase: u * 17, amp: 2.5 }) });
        swimmer(S, t, 0.04, 0.99, calf, (S2, P, u) => humpback(S2, P, u * 26, 4.5), { scale: 0.46, roll: (u) => -0.2 + 0.8 * Math.sin(u * 7) });
        S.flush(ctx);
        bubbles(ctx, t, -40 + 250 * t, 50, { n: 16, spread: 80, alpha: 0.55 * Math.sin(Math.PI * t) });
      } },
    ],

    dolphin: [
      { name: '母子连跃', duration: 7600, draw(ctx, t, S) {
        sea(ctx, t);
        const swim = (ph) => (S2, P, u) => dolphin(S2, P, ph + u * 14, 3.6);
        jumper(ctx, S, t, { a: 0.1, b: 0.44, path: leap(-22, 66, 46), model: swim(0), scale: 0.62, z: -30, seed: 2, power: 0.55 });
        jumper(ctx, S, t, { a: 0.46, b: 0.8, path: leap(112, 214, 50), model: swim(1), scale: 0.62, z: -30, seed: 3, power: 0.55 });
        jumper(ctx, S, t, { a: 0.03, b: 0.39, path: leap(-20, 96, 68), model: swim(2), scale: 1.05, seed: 4, power: 0.85 });
        jumper(ctx, S, t, { a: 0.43, b: 0.8, path: leap(100, 220, 62), model: swim(3), scale: 1.05, seed: 5, power: 1 });
      } },
      { name: '空中旋体', duration: 6600, draw(ctx, t, S) {
        sea(ctx, t);
        jumper(ctx, S, t, { a: 0.07, b: 0.72, path: leap(46, 146, 74, 34), model: (S2, P, u) => dolphin(S2, P, u * 20, 2.6), scale: 1.2, seed: 6, power: 1.15, twist: (u) => TAU * 2 * smooth(0.22, 0.8, u) });
      } },
      { name: '结伴游过', duration: 7400, draw(ctx, t, S) {
        const lane = (dy, z, lag) => route([[-96, 62 + dy, z - 30], [30, 40 + dy, z], [100, 66 + dy, z + 25], [170, 44 + dy, z], [280, 30 + dy, z - 20]]);
        [[-16, -55, 0.1, 0.72], [22, -20, 0.04, 0.88], [2, 18, 0, 1.08]].forEach(([dy, z, lag, sc], i) => {
          swimmer(S, t, lag, lag + 0.86, lane(dy, z, lag), (S2, P, u) => dolphin(S2, P, u * 34 + i * 2, 3.8), { scale: sc, roll: (u) => -0.2 + 0.5 * Math.sin(u * 7 + i) });
        });
        S.flush(ctx);
        bubbles(ctx, t, -20 + 210 * t, 62, { n: 14, spread: 70, alpha: 0.6 * smooth(0, 0.1, t) * (1 - smooth(0.7, 0.9, t)) });
      } },
    ],

    orca: [
      { name: '腾空侧摔', duration: 7400, draw(ctx, t, S) {
        sea(ctx, t);
        jumper(ctx, S, t, { a: 0.08, b: 0.62, path: leap(34, 156, 56, 34), model: (S2, P, u) => orca(S2, P, u * 9, 2.4), len: 76, arch: 0.85, scale: 1.12, seed: 11, power: 1.35, roll: -0.15, twist: (u) => -1.9 * smooth(0.4, 0.82, u) });
        splash(ctx, 143, win(t, 0.57, 0.93), { power: 1.55, seed: 12 });
        splash(ctx, 118, win(t, 0.59, 0.9), { power: 0.9, seed: 13 });
      } },
      { name: '浮窥', duration: 7200, draw(ctx, t, S) {
        sea(ctx, t);
        // 斜向冲出水面，在空中侧身打一个带倾角的滚转看四周，再沿抛物线斜插入水
        jumper(ctx, S, t, {
          a: 0.06, b: 0.86, path: leap(34, 160, 46, 30),
          model: (S2, P, u) => orca(S2, P, u * 8 + 3, 1.9),
          len: 76, arch: 0.62, scale: 1.1, seed: 17, power: 1.0, yaw: -0.3, roll: -0.08, turn: 0.42,
          twist: (u) => 1.25 * smooth(0.24, 0.52, u) * (1 - smooth(0.62, 0.86, u)),
        });
      } },
      { name: '家族出游', duration: 7800, draw(ctx, t, S) {
        sea(ctx, t);
        const run = (lag, sc, z, seed) => {
          for (let i = 0; i < 2; i++) {
            const a = lag + i * 0.36;
            jumper(ctx, S, t, { a, b: a + 0.33, path: leap(-52 + i * 130, 96 + i * 150, 30 * sc + 8, 26), model: (S2, P, u) => orca(S2, P, u * 7 + seed, 2), len: 76, arch: 0.85, scale: sc, z, seed: seed + i, power: 0.75 * sc });
          }
        };
        run(0.18, 0.48, -55, 21);
        run(0.09, 0.66, -20, 31);
        run(0.01, 0.94, 8, 41);
      } },
    ],

    shark: [
      { name: '深海突袭', duration: 6800, draw(ctx, t, S) {
        sea(ctx, t);
        const u = win(t, 0.16, 0.74);
        const path = (v) => ({ x: lerp(70, 132, v), y: SEA + 48 - 236 * v * (1 - v) - 4 * v, angle: Math.atan2(-236 * (1 - 2 * v) - 4, 62) });
        for (let i = 0; i < 9; i++) { // 猎物惊散
          const k = win(t, 0.1 + i * 0.008, 0.55 + i * 0.008);
          if (!live(k)) continue;
          const a = -Math.PI * (0.08 + 0.105 * i);
          smallFish(S, pose({ x: 98 + Math.cos(a) * 110 * k, y: SEA - 8 + Math.sin(a) * 70 * k + 60 * k * k, pitch: Math.atan2(Math.sin(a) * 70 + 120 * k, Math.abs(Math.cos(a)) * 110), yaw: Math.cos(a) < 0 ? Math.PI : 0, scale: 0.55, z: 20 }), k * 30 + i);
        }
        above(ctx, () => S.flush(ctx));
        jumper(ctx, S, t, { a: 0.16, b: 0.74, path, model: (S2, P, v) => shark(S2, P, v * 16, 3.4, smooth(0.12, 0.35, v) * (1 - smooth(0.55, 0.8, v))), len: 76, fish: true, arch: 0.6, scale: 1.1, seed: 51, power: 1.35, twist: (v) => -1.1 * smooth(0.45, 0.9, v) });
      } },
      { name: '鳍影巡弋', duration: 8000, draw(ctx, t, S) {
        ctx.translate(0, -24); // 这一场的水面抬到画面中下部，背鳍才看得清
        sea(ctx, t);
        const u = win(t, 0.02, 0.94);
        if (!live(u)) return;
        const x = -44 + 280 * u, sink = smooth(0.55, 0.85, u);
        const P = pose({ x, y: SEA + 9 + 30 * sink, yaw: 0.2 * Math.sin(u * 16), pitch: 0.35 * sink, scale: 1.15 });
        ctx.globalAlpha = 0.34;
        shark(S, P, u * 30, 4); S.flush(ctx);
        ctx.globalAlpha = 1;
        above(ctx, () => { shark(S, P, u * 30, 4); S.flush(ctx); });
        const wake = 1 - sink;
        for (let i = 0; i < 26; i++) {
          const back = i * 3.4;
          ctx.fillStyle = white(wake * (0.75 - i * 0.027));
          ctx.fillRect(x - back - 2, SEA - 1.5 - i * 0.22 * (i % 2 ? 1 : -0.3), 4.5, 1);
        }
      } },
      { name: '迎面掠过', duration: 7200, draw(ctx, t, S) {
        const path = route([[-80, 34, -110], [40, 46, -90], [128, 56, -20], [104, 60, 60], [20, 52, 55], [-110, 40, 40]]);
        swimmer(S, t, 0.01, 0.95, path, (S2, P, u) => shark(S2, P, u * 36, 5, 0), { scale: 1.12 });
        S.flush(ctx);
        bubbles(ctx, t, 96, 90, { n: 12, spread: 120, alpha: 0.5 * Math.sin(Math.PI * t) });
      } },
    ],

    turtle: [
      { name: '悠游掠过', duration: 8600, draw(ctx, t, S) {
        const path = route([[-60, 74, -10], [20, 56, 0], [96, 48, 20], [176, 54, 0], [262, 34, -10]]);
        const u = win(t, 0, 0.97), p = path(u), h = heading(path, u);
        if (live(u)) turtle(S, pose({ x: p.x, y: p.y, z: p.z, yaw: h.yaw + 0.35 * Math.sin(u * 5), pitch: h.pitch, roll: -0.85 + 0.16 * Math.sin(u * 8), scale: 0.98 }), u * 26);
        S.flush(ctx);
        bubbles(ctx, t, p.x - 40, p.y + 4, { n: 9, alpha: 0.7 * (1 - smooth(0.8, 0.95, t)) });
      } },
      { name: '上浮换气', duration: 8400, draw(ctx, t, S) {
        sea(ctx, t);
        const path = route([[-60, 130, -20], [34, 86, 0], [88, 30, 10], [120, 24, 10], [164, 60, 0], [256, 122, -20]]);
        swimmer(S, t, 0.02, 0.97, path, (S2, P, u) => turtle(S2, P, u * 24), { scale: 0.95, roll: () => -0.72, back: true });
        S.flush(ctx);
        bubbles(ctx, t, 112, 24, { n: 12, rise: 22, alpha: Math.sin(Math.PI * clamp(win(t, 0.35, 0.72), 0, 1)) });
      } },
      { name: '迎面游来', duration: 8200, draw(ctx, t, S) {
        const path = route([[200, 14, -180], [156, 34, -80], [106, 52, 10], [50, 60, 45], [-30, 72, 50], [-140, 100, 40]]);
        swimmer(S, t, 0, 0.96, path, (S2, P, u) => turtle(S2, P, u * 22), { scale: 1.08, roll: () => -0.95, back: true });
        S.flush(ctx);
      } },
    ],

    manta: [
      { name: '展翼滑翔', duration: 7600, draw(ctx, t, S) {
        const u = win(t, 0, 0.97);
        if (live(u)) manta(S, pose({ x: -70 + 330 * u, y: 62 - 18 * Math.sin(Math.PI * u), yaw: 0.45 * Math.sin(u * 5 - 1), pitch: -0.18 * Math.cos(Math.PI * u), roll: -0.95 + 0.25 * Math.sin(u * 7), scale: 1.05 }), u * 17);
        S.flush(ctx);
      } },
      { name: '水中后空翻', duration: 8200, draw(ctx, t, S) {
        const path = route([[-80, 58, 0], [40, 66, 0], [96, 52, 10], [152, 46, 0], [272, 40, 0]]);
        const u = win(t, 0, 0.97);
        if (live(u)) {
          const p = path(u), k = smooth(0.28, 0.72, u), a = -TAU * k;
          manta(S, pose({ x: p.x - 30 * Math.sin(TAU * k), y: p.y - 14 + 24 * Math.cos(TAU * k) - 10, z: p.z, pitch: a, roll: -0.95 + 0.0 * k, scale: 0.86 }), u * 19, 9);
        }
        S.flush(ctx);
        bubbles(ctx, t, 96, 60, { n: 16, spread: 60, alpha: Math.sin(Math.PI * clamp(win(t, 0.3, 0.85), 0, 1)) * 0.7 });
      } },
      { name: '飞跃拍水', duration: 6800, draw(ctx, t, S) {
        sea(ctx, t);
        const one = (a, x0, x1, h, sc, seed) => jumper(ctx, S, t, { a, b: a + 0.56, path: leap(x0, x1, h, 24), model: (S2, P, u) => manta(S2, P, u * 15 + seed, 12), arch: 0, turn: 0.2, scale: sc, roll: -1.15, yaw: 0.3, seed, power: sc * 1.15, extra: 0, twist: (u) => 0.5 * Math.sin(u * 3) });
        one(0.2, 130, 196, 40, 0.5, 61);
        one(0.07, 36, 140, 62, 0.95, 62);
      } },
    ],

    school: [
      { name: '鱼群洄游', duration: 7600, draw(ctx, t, S) {
        const rnd = mulberry32(0xc0ffee);
        for (let i = 0; i < 24; i++) {
          const lane = rnd() - 0.5, z = (rnd() - 0.6) * 110, lag = rnd() * 0.3, ph = rnd() * TAU;
          const path = (u) => ({ x: -30 + 262 * u, y: 52 + lane * 62 + 17 * Math.sin(u * 7 - lag * 6), z: z + 20 * Math.sin(u * 5 + ph) });
          swimmer(S, t, lag, lag + 0.68, path, (S2, P, u) => smallFish(S2, P, u * 46 + ph), { scale: 0.85 + rnd() * 0.3 });
        }
        S.flush(ctx);
      } },
      { name: '旋涡鱼球', duration: 8400, draw(ctx, t, S) {
        const rnd = mulberry32(777);
        const gather = smooth(0, 0.24, t), burst = smooth(0.72, 0.98, t);
        for (let i = 0; i < 34; i++) {
          const a0 = rnd() * TAU, yy = (rnd() - 0.5) * 2, r = 30 + 34 * rnd(), spd = 0.85 + rnd() * 0.3;
          const at = (v) => {
            const a = a0 + v * TAU * 2.1 * spd;
            const rr = r * Math.sqrt(1 - yy * yy * 0.6) * (1 + 3.6 * (1 - smooth(0, 0.24, v)) + 4.5 * smooth(0.72, 0.98, v));
            return { x: 96 + rr * Math.cos(a) * 1.15, y: 52 + yy * 38 * (1 + 1.8 * smooth(0.72, 0.98, v)) + 6 * Math.sin(a * 2), z: rr * Math.sin(a) };
          };
          const p = at(t), h = heading(at, t);
          if (p.x > -30 && p.x < 222) smallFish(S, pose({ x: p.x, y: p.y, z: clamp(p.z, -90, 90), yaw: h.yaw, pitch: h.pitch, scale: 0.82 }), t * 60 + i);
        }
        ctx.globalAlpha = gather * (1 - burst * burst);
        S.flush(ctx);
        ctx.globalAlpha = 1;
      } },
      { name: '鲨影分群', duration: 7800, draw(ctx, t, S) {
        const rnd = mulberry32(4242);
        const hunter = -90 + 380 * win(t, 0.2, 0.8);
        for (let i = 0; i < 28; i++) {
          const lane = rnd() - 0.5, col = rnd(), ph = rnd() * TAU;
          const path = (u) => {
            const x = 236 - 270 * u + col * 70;
            const near = Math.exp(-Math.pow((x - (-90 + 380 * win(u, 0.2, 0.8))) / 42, 2));
            return { x, y: 54 + lane * 58 + Math.sign(lane) * 42 * near + 4 * Math.sin(u * 14 + ph), z: lane * 30 + 25 * near * Math.sin(ph) };
          };
          swimmer(S, t, 0, 0.99, path, (S2, P, u) => smallFish(S2, P, u * 50 + ph), { scale: 0.72 });
        }
        if (hunter > -80 && hunter < 270) shark(S, pose({ x: hunter, y: 54, z: 10, yaw: 0.2, scale: 0.92 }), t * 30, 4.6, 0.4);
        S.flush(ctx);
      } },
    ],

    jellyfish: [
      { name: '乘流上浮', duration: 9000, draw(ctx, t, S) {
        const clock = t * 6, y = 152 - 275 * t - 7 * jellyBeat(clock - 0.1);
        jelly(S, 96 + 16 * Math.sin(t * 5), y, 0, 1.2, clock, 0.18 * Math.cos(t * 5));
        S.flush(ctx);
        bubbles(ctx, t, 96, 96, { n: 9, spread: 90, rise: 80, alpha: 0.5 * Math.sin(Math.PI * t) });
      } },
      { name: '水母群舞', duration: 9400, draw(ctx, t, S) {
        [[34, -70, 0.55, 0.02], [164, -45, 0.62, 0.12], [118, -100, 0.42, 0], [70, 0, 0.86, 0.18], [140, 30, 0.7, 0.26]].forEach(([x, z, s, lag], i) => {
          const u = win(t, lag * 0.6, 0.74 + lag);
          if (!live(u)) return;
          const clock = u * 5 + i * 0.27;
          jelly(S, x + 10 * Math.sin(u * 6 + i), 140 - 215 * u - 6 * jellyBeat(clock - 0.1), z, s, clock, 0.25 * Math.sin(u * 5 + i * 2), i);
        });
        S.flush(ctx);
      } },
      { name: '横渡贴脸', duration: 8600, draw(ctx, t, S) {
        const u = win(t, 0, 0.98), clock = u * 6;
        if (live(u)) jelly(S, -70 + 340 * u + 8 * jellyBeat(clock - 0.1), 64 - 26 * Math.sin(Math.PI * u), -90 + 150 * Math.sin(Math.PI * u), 0.95, clock, 1.05 - 0.3 * Math.sin(Math.PI * u), 2);
        S.flush(ctx);
      } },
    ],

    octopus: [
      { name: '舒展与墨遁', duration: 7800, draw(ctx, t, S) {
        const rise = easeOutCubic(win(t, 0, 0.3)), flee = easeInCubic(win(t, 0.6, 0.9));
        const jet = smooth(0.56, 0.66, t);
        const x = 96 + 190 * flee, y = 160 - 108 * rise + 3 * Math.sin(t * 17) - 70 * flee;
        inkCloud(ctx, 92, 56, win(t, 0.6, 0.98));
        if (t < 0.92) octopus(S, x, y, 0, 1.08, t, jet, 1.2 * jet);
        S.flush(ctx);
      } },
      { name: '喷射穿行', duration: 6800, draw(ctx, t, S) {
        const u = win(t, 0.02, 0.95);
        const path = (v) => ({ x: -66 + 330 * (v + 0.045 * Math.sin(v * TAU * 4)), y: 72 - 36 * v + 9 * Math.sin(v * 10) });
        if (live(u)) {
          const p = path(u), q = path(u - 0.02);
          const open = Math.pow(Math.max(0, Math.cos(u * TAU * 4)), 2);
          octopus(S, p.x, p.y, 0, 0.95, t, 1 - 0.65 * open, Math.atan2(p.y - q.y, p.x - q.x) + Math.PI / 2);
          S.flush(ctx);
          bubbles(ctx, t, q.x - 30, q.y + 14, { n: 10, spread: 22, alpha: 0.7 });
        }
      } },
      { name: '垂降探看', duration: 8200, draw(ctx, t, S) {
        const down = easeOutCubic(win(t, 0, 0.36)), up = easeInCubic(win(t, 0.66, 0.97));
        if (t < 0.97) octopus(S, 96 + 22 * Math.sin(t * 6), -62 + 112 * down - 135 * up, 30 * Math.sin(Math.PI * t), 1.05, t, up, 0.22 * Math.sin(t * 11) * (1 - up));
        S.flush(ctx);
      } },
    ],

    sailfish: [
      { name: '踏浪连跃', duration: 6800, draw(ctx, t, S) {
        sea(ctx, t);
        [[0.04, -40, 58, 46], [0.3, 62, 150, 58], [0.56, 148, 244, 40]].forEach(([a, x0, x1, h], i) => {
          jumper(ctx, S, t, { a, b: a + 0.3, path: leap(x0, x1, h, 20), model: (S2, P, u) => sailfish(S2, P, u * 24, 1), len: 88, fish: true, scale: 0.84, seed: 71 + i, power: 0.85, twist: (u) => 0.35 * Math.sin(u * 14) });
        });
      } },
      { name: '扬帆冲刺', duration: 6400, draw(ctx, t, S) {
        const path = route([[-90, 70, -60], [30, 56, 0], [100, 52, 30], [160, 48, 0], [290, 36, -40]]);
        const u = win(t, 0, 0.96), v = u < 0.5 ? easeOutCubic(u * 2) * 0.5 : 0.5 + easeInCubic((u - 0.5) * 2) * 0.5;
        if (live(u)) {
          const p = path(v), h = heading(path, v);
          sailfish(S, pose({ x: p.x, y: p.y, z: p.z, yaw: h.yaw + 0.3 * Math.sin(u * 6), pitch: h.pitch, roll: -0.12, scale: 1.08 }), u * 40, 0.25 + 0.75 * Math.sin(Math.PI * smooth(0.2, 0.8, u)));
        }
        S.flush(ctx);
        bubbles(ctx, t, -60 + 300 * v - 40, 56, { n: 18, spread: 50, rise: 16, alpha: 0.7 * Math.sin(Math.PI * t) });
      } },
      { name: '闯阵猎食', duration: 7800, draw(ctx, t, S) {
        const hunt = route([[-100, 36, -50], [20, 70, 10], [96, 52, 30], [150, 34, 0], [120, 64, 40], [40, 56, 20], [-110, 40, -20]]);
        const u = win(t, 0.08, 0.96), at = live(u) ? hunt(u) : null;
        const rnd = mulberry32(5150);
        for (let i = 0; i < 22; i++) {
          const lane = rnd() - 0.5, col = rnd(), ph = rnd() * TAU;
          const path = (v) => {
            const x = 250 - 310 * v + col * 56, y = 52 + lane * 56 + 4 * Math.sin(v * 15 + ph);
            const q = hunt(clamp(win(v, 0.08, 0.96), 0, 1)), d = Math.hypot(x - q.x, y - q.y) + 1, push = 38 * Math.exp(-Math.pow(d / 36, 2));
            return { x: x + (x - q.x) / d * push, y: y + (y - q.y) / d * push, z: lane * 40 };
          };
          swimmer(S, t, 0, 0.99, path, (S2, P, v) => smallFish(S2, P, v * 60 + ph), { scale: 0.66 });
        }
        if (at) {
          const h = heading(hunt, u);
          sailfish(S, pose({ x: at.x, y: at.y, z: at.z, yaw: h.yaw, pitch: h.pitch, roll: -0.15, scale: 0.92, flex: { L: 88, side: 7, amp: 2, phase: u * 44 } }), u * 40, 0.3 + 0.7 * Math.abs(Math.sin(u * 8)));
        }
        S.flush(ctx);
      } },
    ],

    flyingfish: [
      { name: '掠水滑翔', duration: 6800, draw(ctx, t, S) {
        sea(ctx, t);
        const one = (lag, h, z, sc, seed) => {
          const u = win(t, lag, lag + 0.64);
          const path = (v) => {
            const x = -20 + 236 * v;
            const lift = smooth(0, 0.16, v) * (1 - smooth(0.86, 1, v));
            return { x, y: SEA + 8 - (h + 8) * lift - 5 * Math.sin(v * 15) * lift };
          };
          if (live(u)) {
            const p = path(u), q = path(u - 0.01);
            above(ctx, () => { flyingFish(S, pose({ flex: { L: 34, k: 0.008 * Math.sin(Math.PI * u), side: 3.5, amp: 1.4, phase: u * 60 + seed }, x: p.x, y: p.y, z, yaw: 0.2, pitch: Math.atan2(p.y - q.y, p.x - q.x), roll: -0.55, scale: sc }), u * 40, smooth(0.05, 0.22, u) * (1 - smooth(0.82, 0.95, u))); S.flush(ctx); });
          }
          splash(ctx, -6, win(t, lag, lag + 0.16), { power: 0.45 * sc, seed, dir: 0.5 });
          splash(ctx, 198, win(t, lag + 0.57, lag + 0.73), { power: 0.45 * sc, seed: seed + 1 });
        };
        one(0.2, 62, -50, 0.66, 81);
        one(0.11, 30, -10, 0.86, 83);
        one(0.02, 48, 20, 1.3, 85);
      } },
      { name: '群鱼齐飞', duration: 6600, draw(ctx, t, S) {
        sea(ctx, t);
        const rnd = mulberry32(99);
        for (let i = 0; i < 9; i++) {
          const a = 0.02 + i * 0.038 + rnd() * 0.02, x0 = -10 + rnd() * 90, h = 24 + rnd() * 52, sc = 0.55 + rnd() * 0.4;
          jumper(ctx, S, t, { a, b: a + 0.44, path: leap(x0, x0 + 80 + rnd() * 50, h, 8), model: (S2, P, u) => flyingFish(S2, P, u * 36 + i, smooth(0.08, 0.28, u) * (1 - smooth(0.76, 0.94, u))), len: 34, fish: true, arch: 0.5, scale: sc, z: (sc - 0.8) * 90, roll: -0.5, seed: 90 + i, power: 0.32 });
        }
      } },
      { name: '迎面飞掠', duration: 6600, draw(ctx, t, S) {
        sea(ctx, t);
        const rnd = mulberry32(314);
        for (let i = 0; i < 7; i++) {
          const lag = i * 0.07, u = win(t, lag, lag + 0.52), side = rnd() - 0.5, sc = 0.9 + rnd() * 0.5;
          if (!live(u)) continue;
          const path = (v) => ({ x: 96 + side * 40 + side * 330 * v * v, y: SEA - 4 - 150 * v * (1 - v) - 14 * v, z: -170 + 250 * v });
          const p = path(u), h = heading(path, u);
          flyingFish(S, pose({ x: p.x, y: p.y, z: p.z, yaw: h.yaw, pitch: h.pitch * 0.6, roll: -0.75 * Math.sign(Math.cos(h.yaw) || 1) * 0.6 - side, scale: sc, flex: { L: 34, side: 3, amp: 1.5, phase: u * 50 + i } }), u * 40, smooth(0.03, 0.2, u));
          splash(ctx, 96 + side * 40, win(t, lag, lag + 0.2), { power: 0.35, seed: 130 + i });
        }
        S.flush(ctx);
      } },
    ],

    penguin: [
      { name: '海豚跳', duration: 7200, draw(ctx, t, S) {
        sea(ctx, t);
        [[0, 0.62, -35, 3], [0.07, 0.8, -5, 2], [0.02, 1.02, 22, 1]].forEach(([lag, sc, z, seed]) => {
          for (let i = 0; i < 3; i++) {
            const a = lag + i * 0.25 + (seed % 2) * 0.03;
            jumper(ctx, S, t, { a, b: a + 0.22, path: leap(-30 + i * 82, 34 + i * 86, 26 + 8 * sc, 10), model: (S2, P, u) => penguin(S2, P, u * 12, 0.5), len: 42, arch: 0.6, turn: 0.3, scale: sc, z, seed: 100 + seed * 4 + i, power: 0.45 * sc });
          }
        });
      } },
      { name: '水下追逐', duration: 7600, draw(ctx, t, S) {
        [[0.12, -40, 0.66, 14], [0.06, -10, 0.82, -16], [0, 24, 1.15, 4]].forEach(([lag, z, sc, dy], i) => {
          const path = route([[-60, 30 + dy, z], [36, 80 + dy, z + 20], [92, 36 + dy, z], [140, 68 + dy, z - 15], [262, 22 + dy, z]]);
          swimmer(S, t, lag, lag + 0.84, path, (S2, P, u) => penguin(S2, P, u * 40 + i, 1), { scale: sc, roll: (u) => -0.25 + (i === 2 ? TAU * smooth(0.4, 0.62, u) : 0) });
          const u = win(t, lag, lag + 0.84);
          if (live(u)) { const p = path(u - 0.06); bubbles(ctx, t, p.x, p.y, { n: 8, seed: i + 2, rise: 18, spread: 16, alpha: 0.7 }); }
        });
        S.flush(ctx);
      } },
      { name: '浮冰跳水', duration: 8200, draw(ctx, t, S) {
        sea(ctx, t);
        const slide = (1 - easeOutCubic(win(t, 0, 0.12))) + easeInCubic(win(t, 0.84, 0.97)), ox = -100 * slide;
        const ice = [[-10, SEA + 3], [-10, 50], [14, 46], [30, 52], [54, 50], [60, 56], [52, 70], [62, 82], [56, SEA + 3]];
        ctx.beginPath();
        ice.forEach(([x, y], i) => (i ? ctx.lineTo(x + ox, y) : ctx.moveTo(x + ox, y)));
        ctx.closePath();
        ctx.fillStyle = white(0.34);
        ctx.fill();
        ctx.strokeStyle = white(0.85);
        ctx.lineWidth = 1.4;
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const a = 0.17 + i * 0.132, air = win(t, a, a + 0.2), wet = win(t, a + 0.2, a + 0.42);
          const x1 = 92 + i * 22, edge = 50;
          if (air <= 0) { // 在冰面上排队，摇摇摆摆往前挪
            const x = edge - (i - clamp((t - 0.1) / 0.15, 0, i)) * 14 + ox, step = Math.sin(t * 90 + i * 2);
            penguin(S, pose({ x, y: 33 - Math.abs(step) * 1.5, pitch: -Math.PI / 2 + 0.12 * step, yaw: 0.35, scale: 0.78 }), t * 40 + i, 0.25);
          } else if (air < 1) {
            const at = (v) => ({ x: lerp(edge, x1, v), y: 33 + (SEA - 25) * v * v - 38 * v * (1 - v) });
            const p = at(air), q = at(air + 0.02);
            penguin(S, pose({ x: p.x, y: p.y, pitch: lerp(-1.3, Math.atan2(q.y - p.y, q.x - p.x), smooth(0, 0.35, air)), yaw: 0.35, scale: 0.78, flex: { L: 42, k: 0.014 * Math.sin(Math.PI * air), phase: air * 20, amp: 1 } }), air * 30, 1);
          }
          above(ctx, () => S.flush(ctx));
          splash(ctx, x1 + 2, win(t, a + 0.18, a + 0.4), { power: 0.85, seed: 140 + i });
          if (live(wet)) bubbles(ctx, t, x1 + 6, SEA + 12, { n: 8, seed: i + 9, rise: 26, spread: 18, alpha: Math.sin(Math.PI * wet) });
        }
      } },
    ],

    seahorse: [
      { name: '摇曳漂过', duration: 8800, draw(ctx, t, S) {
        const u = win(t, 0, 0.98);
        if (live(u)) seahorse(S, pose({ x: -36 + 266 * u, y: 56 + 9 * Math.sin(u * 19), yaw: 0.3 * Math.sin(u * 9), pitch: 0.1 + 0.1 * Math.sin(u * 19), scale: 1.02 }), u * 38);
        S.flush(ctx);
        bubbles(ctx, t, -20 + 230 * t, 40, { n: 7, rise: 26, alpha: 0.6 * Math.sin(Math.PI * t) });
      } },
      { name: '双马共舞', duration: 9200, draw(ctx, t, S) {
        const come = easeOutCubic(win(t, 0, 0.3)), go = easeInCubic(win(t, 0.68, 0.97));
        const gap = 120 - 94 * come, lift = -125 * go, bob = 4 * Math.sin(t * 22);
        if (t < 0.97) {
          const turn = 0.5 * Math.sin(t * 9);
          seahorse(S, pose({ x: 96 - gap, y: 62 + bob + lift, yaw: turn * 0.6, pitch: 0.14 * come, scale: 1.12 }), t * 40, 1);
          seahorse(S, pose({ x: 96 + gap, y: 62 - bob + lift, yaw: Math.PI + turn * 0.6, pitch: 0.14 * come, scale: 1.02 }), t * 40 + 2, 1);
        }
        S.flush(ctx);
        bubbles(ctx, t, 96, 44 + lift, { n: 14, spread: 26, rise: 36, alpha: Math.sin(Math.PI * clamp(win(t, 0.25, 0.8), 0, 1)) });
      } },
      { name: '海草间穿行', duration: 9400, draw(ctx, t, S) {
        const show = smooth(0, 0.14, t) * (1 - smooth(0.84, 0.97, t));
        for (let k = 0; k < 9; k++) {
          const rnd = mulberry32(600 + k), x = 8 + k * 22 + rnd() * 10, h = (34 + rnd() * 46) * show, z = (rnd() - 0.5) * 80;
          if (h < 1) continue;
          const pts = [];
          for (let i = 0; i <= 12; i++) { const v = i / 12; pts.push([x + Math.sin(v * 4 + t * 12 + k) * 7 * v, 110 - h * v, z]); }
          hose(S, pts, (v) => 2.6 * (1 - v) + 0.6, () => 0.5);
        }
        const u = win(t, 0.04, 0.95);
        if (live(u)) {
          const x = -30 + 252 * u + 12 * Math.sin(u * 14);
          seahorse(S, pose({ x, y: 118 - 70 * smooth(0, 0.25, u) + 14 * Math.sin(u * 11) + 74 * smooth(0.82, 1, u), yaw: 0.6 * Math.sin(u * 14), pitch: 0.18 * Math.sin(u * 11), scale: 0.95 }), u * 46, 1 + 0.25 * Math.sin(u * 9));
        }
        S.flush(ctx);
      } },
    ],
  };

  const OCEAN_PACK = {
    id: 'ocean',
    title: '点阵海洋',
    subtitle: '点击空白处 · 它们会从点阵里游出',
    phrases: ['// Everything is a plugin', 'ctx.plugin(Agent)', 'await agent.run()', 'ctx.on("turn/end", next)', 'const tools = ctx.tools', 'await session.append(event)', 'return next()', 'ctx.effect(() => dispose)', 'const { skills } = ctx', 'yield tool.result', 'type Context = Harness', 'MCP.connect()', 'useSession()', 'const workspace = cwd', 'await runtime.start()', '// Creator Mode'],
    names: { whale: '鲸鱼', dolphin: '海豚', orca: '虎鲸', shark: '鲨鱼', turtle: '海龟', manta: '蝠鲼', sailfish: '旗鱼', flyingfish: '飞鱼', penguin: '企鹅', school: '鱼群', jellyfish: '水母', octopus: '章鱼', seahorse: '海马' },
    acts: ACTS,
  };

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

  /* 主题包：长空。鹰、仙鹤、蜂鸟、猫头鹰、椋鸟群，每位三套编舞 */

  /* ═══════════════════════════ 模型 ═══════════════════════════ */

  // 两段式翅膀：肩 a1、腕 a2 两个扇动角，fold 收拢，fingers 为翼尖指状飞羽
  function birdWings(S, P, o) {
    const { x = 2, y0 = -1, z0 = 2, s1, s2, c, a1, a2, sweep = 6, fold = 0, alb = 0.7, tip = 0.45, fingers = 5, feathers = 0 } = o;
    for (const k of [1, -1]) {
      const span = 1 - 0.72 * fold;
      const ym = y0 - s1 * Math.sin(a1) * span, zm = z0 + s1 * Math.cos(a1) * span, xm = x - fold * s1 * 0.8;
      const yt = ym - s2 * Math.sin(a2) * span, zt = zm + s2 * Math.cos(a2) * span, xt = xm - sweep - fold * s2 * 0.9;
      fin(S, P, [[x + c * 0.55, y0, k * z0], [xm + c * 0.62, ym, k * zm, 'q'], [xm + c * 0.5, ym, k * zm], [xm - c * 0.55, ym, k * zm], [x - c * 0.5, y0, k * z0]], alb, k);
      const at = (u, dx) => [lerp(xm, xt, u) + dx, lerp(ym, yt, u), k * lerp(zm, zt, u)];
      const pts = [at(0, c * 0.5), at(0.6, c * 0.45), at(1, c * 0.12)];
      for (let i = 0; i < fingers; i++) {
        const u = 1 - (i / fingers) * 0.62;
        pts.push(at(u + 0.05, -c * (0.08 + i * 0.09)), at(u - 0.1, -c * (0.12 + i * 0.09)));
      }
      pts.push(at(0, -c * 0.55));
      fin(S, P, pts, tip, k * 1.5);
      fin(S, P, [at(0, c * 0.5), at(0.55, c * 0.4), at(0.35, -c * 0.2), at(0, -c * 0.3)], alb, k * 2.5);
      // 大翼上的羽缝
      for (let i = 1; i <= feathers; i++) {
        const u = i / (feathers + 1);
        curve(S, P, [at(u, c * 0.05), at(u - 0.04, -c * (0.3 + 0.2 * u))], 0.8, 0.12);
        curve(S, P, [[lerp(x, xm, u) + c * 0.05, lerp(y0, ym, u), k * lerp(z0, zm, u)], [lerp(x, xm, u) - c * 0.48, lerp(y0, ym, u), k * lerp(z0, zm, u)]], 0.8, 0.14);
      }
    }
  }
  const tailFan = (S, P, x, len, half, alb, lift = 0) => {
    fin(S, P, [[x, 0, -2], [x - len * 0.85, lift, -half], [x - len, lift * 1.2, -half * 0.4], [x - len * 1.05, lift * 1.2, 0], [x - len, lift * 1.2, half * 0.4], [x - len * 0.85, lift, half], [x, 0, 2]], alb);
    for (const k of [-0.5, 0, 0.5]) curve(S, P, [[x - 2, -0.3, 0], [x - len * 0.92, lift, half * k]], 0.55, 0.2);
  };

  const EAGLE_R = profile([[0, 1], [0.08, 3.4], [0.18, 3.9], [0.26, 3.4], [0.45, 6.6], [0.68, 5], [0.88, 2.6], [1, 1.6]]);
  function eagle(S, P, ph, o = {}) {
    const { fold = 0, talons = 0, amp = 0.55, raise = 0.12 } = o;
    const L = 36, X = (s) => L * (0.5 - s);
    body(S, P, { L, ry: EAGLE_R, rz: 0.85, rings: 30, seg: 20, color: (s, th) => (s < 0.24 || s > 0.9 ? 1.08 : th > 2 ? 0.66 : 0.5) });
    birdWings(S, P, { x: 2, s1: 19, s2: 27, c: 14, a1: raise + amp * Math.sin(ph), a2: raise + 0.16 + amp * 1.35 * Math.sin(ph - 0.9), sweep: 6, fold, alb: 0.72, tip: 0.46, fingers: 6 });
    tailFan(S, P, X(0.92), 12, 9, 1.0);
    // 钩喙
    fin(S, P, [[X(0.02), -1.6, 1], [X(-0.09), -0.6, 1], [X(-0.11), 2.6, 1], [X(-0.05), 0.8, 1], [X(0.02), 1.4, 1]], 0.85, 4);
    eye(S, P, [X(0.1), -0.9, 3.4], 0.85);
    if (talons > 0.05) for (const k of [1, -1]) {
      const foot = [8 + 7 * talons, 6 + 9 * talons, 4 * k];
      curve(S, P, [[0, 4, 3 * k], [4, 5 + 6 * talons, 4 * k], foot], 2, 0.75);
      for (const d of [-2.5, 0, 2.5]) curve(S, P, [foot, [foot[0] + 3.5, foot[1] + 2, foot[2] + d]], 0.8, 0.9);
    }
  }

  const CRANE_R = profile([[0, 1.4], [0.2, 4.4], [0.45, 5.6], [0.7, 4], [0.9, 2], [1, 0.8]]);
  // fly: 飞行姿态；bow: 低头；flap: 翅膀张开程度 0..1
  function crane(S, P, ph, o = {}) {
    const { fly = 1, bow = 0, open = 1, lift = 0, step = 0 } = o;
    body(S, P, { L: 24, ry: CRANE_R, rz: 0.8, rings: 22, seg: 18, color: (s, th) => (th > 1.9 ? 1.1 : 0.82) });
    // 颈：平飞时前伸，站立时成 S 形
    const hx = lerp(17, 27, fly) + 6 * bow, hy = lerp(-16, -2, fly) + 30 * bow;
    const neck = [[8, -1], [lerp(14, 15, fly) + 2 * bow, lerp(-4, 0, fly) + 2 * bow], [lerp(12, 20, fly) + 7 * bow, lerp(-12, -2, fly) + 14 * bow], [hx, hy]];
    hose(S, neck.map((p) => P.at([p[0], p[1], 0])), (u) => (2.3 - 0.9 * u) * P.scale, (u) => (u < 0.45 ? 0.82 : 0.42));
    S.dot(P.at([hx + 0.8, hy, 0]), 2 * P.scale, 0.85, 1);
    S.dot(P.at([hx + 0.4, hy - 1.5, 0]), 1.1 * P.scale, 0.3, 2);
    curve(S, P, [[hx + 2, hy + 0.2, 0], [hx + 9, hy + 1.6 + 3 * bow, 0]], 1.1, 0.95);
    eye(S, P, [hx + 1.4, hy - 0.2, 1.8], 0.55);
    for (const k of [1, -1]) {
      const sw = step ? Math.sin(step + (k > 0 ? 0 : Math.PI)) * 6 : 0;
      const up = k < 0 ? lift : 0;
      const knee = [lerp(-1 + sw * 0.4, -13, fly), lerp(11 - 3 * up, 5, fly), 2 * k], foot = [lerp(1 + sw - 6 * up, -30, fly), lerp(22 - 11 * up, 6.5, fly), 2 * k];
      curve(S, P, [[-2, 4, 2 * k], knee, foot], 1.05, 0.6);
      if (fly < 0.5 && !up) curve(S, P, [foot, [foot[0] + 4, foot[1] + 0.6, foot[2]]], 0.9, 0.6);
    }
    if (open > 0.08) {
      birdWings(S, P, { x: 1, y0: -2, s1: 17 * open, s2: 24 * open, c: 11, a1: 0.18 + 0.62 * Math.sin(ph), a2: 0.3 + 0.85 * Math.sin(ph - 0.9), sweep: 7, fold: 1 - open, alb: 1.0, tip: 0.36, fingers: 5 });
      tailFan(S, P, -10, 8, 4, 0.9);
    } else {
      for (const k of [1, -1]) {
        fin(S, P, [[8, -2, 5 * k], [-4, -6, 5.4 * k], [-19, 2, 2 * k], [-6, 3, 5 * k]], 0.9, 5);
        fin(S, P, [[-6, -3, 5.5 * k], [-22, 4, 1.5 * k], [-17, 8, 2 * k], [-7, 1, 5 * k]], 0.34, 6);
      }
    }
  }

  // 仙鹤（2D）：颈是一条连续曲线，腿用两节关节解算
  const NECK = {
    stand: [21, -5, 13, -19, 21, -29, 0.18],
    alert: [19, -9, 15, -24, 20, -34, 0],
    call: [17, -11, 15, -25, 18, -37, -1.15],
    bow: [27, -5, 36, 2, 33, 15, 1.05],
    feed: [27, 2, 34, 17, 30, 31, 1.35],
    arch: [25, -7, 9, -19, 15, -30, -0.35],
    fly: [21, -3, 30, -6, 41, -7, 0.06],
  };
  // keys: [[时间, 姿态名], ...]，姿态间平滑过渡
  function neckAt(keys, t) {
    let i = 0;
    while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const [t0, a] = keys[i], [t1, b] = keys[i + 1], u = smooth(t0, t1, t);
    return NECK[a].map((v, j) => lerp(v, NECK[b][j], u));
  }
  const dark = (a) => `rgba(0,0,0,${a})`;
  function craneLeg(ctx, hx, hy, fx, fy, v, toes) {
    const A = 17, B = 18;
    let dx = fx - hx, dy = fy - hy, L = Math.hypot(dx, dy);
    if (L > A + B - 0.1) { const k = (A + B - 0.1) / L; dx *= k; dy *= k; L = A + B - 0.1; fx = hx + dx; fy = hy + dy; }
    const base = Math.atan2(dy, dx), bend = Math.acos(clamp((A * A + L * L - B * B) / (2 * A * L), -1, 1));
    const kx = hx + Math.cos(base + bend) * A, ky = hy + Math.sin(base + bend) * A;
    ctx.lineCap = 'round';
    const seg = (x0, y0, x1, y1, w) => { ctx.strokeStyle = gray(v); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
    seg(hx, hy, kx, ky, 2); seg(kx, ky, fx, fy, 1.4);
    if (toes) { seg(fx, fy, fx + 5, fy + 0.8, 1.1); seg(fx, fy, fx - 2.5, fy + 0.8, 1.1); }
  }
  // lift: -1 翅膀压到底 .. 1 抬到顶
  function craneWing(ctx, lift, open, v, dx) {
    if (open <= 0.02) return;
    const H = 40 * lift * open, L = open;
    const tip = [dx - 14 * L, -6 - H], mid = [dx + 5 * L, -8 - H * 0.66];
    ctx.fillStyle = gray(v);
    ctx.beginPath();
    ctx.moveTo(dx + 10, -5);
    ctx.quadraticCurveTo(dx + 12, mid[1] - 2, mid[0], mid[1]);
    ctx.quadraticCurveTo(dx - 4 * L, tip[1] - 2, tip[0], tip[1]);
    // 指状初级飞羽
    for (let i = 0; i < 5; i++) {
      const u = i / 5;
      ctx.lineTo(tip[0] - 11 * L * (1 - u * 0.5) + i * 1.5, tip[1] + i * (H * 0.07) + 4 + i * 1.6);
      ctx.lineTo(tip[0] + 1 + i * 0.6, tip[1] + (i + 1) * (H * 0.085) + 2 + i * 1.5);
    }
    ctx.quadraticCurveTo(dx - 19 * L, -2 - H * 0.2, dx - 15, 3);
    ctx.closePath();
    ctx.fill();
    // 黑色次级飞羽与羽缝
    shape(ctx, [[dx - 15, 3], [dx - 20 * L, -1 - H * 0.26], [dx - 15 * L, -3 - H * 0.45], [dx - 6, -1 - H * 0.18], [dx - 2, 1]], 0.95);
    for (let i = 0; i < 4; i++) stroke(ctx, [[dx + 4 - i * 3, -5 - H * 0.1], [tip[0] - 4 + i * 1.5, tip[1] + 3 + i * H * 0.11]], 0.7, 0.3);
  }
  function craneSide(ctx, x, y, o = {}) {
    const { s = 1, face = 1, pitch = 0, neck = NECK.stand, open = 0, lift = 0, legs = null, fly = 0 } = o;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * face, s);
    // 腿不随身体俯仰，脚才能踩稳
    const [far, near] = legs || [[-3, 30], [3, 30]];
    const trail = (f, dy) => [lerp(f[0], -34, fly), lerp(f[1], 9 + dy, fly)];
    const a = trail(far, -1.5), b = trail(near, 1);
    craneLeg(ctx, -3, 6, a[0], a[1], 0.45, fly < 0.5);
    ctx.rotate(pitch);
    craneWing(ctx, lift * 0.9, open, 0.45, 5);
    ctx.restore();
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * face, s);
    craneLeg(ctx, 0, 6, b[0], b[1], 0.75, fly < 0.5);
    ctx.rotate(pitch);
    // 身体
    ctx.fillStyle = gray(0.62);
    ctx.beginPath();
    ctx.moveTo(15, -3);
    ctx.bezierCurveTo(10, -11, -7, -10, -17, -3);
    ctx.lineTo(-23, 3);
    ctx.bezierCurveTo(-13, 6, -8, 10, 2, 9);
    ctx.bezierCurveTo(11, 8, 17, 3, 15, -3);
    ctx.fill();
    // 尾部垂羽
    const droop = 1 - Math.max(open, fly);
    ctx.fillStyle = gray(0.95);
    ctx.beginPath();
    ctx.moveTo(-9, -6);
    ctx.quadraticCurveTo(-24, -6, -28, 4 + 7 * droop);
    ctx.quadraticCurveTo(-21, 2 + 3 * droop, -15, 4);
    ctx.quadraticCurveTo(-12, -1, -9, -6);
    ctx.fill();
    if (open < 0.5) {
      stroke(ctx, [[9, -3], [-2, -1], [-16, 1]], 0.9, 0.95);
      stroke(ctx, [[4, 1], [-8, 3], [-15, 4]], 0.7, 0.8);
    }
    // 颈：沿曲线铺一串渐细的圆
    const [c1x, c1y, c2x, c2y, hx, hy, beak] = neck;
    const bez = (u) => { const m = 1 - u; return [m * m * m * 11 + 3 * m * m * u * c1x + 3 * m * u * u * c2x + u * u * u * hx, m * m * m * -2 + 3 * m * m * u * c1y + 3 * m * u * u * c2y + u * u * u * hy]; };
    for (let i = 0; i <= 44; i++) {
      const u = i / 44, p = bez(u);
      ctx.fillStyle = gray(u > 0.34 && u < 0.9 ? 0.98 : 0.66);
      ctx.beginPath(); ctx.arc(p[0], p[1], lerp(4.4, 1.5, Math.pow(u, 0.6)), 0, TAU); ctx.fill();
    }
    ctx.fillStyle = gray(0.66);
    ctx.beginPath(); ctx.ellipse(hx + 1, hy, 3.2, 2.4, beak * 0.5, 0, TAU); ctx.fill();
    ctx.translate(hx + 1, hy);
    ctx.rotate(beak);
    shape(ctx, [[2.4, -1.3], [13, 0.2], [2.4, 1.3]], 1);
    spot(ctx, 0.2, -1.9, 1.3, 1);
    ctx.fillStyle = dark(1); ctx.beginPath(); ctx.arc(1.4, -0.3, 0.75, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * face, s);
    ctx.rotate(pitch);
    craneWing(ctx, lift, open, 0.82, -1);
    ctx.restore();
  }
  // 行走：支撑脚钉在地上，摆动脚抬起前伸。dist 为已走过的距离
  function gait(dist, stride, ground, high = 6) {
    return [0.5, 0].map((off) => {
      const p = (((dist / (2 * stride) + off) % 1) + 1) % 1;
      if (p < 0.5) return [stride / 2 - (p / 0.5) * stride, ground];
      const v = (p - 0.5) / 0.5;
      return [-stride / 2 + v * stride, ground - high * Math.sin(Math.PI * v)];
    });
  }

  const HUMM_R = profile([[0, 1.2], [0.12, 3.8], [0.28, 3.4], [0.5, 4.6], [0.75, 2.8], [1, 0.9]]);
  function hummer(S, P, ph, o = {}) {
    body(S, P, { L: 20, ry: HUMM_R, rz: 0.85, rings: 20, seg: 16, color: (s, th) => (s > 0.2 && s < 0.45 && th > 1.6 ? 1.15 : th > 2 ? 0.95 : 0.55 + 0.2 * (Math.floor(s * 11) % 2)) });
    curve(S, P, [[10, -0.8, 0.5], [18, -0.2, 0.5], [25, 0.8, 0.5]], 0.9, 0.95);
    eye(S, P, [6.5, -1, 3.2], 0.75);
    fin(S, P, [[-8, 0, -1], [-19, 1, -6], [-15, 1, 0], [-19, 1, 6], [-8, 0, 1]], 0.6);
    // 高速扇翅：几个相位叠影
    for (let i = 0; i < 3; i++) {
      const a = 1.05 * Math.sin(ph - i * 0.75), al = [0.95, 0.45, 0.22][i];
      for (const k of [1, -1]) {
        const w = [[3, -2, 2 * k], [1 - 3, -2 - 17 * Math.sin(a), k * (2 + 17 * Math.cos(a))], [-9, -2 - 14 * Math.sin(a * 0.9), k * (2 + 14 * Math.cos(a))], [-3, -1, 2 * k]].map((p) => P.at(p));
        S.poly(w, k > 0 ? 0.85 : 0.6, k, al);
      }
    }
  }

  // 正面的猫头鹰（2D）：open 翅膀张开，flap 扇动角，turn 转头 -1..1，blink 0..1
  function owlFront(ctx, x, y, s, o = {}) {
    const { open = 0, flap = 0, turn = 0, blink = 0, feet = 1 } = o;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const ell = (cx, cy, rx, ry, v, rot = 0) => { ctx.fillStyle = gray(v); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU); ctx.fill(); };
    if (open > 0.02) for (const k of [1, -1]) {
      ctx.save();
      ctx.scale(k, 1);
      ctx.translate(8, -2);
      ctx.rotate(-flap);
      const W = 36 * open;
      ctx.fillStyle = gray(0.62);
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.quadraticCurveTo(W * 0.55, -19, W, -10 - 4 * Math.sin(flap));
      for (let i = 0; i < 7; i++) { const u = 1 - i / 7; ctx.lineTo(W * u * 1.04, -2 + 13 * (1 - u) + 5); ctx.lineTo(W * (u - 0.09), -4 + 13 * (1 - u)); }
      ctx.lineTo(0, 12);
      ctx.closePath();
      ctx.fill();
      for (let i = 1; i < 5; i++) stroke(ctx, [[W * 0.1, -6 + i * 2], [W * (0.35 + i * 0.13), -12 + i * 4.2]], 0.9, 0.5);
      ctx.restore();
    }
    ell(0, 6, 13, 17, 0.6);
    ell(0, 10, 8.5, 12, 0.9);
    for (let r = 0; r < 4; r++) for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = gray(0.3); ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(i * 3.4 + (r % 2) * 1.7, 3 + r * 4.4, 1.7, 0.1, Math.PI - 0.1); ctx.stroke();
    }
    if (open < 0.5) for (const k of [1, -1]) ell(k * 11.5, 8, 4.2, 13, 0.45, -k * 0.16);
    if (feet > 0.5) for (const k of [-5, 5]) for (const d of [-2, 0, 2]) stroke(ctx, [[k, 21], [k + d, 25]], 1.3, 0.9);
    const tx = turn * 4.5;
    for (const k of [1, -1]) shape(ctx, [[k * 5 + tx * 0.5, -19], [k * 13 + tx * 0.3, -27], [k * 12 + tx * 0.5, -12]], 0.62);
    ell(tx * 0.35, -10, 13.5, 11.5, 0.62);
    for (const k of [1, -1]) {
      ell(tx + k * 5.6 * (1 - 0.18 * Math.abs(turn)), -10, 6.6, 7.4, 1);
      const ex = tx + k * 5.3, h = 3.9 * (1 - blink);
      if (h > 0.5) {
        ell(ex, -10.4, 3.9, h, 0.55);
        ell(ex + turn * 0.6, -10.4, 2.2, Math.min(h, 2.6), 0);
        spot(ctx, ex - 0.9, -11.4, 0.8, 1);
      } else stroke(ctx, [[ex - 3.8, -10], [ex, -9], [ex + 3.8, -10]], 1, 0.15);
    }
    ctx.fillStyle = gray(0.2);
    ctx.beginPath(); ctx.moveTo(tx - 2, -7.4); ctx.lineTo(tx + 2, -7.4); ctx.lineTo(tx, -2.2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function blossom(ctx, x, y, s, rot = 0, a = 1) {
    for (let i = 0; i < 5; i++) {
      const t = rot + (i / 5) * TAU;
      ctx.fillStyle = white(0.6 * a);
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(t) * 3.4 * s, y + Math.sin(t) * 3.4 * s, 3.6 * s, 2.5 * s, t, 0, TAU);
      ctx.fill();
    }
    spot(ctx, x, y, 1.9 * s, 0.25 * a);
    spot(ctx, x, y, 0.9 * s, a);
  }
  // 一片从茎上长出的尖叶：dir=-1 向左 / +1 向右，ang 是上扬角
  function leaf(ctx, x, y, len, w, dir, ang, a = 0.55) {
    const dx = dir * Math.cos(ang), dy = -Math.sin(ang);
    const tx = x + dx * len, ty = y + dy * len;
    const cx = x + dx * len * 0.48, cy = y + dy * len * 0.48;
    ctx.fillStyle = white(a);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(cx - dy * w, cy + dx * w, tx, ty);
    ctx.quadraticCurveTo(cx + dy * w, cy - dx * w, x, y);
    ctx.closePath();
    ctx.fill();
    stroke(ctx, [[x, y], [x + dx * len * 0.86, y + dy * len * 0.86]], Math.max(0.5, 0.32 * w), a * 0.5);
  }
  // 茎从底部 110 长到花托 y；两片叶子从茎的下半段长出、随茎一起摆，花托附近留空
  // gap: 第一片叶子离花托的距离（默认按小花冠估算；大花冠由调用方传入）
  function stem(ctx, x, y, s, t, gap = 15.3 * s + 1) {
    const sway = Math.sin(t * 9 + x) * 2 * Math.min(1, s);
    const p0 = [x - 3, 110], p1 = [x - 1 + sway * 0.4, (110 + y) / 2], p2 = [x + sway, y];
    stroke(ctx, [p0, p1, p2], 1.6 * s, 0.6);
    const onStem = (ly) => {
      const u = clamp((110 - ly) / (110 - y), 0, 1), v = 1 - u;
      return [v * v * p0[0] + 2 * u * v * p1[0] + u * u * p2[0], ly];
    };
    for (const [i, dir] of [[0, -1], [1, 1]]) {
      const ly = y + gap + i * 8.5 * s;
      if (ly > 108) continue;
      const [lx, ly2] = onStem(ly);
      leaf(ctx, lx, ly2, 13 * s, 3.4 * s, dir, 0.35 + 0.08 * Math.sin(t * 9 + x + i * 1.7), i ? 0.55 : 0.5);
    }
    return x + sway;
  }
  const moon = (ctx, x, y, r, a = 1) => {
    glow(ctx, x, y, r * 2, 0.22 * a);
    spot(ctx, x, y, r, 0.6 * a);
    const rnd = mulberry32(12);
    for (let i = 0; i < 11; i++) { ctx.fillStyle = `rgba(0,0,0,${0.16 * a})`; ctx.beginPath(); ctx.arc(x + (rnd() - 0.5) * r * 1.3, y + (rnd() - 0.5) * r * 1.3, r * (0.05 + 0.13 * rnd()), 0, TAU); ctx.fill(); }
  };
  function branch(ctx, pts, w) {
    stroke(ctx, pts, w, 0.55);
    stroke(ctx, pts.map(([x, y]) => [x, y - w * 0.28]), w * 0.3, 0.9);
    pts.forEach(([x, y], i) => { if (i % 2) stroke(ctx, [[x, y], [x + 6, y - 9], [x + 13, y - 12]], w * 0.4, 0.55); });
  }

  // ── 按受力确定姿态的飞行：机头沿速度方向，背部朝向升力方向（加速度减重力） ──
  const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const vnorm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const vcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // pos 世界坐标；f 前向；d 腹部方向；elev 俯视角（远处抬高）
  function rig(pos, f, d, scale, elev = 0) {
    const ce = Math.cos(elev), se = Math.sin(elev);
    const tilt = (v) => [v[0], v[1] * ce + v[2] * se, v[2] * ce - v[1] * se];
    f = vnorm(f);
    const k = f[0] * d[0] + f[1] * d[1] + f[2] * d[2];
    d = vnorm([d[0] - f[0] * k, d[1] - f[1] * k, d[2] - f[2] * k]);
    const F = tilt(f), D = tilt(d), R = tilt(vcross(f, d));
    const c = tilt([pos[0] - 96, pos[1] - 54, pos[2]]);
    const o = [c[0] + 96, c[1] + 54, c[2]];
    const s = scale * ((FX && FX.animalScale) || 1);
    const dir = (p) => [0, 1, 2].map((i) => F[i] * p[0] + D[i] * p[1] + R[i] * p[2]);
    return { rot: dir, nrm: (n) => dir(n), scale: s, at: (p) => { const q = dir(p); return [o[0] + q[0] * s, o[1] + q[1] * s, o[2] + q[2] * s]; } };
  }
  // 由轨迹求速度与受力
  function flight(path, u, g) {
    const h = 0.012, a = path(u - h), b = path(u), c = path(u + h);
    const vel = vsub(c, a);
    const acc = [0, 1, 2].map((i) => (c[i] - 2 * b[i] + a[i]) / (h * h));
    return { pos: b, f: vel, d: vnorm([-acc[0], g - acc[1], -acc[2]]) };
  }

  // 一只鸟沿路径飞行
  function fly(S, path, u, model, o = {}) {
    if (!live(u)) return;
    const p = path(u), h = heading(path, u);
    const flip = Math.cos(h.yaw) < 0;
    model(S, pose({ x: p.x, y: p.y, z: p.z || 0, yaw: h.yaw + (o.yaw || 0), pitch: h.pitch + (o.pitch || 0), roll: (o.roll === undefined ? -0.5 : o.roll) * (flip ? -1 : 1), scale: o.scale || 1 }));
  }

  // 椋鸟：一粒会扇翅的小 v
  function starling(ctx, x, y, s, ph, a) {
    const w = 1.9 * s, h = Math.sin(ph) * 1.3 * s;
    stroke(ctx, [[x - w, y - h], [x, y], [x + w, y - h]], 0.95 * s, a);
  }
  function flockPos(i, rnd, t) {
    const a = rnd() * TAU, r = Math.sqrt(rnd()), ph = rnd() * TAU, z = rnd();
    const cx = 96 + 46 * Math.sin(t * 7.3) * Math.sin(t * 2.1 + 1), cy = 46 + 17 * Math.sin(t * 9.7 + 2);
    const rx = 44 + 22 * Math.sin(t * 8.1), ry = 22 + 11 * Math.sin(t * 11.3 + 1.7), tilt = 0.7 * Math.sin(t * 6.4);
    const aa = a + t * 7 + Math.sin(t * 9 + r * 5);
    let x = Math.cos(aa) * r * rx, y = Math.sin(aa) * r * ry * (1 + 0.5 * Math.sin(t * 13 + x * 0.05));
    y += 9 * Math.sin(x * 0.07 + t * 17);
    return { x: cx + x * Math.cos(tilt) - y * Math.sin(tilt), y: cy + x * Math.sin(tilt) + y * Math.cos(tilt), s: 0.55 + 0.75 * z, ph };
  }
  let whaleDots = null;

  /* ═══════════════════════════ 编舞 ═══════════════════════════ */

  const SKY_ACTS = {
    eagle: [
      airAct('云端俯冲', 9000, (ctx, t, S) => {
        cloud(ctx, 40 - 14 * t, 26, 1.1, 0.34, 2); cloud(ctx, 158 - 8 * t, 18, 0.8, 0.28, 3); cloud(ctx, 118 - 20 * t, 92, 1.3, 0.3, 4);
        const path = route([[-60, 34, -40], [44, 24, -30], [92, 16, -50], [112, 30, -10], [122, 82, 20], [160, 66, 30], [214, 24, 10], [270, -14, 0]]);
        const u = win(t, 0, 0.98);
        const fold = smooth(0.36, 0.45, u) * (1 - smooth(0.55, 0.63, u));
        fly(S, path, u, (S2, P) => eagle(S2, P, u * 26, { fold, amp: 0.45 * (1 - fold) + 0.2 * smooth(0.6, 0.7, u), talons: smooth(0.46, 0.55, u) * (1 - smooth(0.6, 0.7, u)) }), { scale: 0.95 });
        S.flush(ctx);
        const k = win(u, 0.55, 0.8);
        if (live(k)) { cloud(ctx, 122, 90 - 4 * k, 0.6 + k, 0.5 * (1 - k), 9); motes(ctx, t * 3, 124, 76, { n: 22, spread: 34, a: 1 - k }); }
      }),
      airAct('乘风盘旋', 13000, (ctx, t, S) => {
        wind(ctx, t, 0.24, { n: 7, speed: 0.6 });
        cloud(ctx, 156 - 24 * t, 82, 1.2, 0.24, 5); cloud(ctx, 34 - 12 * t, 20, 0.8, 0.18, 25);
        // 进场直线 → 在热气流里盘旋一整圈并爬升 → 沿切线离开
        const R = 58, IN = 150, ARC = TAU * R, OUT = 190, TOTAL = IN + ARC + OUT;
        const path = (v) => {
          const s = v * TOTAL;
          const y = 56 - 30 * smooth(0, 1, v);
          if (s < IN) return [96 - (IN - s), y, R];
          if (s < IN + ARC) { const a = (s - IN) / R; return [96 + R * Math.sin(a), y, R * Math.cos(a)]; }
          return [96 + (s - IN - ARC), y - 26 * ((s - IN - ARC) / OUT) ** 2, R];
        };
        const u = win(t, 0, 0.98);
        const m = flight(path, u, 2600);
        const beat = (1 - smooth(0.08, 0.2, u)) + smooth(0.84, 0.92, u);
        eagle(S, rig(m.pos, m.f, m.d, 0.92, 0.42), t * 34, { amp: 0.03 + 0.4 * beat, raise: 0.2 });
      }),
      airAct('双鹰争空', 11000, (ctx, t, S) => {
        cloud(ctx, 28, 88, 1.2, 0.22, 6); cloud(ctx, 166, 92, 1.4, 0.22, 7); wind(ctx, t, 0.14, { n: 5, speed: 0.5 });
        // 鹰的炫耀飞行：对向掠近 → 下方一只翻身亮爪 → 扣爪翻滚下坠 → 松开拉起
        const LOCK = 0.38, FREE = 0.72, R = 15;
        const drop = (v) => 30 + 40 * v * v;
        const spin = (v) => Math.PI / 2 + TAU * 2 * (0.35 * v + 0.65 * v * v);
        const spinEnd = TAU * 2 * (0.35 + 1.3) / (FREE - LOCK);
        for (const k of [1, -1]) {
          let pos, f, d, talons = 0, amp = 0.4, raise = 0.15, ph = t * 30 + (k > 0 ? 0 : 2);
          if (t < LOCK) {
            const v = t / LOCK, turn = smooth(0.66, 1, v);
            // k=1 低位、自右向左；k=-1 高位、自左向右并俯冲
            const x = 96 + k * 150 * (1 - v) * (1 - v * 0.15);
            const y = k > 0 ? 30 + R + 8 * (1 - v) : 30 - R - 24 * (1 - v) * (1 - v);
            pos = [x, y, 0]; f = [-k, k > 0 ? -0.12 * (1 - v) : 0.6 * (1 - v), 0];
            const roll = k > 0 ? Math.PI * turn : 0;
            d = [0, Math.cos(roll), Math.sin(roll)];
            talons = smooth(0.62, 0.96, v); raise = 0.15 + 0.4 * turn; amp = 0.4 - 0.25 * turn;
          } else if (t < FREE) {
            const v = win(t, LOCK, FREE), a = spin(v) + (k > 0 ? 0 : Math.PI);
            const c = [Math.cos(a), Math.sin(a)];
            pos = [96 + c[0] * R, drop(v) + c[1] * R, 0];
            f = [-Math.sin(a), Math.cos(a), 0]; d = [-c[0], -c[1], 0];
            talons = 1; amp = 0.14; raise = 0.55;
          } else {
            const v = win(t, FREE, 0.98), a = spin(1) + (k > 0 ? 0 : Math.PI);
            const c = [Math.cos(a), Math.sin(a)];
            // 沿松爪瞬间的切线速度飞出，随后被升力拉起
            const vx = -Math.sin(a) * R * spinEnd * 0.26, vy = 40 * 2 / (FREE - LOCK) * 0.26;
            const at = (w) => [96 + c[0] * R + vx * (w * 0.7 + w * w * 0.9), drop(1) + c[1] * R + vy * w * (1 - w) * 1.1 - 36 * w * w, 0];
            pos = at(v);
            f = vsub(at(v + 0.02), at(v - 0.02));
            const roll = k > 0 ? Math.PI * (1 - smooth(0, 0.3, v)) : 0;
            const n = vnorm([-f[1] * Math.sign(f[0] || 1), Math.abs(f[0]), 0]);
            d = [n[0] * Math.cos(roll), n[1] * Math.cos(roll), Math.sin(roll)];
            talons = 1 - smooth(0, 0.2, v); amp = 0.3 + 0.35 * smooth(0, 0.3, v); ph = t * 42;
          }
          // 整体稍向观众偏转，两翼才看得见
          const yaw = (v) => [v[0] * 0.94 - v[2] * 0.34, v[1], v[0] * 0.34 + v[2] * 0.94];
          eagle(S, rig(pos, yaw(f), yaw(d), 0.8, 0.3), ph, { talons, amp, raise });
        }
        S.flush(ctx);
        const q = win(t, LOCK, 0.9);
        if (live(q)) motes(ctx, t * 2.2, 96, 40, { n: 16, spread: 36, drop: 40, a: Math.sin(Math.PI * q) });
      }),
    ],

    crane: [
      airAct('双鹤起舞', 14000, (ctx, t) => {
        sea(ctx, t * 0.2);
        for (let i = 0; i < 30; i++) { const rnd = mulberry32(200 + i), x = i < 15 ? rnd() * 30 : 162 + rnd() * 30, h = 9 + rnd() * 20; ctx.lineWidth = 0.7; ctx.strokeStyle = white(0.4); ctx.beginPath(); ctx.moveTo(x, 100); ctx.quadraticCurveTo(x + 1, 100 - h * 0.7, x + 4 + 2 * Math.sin(t * 6 + i), 100 - h); ctx.stroke(); }
        const S0 = 0.92, floor = 64, foot = 33;
        // 轻跳：起跳下蹲、腾空、落地缓冲
        const hop = (a, b) => { const u = win(t, a, b); return live(u) ? 4 * u * (1 - u) : 0; };
        const crouch = (c) => Math.max(0, 1 - Math.abs(t - c) / 0.022);
        const wave = (a, b) => { const u = win(t, a, b); return live(u) ? Math.sin(Math.PI * u) : 0; };
        const off = win(t, 0.73, 0.99);
        for (const k of [1, -1]) {
          const mine = k > 0 ? [0.42, 0.53] : [0.54, 0.65];
          const jump = hop(mine[0], mine[1]) * 22;
          const dip = Math.max(crouch(mine[0] - 0.012), crouch(mine[1] + 0.012)) * 4;
          const go = Math.max(0, off - (k > 0 ? 0 : 0.06));
          const walk = easeOutCubic(win(t, 0, 0.16));
          // 起飞前后一只鹤转身，两只朝同一方向离开
          const turn = k < 0 ? smooth(0.67, 0.73, t) : 0;
          const face = k > 0 ? 1 : (turn < 0.5 ? -1 : 1) * Math.max(0.25, Math.abs(1 - 2 * turn));
          const x = 96 - k * (33 + 96 * (1 - walk)) + 150 * go * go + 34 * go;
          const y = floor - jump + dip - 30 * go - 62 * go * go;
          const up = smooth(0.0, 0.3, go);
          const dance = Math.max(wave(mine[0] - 0.015, mine[1] + 0.02), k < 0 ? wave(0.66, 0.74) * 0.6 : 0);
          const open = Math.max(wave(0.17, 0.31) * 0.62, dance, smooth(0.69, 0.75, t));
          const flap = go > 0 ? Math.sin(t * 58 + (k > 0 ? 0 : 1.6)) : dance > 0.05 ? 0.45 + 0.55 * Math.sin(t * 70) : 0.42;
          const neck = neckAt([[0, 'stand'], [0.15, 'alert'], [0.23, 'bow'], [0.3, 'bow'], [0.37, 'call'], [0.42, 'call'], [mine[0] + 0.03, 'arch'], [mine[1], 'arch'], [mine[1] + 0.05, k > 0 ? 'call' : 'stand'], [0.71, 'stand'], [0.8, 'fly'], [1, 'fly']].filter((v, i, list) => i === 0 || v[0] > list[i - 1][0]), t);
          let legs = walk < 0.995 ? gait(96 * walk, 13, foot) : [[-4, foot - dip], [4, foot - dip]];
          if (jump > 0.5) legs = [[-6, foot - jump * 0.22], [3, foot - jump * 0.34]];
          if (go > 0) legs = [[-8 - 10 * up, foot - 6 * up], [-2 - 14 * up, foot - 8 * up]];
          craneSide(ctx, x, y, { s: S0, face, pitch: -0.2 * wave(0.42, 0.65) * (dance > 0 ? 1 : 0) - 0.22 * up * (1 - smooth(0.6, 1, go)), neck, open, lift: flap, legs, fly: smooth(0.05, 0.32, go) });
        }
      }),
      airAct('长空列阵', 10500, (ctx, t, S) => {
        cloud(ctx, 44 + 30 * t, 80, 1.3, 0.22, 8); cloud(ctx, 150 + 20 * t, 22, 0.9, 0.2, 9);
        const lead = 262 - 420 * t;
        for (let i = 0; i < 9; i++) {
          const n = Math.ceil(i / 2), side = i % 2 ? 1 : -1;
          const x = lead + n * 27 + 3 * Math.sin(t * 9 + i), y = 50 + (i ? side * n * 10.5 : 0) + 2.4 * Math.sin(t * 14 - n) - 8 * t;
          crane(S, pose({ x, y, z: -n * 12, yaw: Math.PI - 0.18, roll: 0.45, scale: 0.5 }), t * 42 - n * 0.8, { fly: 1, open: 1 });
        }
      }),
      airAct('涉水起飞', 13000, (ctx, t) => {
        sea(ctx, t);
        const floor = 63, foot = 33;
        const ring = (x, k) => { if (live(k)) for (let j = 0; j < 3; j++) { const r = (3 + 26 * k) * (1 - j * 0.25); ctx.strokeStyle = white(0.8 * (1 - k)); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(x, 96, r, r * 0.16, 0, 0, TAU); ctx.stroke(); } };
        // 单脚静立 → 低头啄水 → 抬头张望 → 助跑扇翅 → 离水爬升
        const run = win(t, 0.5, 0.74), dist = 58 * Math.pow(clamp(run, 0, 1), 1.8);
        const air = win(t, 0.74, 0.99), a = clamp(air, 0, 1);
        const x = 48 + dist + 58 * 1.8 / 0.24 * 0.25 * a + 46 * a * a;
        const bounce = live(run) ? -1.6 * Math.abs(Math.sin((dist / 24) * Math.PI)) : 0;
        const y = floor + bounce - 34 * a - 56 * a * a;
        const tuck = 1 - smooth(0.12, 0.18, t);
        let legs = [[lerp(-3, -7, tuck), lerp(foot, 17, tuck)], [3, foot]];
        if (run > 0) legs = gait(dist, 12, foot, 8);
        if (air > 0) legs = [[-9, foot - 5], [-3, foot - 3]];
        const open = smooth(0.48, 0.55, t);
        const flap = Math.sin(run < 1 ? 1.2 + dist / 24 * TAU : t * 62);
        const neck = neckAt([[0, 'stand'], [0.14, 'stand'], [0.24, 'feed'], [0.3, 'feed'], [0.33, 'bow'], [0.36, 'feed'], [0.45, 'alert'], [0.52, 'stand'], [0.6, 'fly'], [1, 'fly']], t);
        const step = Math.floor(dist / 12);
        craneSide(ctx, x, y, { s: 0.98, neck, open, lift: open < 1 ? 0.3 : flap, legs, fly: smooth(0, 0.3, air), pitch: -0.08 * smooth(0, 0.6, run) - 0.14 * a * (1 - smooth(0.5, 1, a)) });
        ring(54, win(t, 0.02, 0.2)); ring(80, win(t, 0.24, 0.42)); ring(82, win(t, 0.34, 0.52));
        if (live(run) && step >= 1) splash(ctx, 48 + step * 12 - 3, (dist - step * 12) / 12 * 0.9, { power: 0.32 + 0.05 * step, seed: 40 + step, y: 96 });
        splash(ctx, 106, win(t, 0.74, 0.9), { power: 0.55, seed: 46, y: 96 });
        ring(110, win(t, 0.76, 0.96));
      }),
    ],

    hummingbird: [
      airAct('花间悬停', 8500, (ctx, t, S) => {
        const fx = stem(ctx, 138, 52, 1.2, t, 30);
        for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3; ctx.fillStyle = white(0.62); ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 11, 52 + Math.sin(a) * 11, 11, 6, a, 0, TAU); ctx.fill(); }
        spot(ctx, fx, 52, 6, 0.95); spot(ctx, fx, 52, 2.6, 0.2);
        const path = route([[-40, 20, 0], [50, 30, 20], [84, 52, 0], [97, 52, 0], [97, 52, 0], [80, 40, 10], [104, 22, 20], [230, -10, 0]]);
        const u = win(t, 0.02, 0.96);
        if (live(u)) {
          const p = path(u), bob = 1.6 * Math.sin(t * 60);
          hummer(S, pose({ x: p.x, y: p.y + bob, z: p.z, yaw: 0.18, pitch: -0.28 + 0.34 * smooth(0.34, 0.5, u) * (1 - smooth(0.62, 0.72, u)), roll: -0.35, scale: 1.45 }), t * 260);
        }
        motes(ctx, t, fx, 58, { n: 9, spread: 22, drop: 30, a: 0.7 * smooth(0.36, 0.5, t) });
      }),
      airAct('闪现悬停', 7000, (ctx, t, S) => {
        const stops = [[-40, 70], [42, 36], [92, 72], [132, 30], [70, 24], [116, 56], [164, 46], [236, 6]];
        const at = (v) => { const f = clamp(v, 0, 0.999) * (stops.length - 1), i = Math.floor(f), k = smooth(0.55, 1, f - i); return [lerp(stops[i][0], stops[i + 1][0], k), lerp(stops[i][1], stops[i + 1][1], k)]; };
        const u = win(t, 0.02, 0.96);
        if (!live(u)) return;
        const p = at(u), q = at(u + 0.02), right = q[0] >= p[0] - 0.5;
        hummer(S, pose({ x: p[0], y: p[1] + Math.sin(t * 80), yaw: right ? 0.2 : Math.PI - 0.2, pitch: -0.25, roll: right ? -0.35 : 0.35, scale: 1.4 }), t * 240);
      }),
      airAct('双雀追逐', 8000, (ctx, t, S) => {
        for (const [x, y, s] of [[30, 66, 0.9], [160, 72, 1.1], [112, 84, 0.8]]) { const fx = stem(ctx, x, y, s, t); blossom(ctx, fx, y, 1.8 * s, t * 0.6); }
        for (const [lag, sc, seed] of [[0, 1.15, 0], [0.09, 0.95, 2]]) {
          const path = (v) => ({ x: -34 + 262 * v + 24 * Math.sin(v * 17 + 1), y: 46 + 24 * Math.sin(v * 12.5), z: 40 * Math.sin(v * 17) });
          fly(S, path, win(t, lag, lag + 0.88), (S2, P) => hummer(S2, P, t * 250 + seed), { scale: sc, roll: -0.35 });
        }
      }),
    ],

    owl: [
      airAct('月下栖枝', 11000, (ctx, t, S) => {
        moon(ctx, 146, 30, 22);
        branch(ctx, [[-6, 92], [40, 84], [82, 80], [124, 82], [156, 76]], 5);
        const leave = smooth(0.7, 0.97, t);
        const turn = Math.sin(Math.PI * 2 * win(t, 0.18, 0.5)) * (live(win(t, 0.18, 0.5)) ? 1 : 0);
        const blink = Math.max(0, 1 - Math.abs(t - 0.14) * 45, 1 - Math.abs(t - 0.55) * 45, 1 - Math.abs(t - 0.6) * 45);
        const open = smooth(0.62, 0.72, t);
        owlFront(ctx, 78, 56 - 70 * leave * leave - 3 * open, 1.02 + 0.9 * leave, { turn, blink, open, flap: open * (0.25 + 0.55 * Math.sin(t * 52)), feet: leave < 0.05 ? 1 : 0 });
        motes(ctx, t * 2, 78, 74, { n: 10, spread: 50, a: smooth(0.68, 0.75, t) });
      }),
      airAct('无声扑来', 9000, (ctx, t) => {
        moon(ctx, 34, 24, 13, 0.7);
        for (let i = 0; i < 40; i++) { const rnd = mulberry32(800 + i); spot(ctx, rnd() * 192, rnd() * 70, 0.7, 0.3 + 0.5 * Math.abs(Math.sin(t * 6 + i))); }
        // 远处高空滑翔 → 持续下降逼近 → 最低点亮爪 → 从头顶掠过
        const at = (v) => {
          const climb = Math.max(0, v - 0.7) / 0.3;
          return [128 - 32 * smooth(0, 0.75, v) - 22 * Math.sin(Math.PI * clamp(v / 0.75, 0, 1)), 18 + 44 * smooth(0, 0.72, v) - 150 * climb * climb, 0.24 * Math.pow(2.3 / 0.24, v)];
        };
        const u = win(t, 0.01, 0.96);
        if (!live(u)) return;
        const [x, y, sc] = at(u), dx = at(u + 0.03)[0] - at(u - 0.03)[0];
        const strike = smooth(0.54, 0.68, u) * (1 - smooth(0.76, 0.86, u));
        const beating = 1 - smooth(0.02, 0.2, u) * (1 - smooth(0.7, 0.8, u));
        const flap = lerp(0.12 + 0.05 * Math.sin(t * 9) + 0.42 * beating * Math.sin(t * 34), 0.62, strike);
        ctx.translate(x, y);
        ctx.rotate(clamp(dx * 0.035, -0.28, 0.28));
        owlFront(ctx, 0, 0, sc, { open: 1, flap, feet: 0 });
        if (strike > 0.02) for (const k of [-6, 6]) {
          const ly = (16 + 16 * strike) * sc, lx = k * (1 + 0.5 * strike) * sc;
          stroke(ctx, [[k * 0.7 * sc, 17 * sc], [lx, ly]], 3 * sc, 0.75);
          for (const d of [-4, 0, 4]) stroke(ctx, [[lx, ly], [lx + d * sc, ly + 5 * sc], [lx + d * 1.2 * sc, ly + 8 * sc]], 1.2 * sc, 1);
        }
      }),
      airAct('掠月', 9000, (ctx, t, S) => {
        moon(ctx, 96, 52, 40);
        branch(ctx, [[198, 96], [168, 90], [146, 94], [126, 90]], 3.4);
        const u = win(t, 0.02, 0.96);
        if (live(u)) {
          const x = -46 + 290 * u, y = 62 - 30 * Math.sin(Math.PI * u), a = 0.15 + 0.6 * Math.sin(u * 19);
          const P = pose({ x, y, pitch: -0.5 * Math.cos(Math.PI * u) * 0.4, roll: -0.55, yaw: 0.2, scale: 1.05 });
          const R = profile([[0, 3], [0.1, 6.4], [0.24, 5.8], [0.45, 6.6], [0.75, 3.8], [1, 1.6]]);
          body(S, P, { L: 30, ry: R, rz: 0.85, color: () => 0.24 });
          birdWings(S, P, { x: 1, s1: 19, s2: 22, c: 17, a1: a, a2: a * 1.25 + 0.15, sweep: 4, alb: 0.22, tip: 0.14, fingers: 5 });
          tailFan(S, P, -12, 8, 7, 0.2);
          fin(S, P, [[9, -5, 3], [12, -11, 3], [13.5, -4.5, 3]], 0.2, 6);
          S.dot(P.at([13, -1.5, 5]), 1.5, 1, 8);
        }
      }),
    ],

    starling: [
      airAct('云团变形', 10000, (ctx, t) => {
        const come = easeOutCubic(win(t, 0, 0.2)), go = easeInCubic(win(t, 0.8, 0.98));
        const rnd = mulberry32(1234);
        for (let i = 0; i < 520; i++) {
          const p = flockPos(i, rnd, t);
          starling(ctx, p.x - 200 * (1 - come) + 220 * go, p.y + 30 * (1 - come) - 40 * go * (p.s), p.s, t * 90 + p.ph, 0.5 + 0.4 * (p.s - 0.55));
        }
      }),
      airAct('聚成长鲸', 11000, (ctx, t) => {
        if (!whaleDots) whaleDots = sampleShape((c) => {
          // 剪影用平面轮廓画，聚成后一眼能认出是鲸
          c.fillStyle = '#fff';
          c.beginPath();
          c.moveTo(42, 54);
          c.bezierCurveTo(44, 30, 74, 24, 102, 33);
          c.bezierCurveTo(122, 39, 132, 47, 146, 46);
          c.bezierCurveTo(148, 34, 158, 24, 174, 23);
          c.bezierCurveTo(168, 31, 166, 36, 162, 41);
          c.bezierCurveTo(168, 42, 176, 46, 180, 56);
          c.bezierCurveTo(166, 52, 158, 50, 150, 55);
          c.bezierCurveTo(132, 64, 114, 72, 94, 73);
          c.bezierCurveTo(68, 76, 46, 68, 42, 54);
          c.fill();
          c.beginPath(); c.moveTo(80, 66); c.quadraticCurveTo(88, 90, 108, 92); c.quadraticCurveTo(96, 80, 98, 68); c.fill();
          c.fillStyle = '#000';
          c.beginPath(); c.arc(62, 53, 3, 0, TAU); c.fill();
          c.lineWidth = 1.6; c.strokeStyle = '#000';
          c.beginPath(); c.moveTo(42, 57); c.quadraticCurveTo(58, 65, 82, 62); c.stroke();
        }, 620, 5);
        const rnd = mulberry32(2222);
        const form = smooth(0.14, 0.4, t), come = easeOutCubic(win(t, 0, 0.14));
        // 成形后先浮游，再腾起、低头、扎进海里
        const jump = win(t, 0.5, 0.82);
        const path = (v) => {
          if (v <= 0) return [112, 46];
          return [112 - 92 * v, 46 - 118 * v + 230 * v * v];
        };
        const j = clamp(jump, 0, 1.25), c = path(j);
        const d0 = path(Math.max(0.001, j - 0.01)), d1 = path(j + 0.01);
        const heading = Math.atan2(d1[1] - d0[1], d1[0] - d0[0]);
        const rot = (heading < 0 ? heading + Math.PI : heading - Math.PI) * smooth(0, 0.18, j);
        const cr = Math.cos(rot), sr = Math.sin(rot);
        sea(ctx, t);
        for (let i = 0; i < whaleDots.length; i++) {
          const p = flockPos(i, rnd, t), q = whaleDots[(i * 7) % whaleDots.length];
          const lx = (q[0] - 108) * 0.66, tail = smooth(-10, 48, lx);
          const ly = (q[1] - 52) * 0.66 + 4.5 * tail * Math.sin(t * 26 - lx * 0.05);
          const tx = c[0] + lx * cr - ly * sr, ty = c[1] + lx * sr + ly * cr + 1.6 * Math.sin(t * 11) * (1 - smooth(0, 0.3, j));
          const x = lerp(p.x - 190 * (1 - come), tx, form), y = lerp(p.y, ty, form);
          if (y > SEA) continue;
          if (form > 0.6) spot(ctx, x, y, 0.55 + 0.3 * p.s, 0.4 + 0.6 * q[2]);
          else starling(ctx, x, y, p.s * 0.9, t * 90 + p.ph, 0.75);
        }
        splash(ctx, 62, win(t, 0.66, 0.84), { power: 1.25, seed: 91, dir: -0.5 });
        splash(ctx, 70, win(t, 0.73, 0.93), { power: 1.45, seed: 92 });
        splash(ctx, 46, win(t, 0.76, 0.95), { power: 0.8, seed: 93, dir: -0.4 });
      }),
      airAct('躲避游隼', 9000, (ctx, t, S) => {
        const hunt = route([[-80, 14, 0], [40, 40, 0], [98, 56, 0], [126, 30, 0], [78, 22, 0], [70, 62, 0], [150, 74, 0], [270, 40, 0]]);
        const u = win(t, 0.14, 0.9), at = live(u) ? hunt(u) : null;
        const come = easeOutCubic(win(t, 0, 0.16)), go = easeInCubic(win(t, 0.82, 0.98));
        const rnd = mulberry32(3456);
        for (let i = 0; i < 460; i++) {
          const p = flockPos(i, rnd, t * 0.6 + 0.2);
          let x = p.x - 200 * (1 - come) - 230 * go, y = p.y - 20 * go;
          if (at) {
            const dx = x - at.x, dy = y - at.y, d = Math.hypot(dx, dy) + 0.01, push = 34 * Math.exp(-((d / 30) ** 2));
            x += (dx / d) * push; y += (dy / d) * push;
          }
          starling(ctx, x, y, p.s, t * 95 + p.ph, 0.45 + 0.4 * (p.s - 0.55));
        }
        if (at) fly(S, hunt, u, (S2, P) => eagle(S2, P, u * 40, { fold: 0.55, amp: 0.3 }), { scale: 0.68 });
      }),
    ],

  };

  const SKY_PACK = {
    id: 'sky', title: '长空',
    names: { eagle: '雄鹰', crane: '仙鹤', hummingbird: '蜂鸟', owl: '猫头鹰', starling: '椋鸟群' },
    acts: SKY_ACTS,
  };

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

  /* 转场：鲲鹏（海 → 天）与 雨落成海（天象 → 海） */

  // 鲲与鹏共用同一组轮廓点，逐点过渡，身体始终是连续的一整只
  const KUN = {
    body: [[47, 3], [42, -7], [30, -13], [14, -14], [-4, -12], [-20, -8], [-34, -4], [-43, -2], [-47, 0], [-43, 2], [-34, 5], [-18, 10], [0, 15], [18, 16], [33, 13], [44, 8]],
    wing: [[21, 6], [15, 14], [7, 22], [-2, 29], [-12, 34], [-9, 29], [-9, 26], [-5, 24], [-3, 21], [2, 17], [7, 13], [9, 9]],
    tail: [[-43, -1], [-49, -5], [-58, -14], [-64, -13], [-59, -5], [-52, 0], [-59, 5], [-64, 13], [-58, 14], [-49, 5], [-43, 1]],
  };
  const PENG = {
    body: [[37, -5], [34, -11], [28, -12], [21, -8], [9, -9], [-5, -8], [-17, -5], [-24, -3], [-28, 0], [-24, 3], [-16, 6], [-4, 10], [10, 11], [20, 7], [28, 1], [35, -1]],
    wing: [[20, -4], [17, -22], [8, -40], [-8, -55], [-34, -66], [-22, -52], [-37, -49], [-23, -40], [-33, -33], [-18, -25], [-15, -13], [-7, -2]],
    tail: [[-22, -3], [-40, -9], [-68, -16], [-60, -7], [-84, -4], [-64, 0], [-80, 9], [-60, 8], [-66, 19], [-40, 10], [-22, 3]],
  };
  const morph = (a, b, m) => a.map((p, i) => [lerp(p[0], b[i][0], m), lerp(p[1], b[i][1], m)]);
  function blob(ctx, pts, fill) {
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    ctx.fillStyle = fill;
    ctx.beginPath();
    const s = mid(pts[pts.length - 1], pts[0]);
    ctx.moveTo(s[0], s[1]);
    pts.forEach((p, i) => { const q = mid(p, pts[(i + 1) % pts.length]); ctx.quadraticCurveTo(p[0], p[1], q[0], q[1]); });
    ctx.fill();
  }
  // 翼：前缘是圆滑曲线，后缘用直线收出一根根飞羽尖
  function wingShape(ctx, pts, v) {
    ctx.fillStyle = gray(v);
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < 4; i++) ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    for (let i = 4; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
  }
  // wm 翼、tm 尾、bm 身首 的变化程度 0..1；beat 扇翅相位
  function kunpengBody(ctx, x, y, o) {
    const { s, ang, wm, tm, bm, beat, clock } = o;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.scale(s, s);
    const flapY = lerp(0.62, Math.cos(beat), smooth(0.55, 1, wm));
    const wing = (phase) => {
      const f = phase === null ? flapY : lerp(0.62, Math.cos(beat - phase), smooth(0.55, 1, wm));
      return morph(KUN.wing, PENG.wing.map((p, i) => [p[0], p[1] * f + (i >= 5 ? 11 * (1 - Math.abs(f)) : 0)]), wm);
    };
    // 远侧翼
    ctx.save();
    ctx.translate(6, -2);
    wingShape(ctx, wing(0.45), 0.34 + 0.1 * wm);
    ctx.restore();
    // 尾叶 → 尾羽
    const wave = Math.sin(clock * 16) * 3;
    const tail = morph(KUN.tail, PENG.tail, tm).map((p, i) => [p[0], p[1] + wave * clamp((-p[0] - 30) / 45, 0, 1)]);
    shape(ctx, tail, 0.6 + 0.2 * tm);
    if (tm > 0.05) for (const k of [-1, 0, 1]) {
      const pts = [];
      for (let i = 0; i <= 14; i++) { const v = i / 14; pts.push([-26 - 92 * tm * v, k * 17 * v + 7 * Math.sin(v * 6 - clock * 22 + k * 2) * v]); }
      for (let i = 1; i < pts.length; i++) stroke(ctx, [pts[i - 1], pts[i]], 0.5 + 3.2 * Math.sin(Math.PI * Math.min(1, i / 14 * 0.86 + 0.14)), 0.75 * tm * (1 - 0.6 * i / 14));
    }
    // 身体：背深腹浅
    const g = ctx.createLinearGradient(0, -14, 0, 16);
    g.addColorStop(0, gray(lerp(0.5, 0.68, bm))); g.addColorStop(0.55, gray(lerp(0.66, 0.8, bm))); g.addColorStop(1, gray(1));
    blob(ctx, morph(KUN.body, PENG.body, bm), g);
    // 鲸的喉腹褶渐渐淡去，颈胸的羽纹浮现
    if (bm < 1) for (let i = 0; i < 6; i++) stroke(ctx, [[43 - i * 2, 5 + i * 1.5], [20 - i * 4, 8 + i * 1.3], [-4 - i * 3, 8 + i]], 0.7, 0);
    if (bm < 1) { ctx.strokeStyle = `rgba(0,0,0,${0.55 * (1 - bm)})`; ctx.lineWidth = 0.7; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(43 - i * 3, 6 + i * 1.6); ctx.quadraticCurveTo(22 - i * 4, 11 + i * 1.3, -4 - i * 3, 9 + i); ctx.stroke(); } }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) if (bm > 0.02) stroke(ctx, [[20 - i * 6 - r * 2, -5 + r * 4], [16 - i * 6 - r * 2, -3 + r * 4]], 0.8, 0.5 * bm);
    // 喙与冠羽
    if (bm > 0.01) {
      shape(ctx, [[35, -9], [35 + 15 * bm, -5], [35 + 14 * bm, -2.5], [35, -2]], bm);
      for (const k of [0, 1, 2]) shape(ctx, [[29 - k * 3, -11], [19 - k * 6, -11 - (8 - k) * bm], [7 - k * 7, -10 - (11 - k * 2.5) * bm], [22 - k * 4, -10]], 0.85 * bm);
    }
    // 近侧翼
    const w = wing(null);
    wingShape(ctx, w, lerp(0.9, 0.8, wm));
    ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 0.8;
    const root = [lerp(w[0][0], w[11][0], 0.5), lerp(w[0][1], w[11][1], 0.5)];
    for (const i of [3, 4, 6, 8]) { ctx.globalAlpha *= 1; ctx.beginPath(); ctx.moveTo(root[0], root[1]); ctx.quadraticCurveTo(lerp(root[0], w[2][0], 0.6), lerp(root[1], w[2][1], 0.6), lerp(root[0], w[i][0], 0.86), lerp(root[1], w[i][1], 0.86)); ctx.stroke(); }
    // 眼
    const ex = lerp(31, 31, bm), ey = lerp(3, -7, bm);
    spot(ctx, ex, ey, 2.2, 1);
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(ex + 0.4, ey, 1.1, 0, TAU); ctx.fill();
    ctx.restore();
  }

  const BRIDGE_ACTS = {
    kunpeng: [
      airAct('北冥有鱼 · 化而为鹏', 14000, (ctx, t) => {
        const base = ctx.globalAlpha;
        const seaA = 1 - smooth(0.5, 0.72, t);
        const wm = smooth(0.3, 0.58, t), tm = smooth(0.4, 0.66, t), bm = smooth(0.46, 0.7, t);
        // 一条连续的航线：破浪而出 → 缓缓改平 → 振翅远去
        const path = route([[18, 150, 0], [44, 108, 0], [70, 68, 0], [90, 54, 0], [102, 56, 0], [118, 50, 0], [166, 24, 0], [288, -44, 0]]);
        const at = (v) => path(v);
        const u = win(t, 0.07, 0.98);
        const p = at(clamp(u, 0, 1)), q = at(clamp(u, 0, 1) + 0.02), r = at(clamp(u, 0, 1) - 0.02);
        const ang = clamp(Math.atan2(q.y - r.y, q.x - r.x), -1.05, 0.2) * (1 - 0.45 * smooth(0.3, 0.55, t));
        // 化形时的光晕与云
        const halo = Math.sin(Math.PI * clamp(win(t, 0.34, 0.76), 0, 1));
        if (halo > 0) {
          glow(ctx, p.x, p.y - 6, 58, 0.34 * halo);
          for (let i = 0; i < 3; i++) { const k = (win(t, 0.34, 0.76) * 1.6 + i / 3) % 1; ctx.strokeStyle = white(0.45 * halo * (1 - k)); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(p.x, p.y - 6, 22 + 70 * k, 0, TAU); ctx.stroke(); }
        }
        const sky = smooth(0.52, 0.72, t);
        cloud(ctx, 30 - 20 * t, 96, 1.6, 0.3 * sky, 61); cloud(ctx, 150 - 34 * t, 102, 1.9, 0.3 * sky, 62); cloud(ctx, 96 - 50 * t, 108, 1.5, 0.28 * sky, 63);
        ctx.globalAlpha = base * seaA; sea(ctx, t * 0.8); ctx.globalAlpha = base;
        if (t < 0.12) { const k = smooth(0.01, 0.1, t); glow(ctx, 36, SEA + 5, 32 * k, 0.5 * k * (1 - smooth(0.09, 0.12, t))); }
        if (u > 0) {
          ctx.save();
          if (t < 0.34) { ctx.beginPath(); ctx.rect(-40, -60, 272, SEA + 60); ctx.clip(); }
          const grow = 0.86 + 0.06 * bm + 0.22 * smooth(0.74, 0.98, t);
          kunpengBody(ctx, p.x, p.y, { s: grow, ang, wm, tm, bm, beat: Math.max(0, t - 0.5) * 46, clock: t });
          ctx.restore();
        }
        splash(ctx, 34, win(t, 0.1, 0.34), { power: 1.3, seed: 71 });
        splash(ctx, 56, win(t, 0.18, 0.42), { power: 0.95, seed: 72 });
        // 水从鳍与翼上成串淌下
        const drip = smooth(0.2, 0.3, t) * (1 - smooth(0.58, 0.72, t));
        if (drip > 0 && FX.water) {
          const rnd = mulberry32(515);
          for (let i = 0; i < 70; i++) {
            const lag = (rnd() + t * 5) % 1, b = at(clamp(u - lag * 0.09, 0, 1));
            const x = b.x + (rnd() - 0.6) * 60, y = b.y + 8 + rnd() * 16 + 40 * lag * lag;
            if (y < SEA) stroke(ctx, [[x, y], [x - 0.6, y + 1.6 + 2 * lag]], 0.8, drip * (1 - lag));
          }
        }
        wind(ctx, t * 3, 0.5 * smooth(0.72, 0.84, t) * (1 - smooth(0.92, 0.98, t)), { n: 12 });
      }),
    ],
    rainsea: [
      airAct('雨落成海', 13500, (ctx, t, S) => {
        const pour = smooth(0.04, 0.24, t) * (1 - smooth(0.48, 0.62, t));
        const level = lerp(116, 84, smooth(0.16, 0.48, t)) + 40 * smooth(0.9, 0.99, t);
        storm(ctx, t, smooth(0, 0.18, t) * (1 - smooth(0.42, 0.6, t)));
        rain(ctx, t, { n: Math.round(240 * pour), a: 0.7, len: 9, floor: Math.min(100, level) });
        const wave = (x, k) => level + 2.2 * Math.sin(x * 0.07 + t * 22 + k) + 1 * Math.sin(x * 0.19 - t * 31);
        // 新海里，鲸沿抛物线跃起，再头朝下扎回水中
        ctx.save();
        ctx.translate(0, level - SEA);
        if (t > 0.5 && t < 0.94) jumper(ctx, S, t, {
          a: 0.52, b: 0.86, path: leap(40, 150, 48, 26),
          model: (S2, P, u) => humpback(S2, P, u * 10 + 0.5, 2.4),
          len: 96, arch: 0.95, scale: 0.96, seed: 75, power: 1.25, yaw: 0.28, roll: -0.06, turn: 0.3,
          twist: (u) => -0.95 * smooth(0.16, 0.5, u) * (1 - 0.35 * smooth(0.72, 0.95, u)),
        });
        ctx.restore();
        for (let layer = 0; layer < 3; layer++) {
          const pts = [];
          for (let x = -4; x <= 196; x += 4) pts.push([x, wave(x, layer * 2.1) + layer * 6]);
          stroke(ctx, pts, 1.7 - layer * 0.35, 0.95 - layer * 0.2);
          shape(ctx, [[-4, 112], ...pts, [196, 112]], 0.1);
        }
        if (level < 100) ripples(ctx, t, 0.4 * pour, 83);
      }),
    ],
  };

  const BRIDGE_PACK = {
    id: 'bridge', title: '转场',
    names: { kunpeng: '鲲鹏', rainsea: '雨落成海' },
    acts: BRIDGE_ACTS,
  };

  /* 场景注册表：把各主题包合成一张角色表，并约定轮演时的转场 */

  const SCENES = [OCEAN_PACK, SKY_PACK, WEATHER_PACK, BRIDGE_PACK];
  const SCENE_IDS = ['ocean', 'sky', 'weather', 'all', 'bridge'];
  const SCENE_LABELS = { ocean: '海洋', sky: '长空', weather: '天象', all: '全部轮演', bridge: '转场' };
  // 全部轮演：海 →（鲲鹏）→ 天 → 天象 →（雨落成海）→ 海
  const TOUR = [{ scene: 'ocean', then: 'kunpeng' }, { scene: 'sky', then: null }, { scene: 'weather', then: 'rainsea' }];
  const TOUR_SHOWS = 3;

  const PACK = {
    ...OCEAN_PACK,
    names: Object.assign({}, ...SCENES.map((s) => s.names)),
    acts: Object.assign({}, ...SCENES.map((s) => s.acts)),
  };
  const sceneRoster = (id) => {
    const pack = SCENES.find((s) => s.id === id);
    return pack ? Object.keys(pack.acts) : Object.keys(PACK.acts).filter((k) => !BRIDGE_PACK.acts[k]);
  };
  const sceneOf = (creature) => (SCENES.find((s) => s.acts[creature]) || OCEAN_PACK).id;

  /* ═══════════════════════════ 填充效果：同一份“墨量帧”，不同的印法 ═══════════════════════════
   * 每个效果 (g, env)：g 是离屏画布，env = { ink, left, top, width, height, cell, color, p, sample }
   * sample(gx, gy) 返回网格坐标处的墨量 0..1。要加新效果，往 EFFECTS 里加一项即可。
   */
  const GRID = { width: 192, height: 108 };
  const MAX_RADIUS = 107, MAX_INK = 214;

  function makeSampler(ink, gamma) {
    const at = (x, y) => (x < 0 || y < 0 || x >= GRID.width || y >= GRID.height ? 0 : ink[(y * GRID.width + x) * 4 + 1] / MAX_INK);
    return (gx, gy) => {
      const x = Math.floor(gx - 0.5), y = Math.floor(gy - 0.5), u = gx - 0.5 - x, v = gy - 0.5 - y;
      const a = at(x, y) * (1 - u) + at(x + 1, y) * u, b = at(x, y + 1) * (1 - u) + at(x + 1, y + 1) * u;
      const value = a * (1 - v) + b * v;
      return value <= 0.02 ? 0 : Math.pow(Math.min(1, value), gamma);
    };
  }

  // 以固定步长（屏幕像素）遍历画面，可旋转网屏
  function screen(env, step, angle, visit) {
    const { width, height, left, top, sample } = env;
    const c = Math.cos(angle), s = Math.sin(angle), cx = width / 2, cy = height / 2;
    const R = Math.hypot(width, height) / 2, n = Math.ceil(R / step);
    for (let j = -n; j <= n; j++) {
      for (let i = -n; i <= n; i++) {
        const x = cx + (i * c - j * s) * step, y = cy + (i * s + j * c) * step;
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        const v = sample((x / width) * GRID.width, (y / height) * GRID.height);
        if (v > 0) visit(left + x, top + y, v, i, j);
      }
    }
  }
  const hash = (i, j) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };

  function maskFill(paintSheet) {
    const sheet = document.createElement('canvas'), mask = document.createElement('canvas');
    mask.width = GRID.width; mask.height = GRID.height;
    const matte = mask.getContext('2d'), alpha = matte.createImageData(GRID.width, GRID.height);
    let key = '';
    return (g, env) => {
      const k = [env.width, env.strong, env.p.density, env.p.size].join('|');
      if (k !== key) {
        key = k;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        sheet.width = Math.ceil(env.width * dpr); sheet.height = Math.ceil(env.height * dpr);
        const pen = sheet.getContext('2d');
        pen.setTransform(dpr, 0, 0, dpr, 0, 0);
        pen.fillStyle = pen.strokeStyle = env.strong;
        paintSheet(pen, env);
      }
      for (let i = 0; i < GRID.width * GRID.height; i++) alpha.data[i * 4 + 3] = Math.min(255, Math.pow(env.ink[i * 4 + 1] / MAX_INK, env.p.gamma) * 255);
      matte.putImageData(alpha, 0, 0);
      g.drawImage(sheet, env.left, env.top, env.width, env.height);
      g.globalCompositeOperation = 'destination-in';
      g.drawImage(mask, env.left, env.top, env.width, env.height);
      g.globalCompositeOperation = 'source-over';
    };
  }

  const EFFECTS = [
    { id: 'dots', name: '点阵', draw(g, env) {
      screen(env, env.cell * env.p.density, 0, (x, y, v) => {
        g.globalAlpha = Math.min(1, v * 1.0);
        g.beginPath();
        g.arc(x, y, (MAX_RADIUS / 255) * 1.8 * Math.sqrt(v) * env.cell * env.p.density * env.p.size, 0, TAU);
        g.fill();
      });
    } },
    { id: 'halftone', name: '半调网点', angled: true, draw(g, env) {
      const step = env.cell * 1.55 * env.p.density;
      g.beginPath();
      screen(env, step, (env.p.angle * Math.PI) / 180, (x, y, v) => {
        const r = Math.sqrt(v) * step * 0.66 * env.p.size;
        if (r < 0.35) return;
        g.moveTo(x + r, y);
        g.arc(x, y, r, 0, TAU);
      });
      g.fill();
    } },
    { id: 'blocks', name: '方块', draw(g, env) {
      const step = env.cell * 1.7 * env.p.density;
      screen(env, step, 0, (x, y, v) => {
        const d = Math.min(step - 0.8, step * Math.sqrt(v) * env.p.size);
        g.fillRect(x - d / 2, y - d / 2, d, d);
      });
    } },
    { id: 'cross', name: '十字绣', draw(g, env) {
      const step = env.cell * 1.8 * env.p.density;
      g.lineCap = 'round';
      g.lineWidth = Math.max(0.6, step * 0.16 * env.p.size);
      g.beginPath();
      screen(env, step, 0, (x, y, v) => {
        const d = step * 0.4 * Math.min(1, 0.35 + v * 0.75);
        g.moveTo(x - d, y - d); g.lineTo(x + d, y + d);
        if (v > 0.3) { g.moveTo(x + d, y - d); g.lineTo(x - d, y + d); }
      });
      g.stroke();
    } },
    { id: 'stipple', name: '点描', draw(g, env) {
      const step = env.cell * 0.68 * env.p.density;
      g.beginPath();
      screen(env, step, 0, (x, y, v, i, j) => {
        if (hash(i, j) > v * 0.9) return;
        const px = x + (hash(j, i) - 0.5) * step * 1.6, py = y + (hash(i + 7, j) - 0.5) * step * 1.6;
        const r = step * 0.34 * env.p.size;
        g.moveTo(px + r, py);
        g.arc(px, py, r, 0, TAU);
      });
      g.fill();
    } },
    { id: 'hatch', name: '版画排线', angled: true, draw(g, env) {
      const gap = env.cell * 1.5 * env.p.density, seg = Math.max(2, gap * 0.6);
      // 墨量越大，叠的线层越多
      for (const [turn, floor] of [[0, 0.04], [Math.PI / 2, 0.42], [Math.PI / 4, 0.68]]) {
        const a = (env.p.angle * Math.PI) / 180 + turn, c = Math.cos(a), s = Math.sin(a);
        const R = Math.hypot(env.width, env.height) / 2;
        g.lineWidth = Math.max(0.5, gap * 0.2 * env.p.size);
        g.beginPath();
        for (let off = -R; off <= R; off += gap) {
          let pen = false;
          for (let d = -R; d <= R; d += seg) {
            const x = env.width / 2 + d * c - off * s, y = env.height / 2 + d * s + off * c;
            const on = x >= 0 && y >= 0 && x < env.width && y < env.height && env.sample((x / env.width) * GRID.width, (y / env.height) * GRID.height) > floor;
            if (on && !pen) g.moveTo(env.left + x, env.top + y);
            else if (on) g.lineTo(env.left + x, env.top + y);
            pen = on;
          }
        }
        g.stroke();
      }
    } },
    { id: 'contour', name: '等高线', draw(g, env) {
      const res = 1.6 / Math.max(0.6, env.p.density), W = Math.round(GRID.width * res), H = Math.round(GRID.height * res);
      const field = new Float32Array((W + 1) * (H + 1));
      for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++) field[j * (W + 1) + i] = env.sample(i / res, j / res);
      const sx = env.width / W, sy = env.height / H;
      g.lineCap = 'round';
      [0.08, 0.28, 0.46, 0.64, 0.82].forEach((level, n) => {
        g.lineWidth = (n ? 0.8 : 1.5) * env.p.size;
        g.beginPath();
        for (let j = 0; j < H; j++) {
          for (let i = 0; i < W; i++) {
            const a = field[j * (W + 1) + i], b = field[j * (W + 1) + i + 1], c = field[(j + 1) * (W + 1) + i + 1], d = field[(j + 1) * (W + 1) + i];
            const pts = [];
            const edge = (p, q, x0, y0, x1, y1) => { if ((p > level) !== (q > level)) { const k = (level - p) / (q - p); pts.push([env.left + (x0 + (x1 - x0) * k) * sx, env.top + (y0 + (y1 - y0) * k) * sy]); } };
            edge(a, b, i, j, i + 1, j); edge(b, c, i + 1, j, i + 1, j + 1); edge(c, d, i + 1, j + 1, i, j + 1); edge(d, a, i, j + 1, i, j);
            for (let k = 0; k + 1 < pts.length; k += 2) { g.moveTo(pts[k][0], pts[k][1]); g.lineTo(pts[k + 1][0], pts[k + 1][1]); }
          }
        }
        g.stroke();
      });
    } },
    { id: 'ascii', name: '字符画', draw(g, env) {
      const ramp = '.,:;-=+*x%#@', step = env.cell * 1.75 * env.p.density;
      g.font = `600 ${(step * 1.3 * env.p.size).toFixed(1)}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      screen(env, step, 0, (x, y, v) => g.fillText(ramp[Math.min(ramp.length - 1, Math.floor(v * ramp.length))], x, y));
    } },
    { id: 'code', name: '代码字', draw: maskFill((pen, env) => {
      const size = 7 * env.p.density;
      pen.font = `500 ${size}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
      pen.textBaseline = 'middle';
      const rnd = mulberry32(0x9e3779b9);
      for (let y = size; y < env.height; y += size * 1.2) {
        for (let x = -rnd() * size * 10; x < env.width;) {
          const text = PACK.phrases[Math.floor(rnd() * PACK.phrases.length)];
          pen.globalAlpha = 0.65 + rnd() * 0.35;
          pen.fillText(text, x, y);
          x += pen.measureText(text).width + size * (0.35 + rnd() * 0.65);
        }
      }
    }) },
    { id: 'lines', name: '水纹', draw: maskFill((pen, env) => {
      const period = 5.4 * env.p.density, rnd = mulberry32(0x51ed270b);
      pen.lineCap = 'round';
      for (let y = period * 0.5; y < env.height + period; y += period) {
        for (let x = -rnd() * 48; x < env.width;) {
          const seg = 24 + rnd() * 96, amp = 0.35 + rnd() * 0.6, wl = 30 + rnd() * 48, phase = rnd() * TAU;
          pen.globalAlpha = 0.55 + rnd() * 0.45;
          pen.lineWidth = (0.9 + rnd()) * env.p.size;
          pen.beginPath();
          for (let d = 0; d <= seg; d += 3) {
            const px = x + d, py = y + Math.sin((px / wl) * TAU + phase) * amp + Math.sin((px / (wl * 0.37)) * TAU + phase * 1.7) * amp * 0.35;
            if (d === 0) pen.moveTo(px, py); else pen.lineTo(px, py);
          }
          pen.stroke();
          x += seg + 2 + rnd() * 9;
        }
      }
    }) },
  ];

/* 三套纸墨：只负责色彩与质感，不含任何动效逻辑。
   所有颜色通过 DSH 的 alias token 注入，因此按钮、弹层、侧栏、输入框会一起换纸。 */
const PAPERS = {
  white: {
    id: 'white', label: '白纸', scheme: 'light', blend: 'multiply',
    defaultInk: '#234a6b', grain: 0, grainBlend: 'multiply', vignette: 'transparent',
    fontText: '',
    inks: { indigo: '#2747b0', vermilion: '#c4432b', pine: '#1f7a63', amber: '#c98a1b', sepia: '#6b4b32' },
    palette: ['#2747b0', '#c4432b', '#1f7a63', '#c98a1b', '#6b4b32'],
    ui: {
      panelBg: '#ffffff', fg: '#1f2328', muted: '#5f6975', faint: '#8a94a3',
      border: 'rgba(15,23,42,.12)', accent: '#234a6b', chipBg: '#f2f4f7', chipActive: '#234a6b',
      chipActiveFg: '#ffffff', inputBg: '#ffffff', shadow: '0 18px 50px rgba(15,23,42,.16)',
    },
    p: {
      bg: '#ffffff', sidebar: '#ffffff', layer1: '#ffffff', layer2: '#f5f6f8', layer3: '#eceef2',
      overlay: '#ffffff', module: '#fafbfc', card: '#ffffff', cardHover: '#f4f6f8',
      tile: 'rgba(17,24,39,.035)', input: '#ffffff', bubble: '#f1f3f5', bubbleHi: '#e8ebef',
      selector: '#f3f5f7', active: 'rgba(17,24,39,.06)', activeAccent: 'rgba(17,24,39,.10)',
      text: '#1f2328', text2: '#4b5563', text3: '#6b7280', caption: '#8a94a3',
      accent: '#234a6b', accentHover: '#1a3852', accentSoft: '#e3ecf5', onAccent: '#ffffff',
      buttonDimmed: '#c5d0dc', selection: 'rgba(35,74,107,.20)',
      border1: 'rgba(15,23,42,.06)', border2: 'rgba(15,23,42,.10)', border3: 'rgba(15,23,42,.14)',
      border4: 'rgba(15,23,42,.20)', selected: '#3c5e7a',
      error: '#b42318', errorSoft: '#fdecea', success: '#2f7a57', successSoft: '#e6f4ec',
      warn: '#9a5b10', warnSoft: '#fbf0dc', idle: '#98a2b3', done: '#6d5bb8', business: '#234a6b', link: '#234a6b',
      codeBg: '#f5f6f8', codeBanner: '#eef0f3', inlineCode: '#eef1f4',
      toastBg: '#20242b', toastLabel: '#f8fafc', toastAction: '#f6c86f',
      tooltipBg: '#20242b', tooltipLabel: '#f8fafc',
      hovercardBg: '#20242b', hovercardLabel: '#f8fafc', hovercardLabel2: '#cbd5e1', hovercardLabel3: '#94a3b8',
    },
  },
  black: {
    id: 'black', label: '黑纸', scheme: 'dark', blend: 'screen',
    defaultInk: '#e6c88f', grain: 0.055, grainBlend: 'soft-light', vignette: 'rgba(0,0,0,.24)',
    fontText: '',
    inks: { indigo: '#7ea6ff', vermilion: '#ff8a6e', pine: '#7fd6b0', amber: '#f0c060', sepia: '#d9b48a' },
    palette: ['#7ea6ff', '#ff8a6e', '#7fd6b0', '#f0c060', '#d9b48a'],
    ui: {
      panelBg: 'rgba(28,29,31,.95)', fg: '#efe8d8', muted: '#a8a092', faint: '#777168',
      border: 'rgba(240,225,195,.16)', accent: '#d6a35c', chipBg: '#2c2e31', chipActive: '#d6a35c',
      chipActiveFg: '#1a1815', inputBg: '#1b1d1f', shadow: '0 22px 60px rgba(0,0,0,.48)',
    },
    p: {
      bg: '#151618', sidebar: '#111214', layer1: '#1d1f22', layer2: '#24272b', layer3: '#2b2f34',
      overlay: '#25282c', module: '#1c1e21', card: '#1d2023', cardHover: '#262a2e',
      tile: 'rgba(255,244,222,.05)', input: '#1e2023', bubble: '#25282c', bubbleHi: '#30343a',
      selector: '#272a2e', active: 'rgba(255,240,210,.07)', activeAccent: 'rgba(255,240,210,.12)',
      text: '#eee6d6', text2: '#bdb3a2', text3: '#938a7c', caption: '#7a7268',
      accent: '#d9a760', accentHover: '#e9bb79', accentSoft: '#3b2f1f', onAccent: '#1a1712',
      buttonDimmed: '#5a4a32', selection: 'rgba(217,167,96,.25)',
      border1: 'rgba(255,240,215,.07)', border2: 'rgba(255,240,215,.12)', border3: 'rgba(255,240,215,.17)',
      border4: 'rgba(255,240,215,.23)', selected: '#c89a58',
      error: '#e5806f', errorSoft: '#3d2420', success: '#7fbd95', successSoft: '#1e3127',
      warn: '#e0b263', warnSoft: '#3b2f1c', idle: '#817b70', done: '#b9a1d8', business: '#86aef2', link: '#e6bb7b',
      codeBg: '#1c1e21', codeBanner: '#24272b', inlineCode: '#2a2d31',
      toastBg: '#2d3034', toastLabel: '#f5ebd7', toastAction: '#e6bb7b',
      tooltipBg: '#2d3034', tooltipLabel: '#f5ebd7',
      hovercardBg: '#26292d', hovercardLabel: '#f5ebd7', hovercardLabel2: '#c7bba7', hovercardLabel3: '#9a9082',
    },
  },
  parchment: {
    id: 'parchment', label: '羊皮卷', scheme: 'light', blend: 'multiply',
    defaultInk: '#5a3424', grain: 0.085, grainBlend: 'multiply', vignette: 'rgba(82,45,15,.16)',
    fontText: '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", Georgia, serif',
    inks: { indigo: '#324b7a', vermilion: '#b23b25', pine: '#3b6b4f', amber: '#a56b1f', sepia: '#5a3424' },
    palette: ['#324b7a', '#b23b25', '#3b6b4f', '#a56b1f', '#5a3424'],
    ui: {
      panelBg: 'rgba(247,235,210,.95)', fg: '#3a2a1c', muted: '#7a6248', faint: '#9a8266',
      border: 'rgba(90,60,30,.20)', accent: '#7a3f24', chipBg: '#ead9b8', chipActive: '#7a3f24',
      chipActiveFg: '#fff6e4', inputBg: '#f8efdc', shadow: '0 18px 50px rgba(60,35,10,.24)',
    },
    p: {
      bg: '#eadcbf', sidebar: '#e3d2b0', layer1: '#f3e8d0', layer2: '#e6d5b5', layer3: '#dbc7a2',
      overlay: '#f5ebd6', module: '#e0cfad', card: '#f3e7ce', cardHover: '#ead9ba',
      tile: 'rgba(255,246,226,.6)', input: '#f4e9d2', bubble: '#e7d4ae', bubbleHi: '#dbc295',
      selector: '#e4d1ad', active: 'rgba(94,58,25,.09)', activeAccent: 'rgba(94,58,25,.15)',
      text: '#332419', text2: '#5f4a36', text3: '#7d654c', caption: '#92795f',
      accent: '#7a3f24', accentHover: '#5e2d18', accentSoft: '#e0c7a5', onAccent: '#fff6e4',
      buttonDimmed: '#d8c19d', selection: 'rgba(122,63,36,.22)',
      border1: 'rgba(85,55,25,.09)', border2: 'rgba(85,55,25,.15)', border3: 'rgba(85,55,25,.22)',
      border4: 'rgba(85,55,25,.30)', selected: '#7a3f24',
      error: '#a23a2c', errorSoft: '#eed3c4', success: '#3e6a4a', successSoft: '#d8e0c4',
      warn: '#9a6218', warnSoft: '#efdcb7', idle: '#a08a6c', done: '#71547f', business: '#7a3f24', link: '#7a3f24',
      codeBg: '#e6d5b5', codeBanner: '#dbc7a2', inlineCode: '#e5d1ad',
      toastBg: '#3a2a1d', toastLabel: '#fff4df', toastAction: '#f2c985',
      tooltipBg: '#3a2a1d', tooltipLabel: '#fff4df',
      hovercardBg: '#3a2a1d', hovercardLabel: '#fff4df', hovercardLabel2: '#e8d5b8', hovercardLabel3: '#c5ad8c',
    },
  },
};

function paperTokens(paper) {
  const p = paper.p;
  const dark = paper.scheme === 'dark';
  const tokens = {
    '--dsw-alias-bg-base': p.bg,
    '--dsw-alias-bg-layer-1': p.layer1,
    '--dsw-alias-bg-layer-2': p.layer2,
    '--dsw-alias-bg-layer-3': p.layer3,
    '--dsw-alias-bg-overlay': p.overlay,
    '--dsw-alias-bg-module-platform': p.module,
    '--dsw-alias-bg-skeleton': p.active,
    '--dsw-alias-bg-multi-select': p.layer2,
    '--dsw-alias-bg-document-preview': p.layer2,
    '--dsw-alias-bg-document-selection': p.selection,
    '--dsw-specific-sidebar-fill': p.sidebar,
    '--dsw-specific-bubble': p.bubble,
    '--dsw-specific-bubble-highlight': p.bubbleHi,
    '--dsw-specific-input-major': p.input,
    '--dsw-specific-login-input': p.layer1,
    '--dsw-menu-surface-fill': p.overlay,
    '--dsw-specific-menu': p.overlay,
    '--dsw-specific-selector': p.selector,
    '--dsw-specific-sidebar-nav-item-active': p.active,
    '--dsw-specific-sidebar-nav-item-active-accent': p.accentSoft,
    '--dsw-specific-tip': p.layer2,
    '--dsw-specific-guide-hero': p.layer2,
    '--dsw-specific-file-upload-track': p.border2,
    '--dsw-specific-sidebar-right-flash': p.accent,
    '--dsw-alias-card-fill': p.card,
    '--dsw-alias-card-fill-hover': p.cardHover,
    '--dsw-alias-card-tile-fill': p.tile,
    '--dsw-alias-button-primary-fill': p.accent,
    '--dsw-alias-button-primary-hover': p.accentHover,
    '--dsw-alias-button-primary-dimmed': p.buttonDimmed,
    '--dsw-alias-button-elevated-fill': p.layer1,
    '--dsw-alias-button-floating-fill': p.layer1,
    '--dsw-alias-button-floating-hover': p.layer2,
    '--dsw-alias-button-contrast-fill': p.text,
    '--dsw-alias-button-ghost-active-fill': p.active,
    '--dsw-alias-button-ghost-active-hover': p.activeAccent,
    '--dsw-alias-button-ghost-active-border': p.border4,
    '--dsw-alias-button-info-fill': p.accent,
    '--dsw-alias-button-info-hover': p.accentHover,
    '--dsw-alias-border-l1': p.border1,
    '--dsw-alias-border-l2': p.border2,
    '--dsw-alias-border-l3': p.border3,
    '--dsw-alias-border-l4': p.border4,
    '--dsw-alias-border-l2-darkmode-thin': p.border2,
    '--dsw-alias-border-inverted': p.border1,
    '--dsw-alias-border-inverted2': p.border1,
    '--dsw-alias-border-selected': p.selected,
    '--dsw-alias-brand-primary': p.accent,
    '--dsw-alias-brand-primary-invert': p.text,
    '--dsw-alias-brand-primary-new-colorprimary-new-color': p.accent,
    '--dsw-alias-brand-text': p.accent,
    '--dsw-alias-label-primary': p.text,
    '--dsw-alias-label-secondary': p.text2,
    '--dsw-alias-label-tertiary': p.text3,
    '--dsw-alias-label-caption': p.caption,
    '--dsw-alias-label-dimmed': p.text3,
    '--dsw-alias-label-primary-dimmed': p.text,
    '--dsw-alias-label-primary-bluish': p.text,
    '--dsw-alias-label-primary-foreground': dark ? p.onAccent : p.onAccent,
    '--dsw-alias-label-primary-inverted': dark ? p.onAccent : p.onAccent,
    '--dsw-alias-label-on-color': paper.id === 'white' ? '#ffffff' : '#fffaf0',
    '--dsw-alias-label-shimmer': p.border3,
    '--dsw-alias-label-deep-diving': p.accent,
    '--dsw-alias-label-deep-diving-shimmer': p.accentSoft,
    '--dsw-alias-label-document-preview': p.text2,
    '--dsw-alias-menu-icon': p.text2,
    '--dsw-alias-link': p.link,
    '--dsw-alias-interactive-bg-hover': p.active,
    '--dsw-alias-interactive-bg-active': p.activeAccent,
    '--dsw-alias-interactive-bg-hover-accent': p.activeAccent,
    '--dsw-alias-interactive-bg-hover-solid': p.layer2,
    '--dsw-alias-interactive-bg-hover-danger': p.errorSoft,
    '--dsw-alias-state-business-primary': p.business,
    '--dsw-alias-state-business-tertiary': p.accentSoft,
    '--dsw-alias-state-done-primary': p.done,
    '--dsw-alias-state-error-primary': p.error,
    '--dsw-alias-state-error-secondary': p.error,
    '--dsw-alias-state-idle-primary': p.idle,
    '--dsw-alias-state-success-primary': p.success,
    '--dsw-alias-state-success-secondary': p.success,
    '--dsw-alias-state-success-tertiary': p.successSoft,
    '--dsw-alias-state-warn-label': p.warn,
    '--dsw-alias-state-warn-primary': p.warn,
    '--dsw-alias-state-warn-secondary': p.warn,
    '--dsw-alias-state-warn-tertiary': p.warnSoft,
    '--dsw-alias-markdown-code-block': p.codeBg,
    '--dsw-alias-markdown-code-block-banner': p.codeBanner,
    '--dsw-alias-markdown-inline-code': p.inlineCode,
    '--dsw-alias-markdown-tag': p.accentSoft,
    '--dsw-alias-markdown-citation': p.accent,
    '--dsw-alias-markdown-code-segment-selected': p.activeAccent,
    '--dsw-alias-markdown-code-segment-unselected': 'transparent',
    '--dsw-alias-scrollbar-bg-l1': 'transparent',
    '--dsw-alias-scrollbar-bg-l2': p.border3,
    '--dsw-alias-scrollbar-hover-l1': p.active,
    '--dsw-alias-scrollbar-hover-l2': p.border4,
    '--dsw-alias-toast-bg': p.toastBg,
    '--dsw-alias-toast-label': p.toastLabel,
    '--dsw-alias-toast-action': p.toastAction,
    '--dsw-alias-tooltip-bg': p.tooltipBg,
    '--dsw-alias-tooltip-key-bg': p.activeAccent,
    '--dsw-alias-tooltip-label': p.tooltipLabel,
    '--dsw-alias-hovercard-bg': p.hovercardBg,
    '--dsw-alias-hovercard-label-primary': p.hovercardLabel,
    '--dsw-alias-hovercard-label-secondary': p.hovercardLabel2,
    '--dsw-alias-hovercard-label-tertiary': p.hovercardLabel3,
    '--dsw-alias-hovercard-state-done': p.done,
    '--dsw-alias-hovercard-state-error': p.error,
    '--dsw-alias-illustration-background': p.layer2,
    '--dsw-alias-illustration-backing': p.layer3,
    '--dsw-alias-illustration-detail': p.text3,
    '--dsw-alias-illustration-surface': p.layer2,
    '--dsw-alias-illustration-inset': p.layer1,
    '--dsw-alias-illustration-shadow': p.border2,
    '--dsw-alias-switch-thumb': p.layer1,
    '--dsw-alias-trajectory-accent': p.accent,
    '--dsw-alias-turn-trigger-bg': p.codeBg,
    '--dsw-alias-turn-trigger-bg-hover': p.active,
    '--dsw-alias-menu-group-header-fill': p.overlay,
    '--dsw-alias-chart-messages': p.accent,
    '--dsw-alias-chart-system': p.text3,
    '--dsw-alias-chart-tools': p.done,
  };
  return tokens;
}

function paperCss(paper) {
  const ui = paper.ui;
  return [
    `--dsdot-panel-bg:${ui.panelBg}`,
    `--dsdot-fg:${ui.fg}`,
    `--dsdot-muted:${ui.muted}`,
    `--dsdot-faint:${ui.faint}`,
    `--dsdot-border:${ui.border}`,
    `--dsdot-accent:${ui.accent}`,
    `--dsdot-chip-bg:${ui.chipBg}`,
    `--dsdot-chip-active:${ui.chipActive}`,
    `--dsdot-chip-active-fg:${ui.chipActiveFg}`,
    `--dsdot-input-bg:${ui.inputBg}`,
    `--dsdot-shadow:${ui.shadow}`,
    `--dsdot-grain-opacity:${paper.grain}`,
    `--dsdot-grain-blend:${paper.grainBlend}`,
    `--dsdot-vignette:${paper.vignette}`,
  ].join(';');
}

/* DSH 客户端侧的全窗口点阵纸墨覆盖层。
   引擎来自 dot-stage 的公开源码（kit / stage / ocean / fills），这里只换播放器、调度器和外壳。 */

const DS_STORAGE = 'dot-stage-skin:v1';
const DS_FPS = 24;
const DS_DEFAULTS = {
  paper: 'white', ink: '#234a6b', scene: 'ocean', creature: 'random', act: 'random', effect: 'auto', dir: 'random',
  speed: 1, opacity: 26, density: 1, size: 1, gamma: 1, angle: 45, zoom: 1, zoomFree: true, animalScale: 1, offset: 0,
  auto: true, intervalMin: 14, intervalMax: 28, water: true, bubbles: true, trail: false,
};

const DS_SLIDERS = [
  ['speed', '速度', 0.4, 2.2, 0.05, (v) => v.toFixed(2) + '×'],
  ['opacity', '墨量', 6, 70, 1, (v) => Math.round(v) + '%'],
  ['density', '网格疏密', 0.6, 2.2, 0.05, (v) => v.toFixed(2)],
  ['size', '点线粗细', 0.5, 1.8, 0.05, (v) => v.toFixed(2)],
  ['gamma', '反差', 0.5, 2.2, 0.05, (v) => v.toFixed(2)],
  ['angle', '网角', 0, 90, 1, (v) => Math.round(v) + '°'],
  ['zoom', '舞台大小', 0.3, 1.6, 0.05, (v) => v.toFixed(2) + '×'],
  ['animalScale', '动物大小', 0.5, 2, 0.05, (v) => v.toFixed(2) + '×'],
  ['offset', '上下', -25, 25, 1, (v) => String(Math.round(v))],
];
const DS_INKS = [['theme', '自定'], ['white', '素白'], ['black', '玄墨'], ['indigo', '靛蓝'], ['vermilion', '朱砂'], ['pine', '松绿'], ['amber', '琥珀'], ['random', '随机']];
const DS_FIXED_INKS = { white: '#ffffff', black: '#000000' };
const DS_DIRS = [['random', '随机'], ['right', '左 → 右'], ['left', '右 → 左']];

// 只有会转身的动物才有左右朝向：转场（鲲鹏、雨落成海）固定不镜像；
// 天象也没有朝向，而且烟花「智能绽放」拼出的 AI 字样被镜像后会变成反字。
function dsMirrorFor(scene, dir) {
  if (scene !== 'ocean' && scene !== 'sky') return false;
  if (dir === 'left') return true;
  if (dir === 'right') return false;
  return Math.random() < 0.5;
}

// 墨色解析：theme 是旧版「随纸」留下的兼容值，加载时会迁移成当前纸的默认色；
// random 在完整 24 位 RGB 里等概率取一个颜色，不再是纸面色板里的有限几色。
function dsRandomInk() {
  const bytes = new Uint8Array(3);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < 3; i++) bytes[i] = Math.floor(Math.random() * 256);
  return '#' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}
function dsInkColor(paper, value) {
  if (!value || value === 'theme') return paper.defaultInk;
  if (value === 'random') return dsRandomInk();
  if (value.charAt(0) === '#') return value;
  return DS_FIXED_INKS[value] || paper.inks[value] || paper.defaultInk;
}

function dsLoadParams() {
  const p = { ...DS_DEFAULTS };
  let legacyZoom = false;
  try {
    const raw = JSON.parse(localStorage.getItem(DS_STORAGE) || '{}');
    if (raw && typeof raw === 'object') {
      // zoomFree 是「大小」滑杆支持小于 1× 之后才有的标记；没有它的旧数据里，
      // 低于 1 的 zoom 是早先「缩放」时代残留的值，加载时按 1.00× 铺满处理。
      legacyZoom = raw.zoomFree !== true;
      for (const k of Object.keys(DS_DEFAULTS)) if (typeof raw[k] === typeof DS_DEFAULTS[k]) p[k] = raw[k];
    }
  } catch (e) {}
  if (!PAPERS[p.paper]) p.paper = DS_DEFAULTS.paper;
  if (legacyZoom && p.zoom < 1) p.zoom = 1;
  // 「随纸」已取消：旧数据里的 theme 固化成当前纸的默认墨色，之后换纸也不再跟着变。
  if (p.ink === 'theme') p.ink = (PAPERS[p.paper] || PAPERS.white).defaultInk;
  if (!['ocean', 'sky', 'weather', 'all', 'bridge'].includes(p.scene)) p.scene = DS_DEFAULTS.scene;
  if (!PACK.acts[p.creature] && p.creature !== 'random') p.creature = DS_DEFAULTS.creature;
  p.zoom = Math.min(1.6, Math.max(0.3, Number(p.zoom) || DS_DEFAULTS.zoom));
  p.animalScale = Math.min(2, Math.max(0.5, Number(p.animalScale) || DS_DEFAULTS.animalScale));
  p.intervalMin = Math.min(120, Math.max(6, Math.round(Number(p.intervalMin) || DS_DEFAULTS.intervalMin)));
  p.intervalMax = Math.min(120, Math.max(p.intervalMin, Math.round(Number(p.intervalMax) || DS_DEFAULTS.intervalMax)));
  return p;
}

function dsEl(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function dsButton(text, cls) {
  const b = dsEl('button', cls, text);
  b.type = 'button';
  return b;
}

// 舞台按视口比例 cover 铺满，不再为了保留整张 16:9 画布而留白。
// 比 16:9 更宽的屏幕优先把海平线贴住底边；更窄的屏幕裁两侧。
// 大小（zoom）小于 1 时舞台围绕中心缩小，四周露出纸面；大于 1 时继续放大裁切。
function dsStageFrame(width, height, zoom, offset) {
  const fit = Math.max(width / GRID.width, height / GRID.height);
  const z = Math.min(1.6, Math.max(0.3, Number(zoom) || 1));
  const w = GRID.width * fit * z;
  const h = GRID.height * fit * z;
  const baseTop = Math.min(0, height - SEA * fit);
  return {
    w, h,
    left: (width - w) / 2,
    top: baseTop - (h - GRID.height * fit) / 2 + (offset * height) / 100,
  };
}

const DS_CSS = `
.dsdot-root{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;color:var(--dsdot-fg);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;}
.dsdot-root *{box-sizing:border-box;}
.dsdot-grain{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:var(--dsdot-grain-opacity);mix-blend-mode:var(--dsdot-grain-blend);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.62'/%3E%3C/svg%3E");background-size:180px 180px;}
.dsdot-root::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 48%,var(--dsdot-vignette) 100%);}
.dsdot-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;display:block;mix-blend-mode:var(--dsdot-blend);opacity:0;transition:opacity .25s ease;}
.dsdot-toggle{position:absolute;right:18px;bottom:86px;z-index:6;pointer-events:auto;display:flex;align-items:center;justify-content:center;padding:0;width:48px;height:48px;border:0;border-radius:0;background:transparent;color:var(--dsdot-fg);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;transition:transform .18s ease;}
.dsdot-toggle:hover{transform:translateY(-2px);}
.dsdot-toggle:focus-visible{outline:2px solid var(--dsdot-accent);outline-offset:3px;}
.dsdot-toggle.is-dragging{transform:none;transition:none;cursor:grabbing;}
.dsdot-fish{display:block;width:38px;height:38px;overflow:visible;pointer-events:none;}
@keyframes dsdot-fish-sway{0%,100%{transform:translateY(calc(var(--dsdot-amp) * -1px));}50%{transform:translateY(calc(var(--dsdot-amp) * 1px));}}
@keyframes dsdot-fish-tail{0%,100%{transform:translateY(calc(var(--dsdot-amp) * -1px)) rotate(calc(var(--dsdot-angle) * -1deg));}50%{transform:translateY(calc(var(--dsdot-amp) * 1px)) rotate(calc(var(--dsdot-angle) * 1deg));}}
@keyframes dsdot-fish-fin{0%,100%{transform:rotate(calc(var(--dsdot-angle) * -1deg));}50%{transform:rotate(calc(var(--dsdot-angle) * 1deg));}}
.dsdot-toggle .dsdot-fish-col{animation:dsdot-fish-sway 1.15s ease-in-out infinite;animation-delay:calc(var(--dsdot-i) * 55ms);}
.dsdot-toggle .dsdot-fish-tail{animation:dsdot-fish-tail 1.15s ease-in-out infinite;animation-delay:calc(var(--dsdot-i) * 55ms);transform-box:view-box;}
.dsdot-toggle .dsdot-fish-fin{animation:dsdot-fish-fin 1.15s ease-in-out infinite;animation-delay:calc(var(--dsdot-i) * 55ms);transform-box:view-box;}
.dsdot-panel{position:absolute;left:12px;top:12px;z-index:7;pointer-events:auto;width:336px;max-width:calc(100vw - 24px);max-height:calc(100vh - 164px);overflow:auto;padding:16px 16px 12px;border-radius:16px;border:1px solid var(--dsdot-border);background:var(--dsdot-panel-bg);color:var(--dsdot-fg);box-shadow:var(--dsdot-shadow);backdrop-filter:blur(18px) saturate(1.12);-webkit-backdrop-filter:blur(18px) saturate(1.12);font-size:12px;line-height:1.5;scrollbar-width:thin;scrollbar-color:var(--dsdot-border) transparent;}
.dsdot-panel[hidden]{display:none;}
.dsdot-panel::-webkit-scrollbar{width:6px;}
.dsdot-panel::-webkit-scrollbar-thumb{background:var(--dsdot-border);border-radius:6px;}
.dsdot-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:10px;}
.dsdot-kicker{font-size:9px;letter-spacing:.19em;color:var(--dsdot-faint);font-weight:700;line-height:1.2;}
.dsdot-title{margin:4px 0 0;font:600 22px/1.15 "Songti SC","STSong","Noto Serif SC",Georgia,serif;letter-spacing:.03em;color:var(--dsdot-fg);}
.dsdot-x{appearance:none;border:0;background:transparent;color:var(--dsdot-muted);font-size:22px;line-height:1;padding:0 2px;cursor:pointer;border-radius:6px;}
.dsdot-x:hover{color:var(--dsdot-fg);background:var(--dsdot-chip-bg);}
.dsdot-status{min-height:30px;padding:7px 9px;border-radius:9px;border:1px solid var(--dsdot-border);background:var(--dsdot-chip-bg);color:var(--dsdot-muted);font-size:11px;line-height:1.45;}
.dsdot-actions{display:flex;gap:8px;margin:10px 0 12px;}
.dsdot-primary,.dsdot-ghost{appearance:none;border-radius:9px;padding:8px 10px;font:600 12px/1.2 inherit;cursor:pointer;transition:transform .15s ease,filter .15s ease,background .15s ease;}
.dsdot-primary{flex:1;border:1px solid var(--dsdot-chip-active);background:var(--dsdot-chip-active);color:var(--dsdot-chip-active-fg);}
.dsdot-ghost{border:1px solid var(--dsdot-border);background:transparent;color:var(--dsdot-fg);min-width:66px;}
.dsdot-primary:hover,.dsdot-ghost:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.06);}
.dsdot-ghost:disabled{opacity:.42;cursor:default;}
.dsdot-group{margin:11px 0 0;}
.dsdot-label{display:flex;align-items:center;gap:8px;margin-bottom:6px;color:var(--dsdot-muted);font-size:11px;font-weight:600;letter-spacing:.03em;}
.dsdot-label::after{content:"";flex:1;height:1px;background:var(--dsdot-border);}
.dsdot-chips{display:flex;flex-wrap:wrap;gap:6px;}
.dsdot-chip{appearance:none;display:inline-flex;align-items:center;gap:5px;border:1px solid transparent;border-radius:999px;background:var(--dsdot-chip-bg);color:var(--dsdot-fg);padding:5px 9px;font:500 11px/1.2 inherit;cursor:pointer;transition:background .15s ease,color .15s ease,transform .15s ease;}
.dsdot-chip:hover{transform:translateY(-1px);border-color:var(--dsdot-border);}
.dsdot-chip[aria-pressed="true"]{background:var(--dsdot-chip-active);color:var(--dsdot-chip-active-fg);}
.dsdot-swatch{display:inline-block;width:9px;height:9px;border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.14);flex:0 0 auto;}
.dsdot-swatch.is-extreme{box-shadow:0 0 0 1px rgba(127,127,127,.7);}
.dsdot-ink-custom{position:relative;overflow:hidden;cursor:pointer;}
.dsdot-ink-custom:focus-within{outline:2px solid var(--dsdot-accent);outline-offset:2px;}
.dsdot-ink-custom .dsdot-color{position:absolute;inset:0;width:100%;height:100%;padding:0;margin:0;border:0;opacity:0;cursor:pointer;}
.dsdot-grid2{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:11px;}
.dsdot-field{display:flex;flex-direction:column;gap:4px;min-width:0;color:var(--dsdot-muted);font-size:11px;}
.dsdot-field>span{font-weight:600;}
.dsdot-select,.dsdot-panel select{width:100%;min-width:0;appearance:auto;border:1px solid var(--dsdot-border);border-radius:8px;padding:6px 7px;background:var(--dsdot-input-bg);color:var(--dsdot-fg);font:500 11px/1.3 inherit;cursor:pointer;}
.dsdot-select:focus-visible,.dsdot-panel input:focus-visible{outline:2px solid var(--dsdot-accent);outline-offset:1px;}
.dsdot-select:disabled{opacity:.55;cursor:default;}
.dsdot-dirs{gap:4px;}
.dsdot-dirs .dsdot-chip{padding:5px 7px;font-size:10px;}
.dsdot-details{margin-top:12px;border-top:1px solid var(--dsdot-border);padding-top:8px;}
.dsdot-details>summary{cursor:pointer;list-style:none;color:var(--dsdot-fg);font-weight:600;font-size:11px;display:flex;align-items:center;justify-content:space-between;user-select:none;}
.dsdot-details>summary::-webkit-details-marker{display:none;}
.dsdot-details>summary::after{content:"＋";color:var(--dsdot-muted);font-size:14px;line-height:1;}
.dsdot-details[open]>summary::after{content:"－";}
.dsdot-details[open]>summary{margin-bottom:8px;}
.dsdot-slider{display:grid;grid-template-columns:62px 1fr 44px;align-items:center;gap:8px;margin:5px 0;color:var(--dsdot-muted);font-size:11px;}
.dsdot-slider input[type=range]{width:100%;height:16px;margin:0;accent-color:var(--dsdot-accent);cursor:pointer;}
.dsdot-slider output{text-align:right;color:var(--dsdot-fg);font-variant-numeric:tabular-nums;font-size:10px;}
.dsdot-checks{display:flex;flex-wrap:wrap;gap:10px 14px;margin-top:8px;padding-top:8px;border-top:1px dashed var(--dsdot-border);color:var(--dsdot-muted);font-size:11px;}
.dsdot-checks label{display:inline-flex;align-items:center;gap:5px;cursor:pointer;}
.dsdot-checks input{accent-color:var(--dsdot-accent);margin:0;}
.dsdot-note{margin-top:8px;color:var(--dsdot-faint);font-size:10px;line-height:1.5;}
.dsdot-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--dsdot-border);}
.dsdot-reset{appearance:none;border:0;background:transparent;padding:0;color:var(--dsdot-accent);font:600 11px/1.3 inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px;}
.dsdot-foot small{color:var(--dsdot-faint);font-size:10px;text-align:right;}
@media (max-width:520px){.dsdot-panel{width:calc(100vw - 24px);padding:14px 13px 10px;}.dsdot-toggle{right:12px;bottom:80px;}}
@media (prefers-reduced-motion:reduce){.dsdot-canvas{transition:none;}.dsdot-toggle,.dsdot-chip,.dsdot-primary,.dsdot-ghost{transition:none;}.dsdot-toggle .dsdot-fish-col,.dsdot-toggle .dsdot-fish-tail,.dsdot-toggle .dsdot-fish-fin{animation:none;}}
body[data-dot-paper="parchment"]{--dsh-font-family-text:"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",Georgia,serif !important;}
`;

function dsCreatePlayer(canvas, params, onChange, getInk) {
  const ctx = canvas.getContext('2d');
  const layer = document.createElement('canvas');
  const g = layer.getContext('2d');
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = GRID.width;
  maskCanvas.height = GRID.height;
  const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });
  const inkBuffer = new Uint8ClampedArray(GRID.width * GRID.height * 4);
  const sharedScene = scene();
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, dpr = 1;
  let show = null, progress = 0, playing = false, paused = false, effect = 'dots', raf = 0, lastTime = 0, lastDraw = 0;

  function frameInk(current, t) {
    const acts = PACK.acts[current.id] || PACK.acts[Object.keys(PACK.acts)[0]];
    const act = acts[current.act];
    const out = inkBuffer;
    maskCtx.save();
    maskCtx.fillStyle = '#000';
    maskCtx.fillRect(0, 0, GRID.width, GRID.height);
    if (current.mirror) maskCtx.setTransform(-1, 0, 0, 1, GRID.width, 0);
    act.draw(maskCtx, clamp(t, 0, 1), sharedScene);
    maskCtx.restore();
    const img = maskCtx.getImageData(0, 0, GRID.width, GRID.height).data;
    for (let i = 0; i < img.length; i += 4) out[i + 1] = Math.round(MAX_INK * img[i] / 255);
    return out;
  }

  function paint() {
    if (!width || !height) return;
    const fadeTrail = params.trail && playing && !paused;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (fadeTrail) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    if (!show) return;
    const ink = frameInk(show, progress);
    if (!ink) return;
    const { w, h, left, top } = dsStageFrame(width, height, params.zoom, params.offset);
    const color = getInk();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, width, height);
    g.globalAlpha = 1;
    g.fillStyle = g.strokeStyle = color;
    const fx = EFFECTS.find((e) => e.id === effect) || EFFECTS[0];
    fx.draw(g, {
      ink, color, strong: color, p: params, width: w, height: h, cell: w / GRID.width, left, top,
      sample: makeSampler(ink, params.gamma),
    });
    const fade = playing && !paused ? Math.min(1, progress * 15, (1 - progress) * 10) : 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = Math.max(0, Math.min(1, fade));
    ctx.drawImage(layer, 0, 0);
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    raf = 0;
    if (!playing || paused) return;
    const dt = Math.min(100, Math.max(0, now - lastTime));
    lastTime = now;
    const acts = PACK.acts[show.id] || PACK.acts[Object.keys(PACK.acts)[0]];
    const act = acts[show.act];
    const duration = acts[show.act].duration;
    progress += (dt * params.speed) / duration;
    if (progress >= 1) {
      progress = 1;
      playing = false;
      show = null;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      onChange('end');
      return;
    }
    if (now - lastDraw >= 1000 / DS_FPS - 2) { paint(); lastDraw = now; onChange('frame'); }
    raf = requestAnimationFrame(tick);
  }
  function run() { cancelAnimationFrame(raf); lastTime = performance.now(); raf = requestAnimationFrame(tick); }

  function resize() {
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = layer.width = Math.round(width * dpr);
    canvas.height = layer.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  }
  const ro = new ResizeObserver(() => requestAnimationFrame(resize));
  ro.observe(canvas);
  resize();

  function play(next, fx) {
    show = next;
    effect = fx;
    paused = false;
    progress = media.matches ? 0.38 : 0;
    playing = !media.matches;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (playing) run(); else paint();
    onChange('start');
  }
  const onMedia = () => { if (media.matches && playing) { playing = false; cancelAnimationFrame(raf); raf = 0; progress = 0.38; paint(); onChange('pause'); } };
  media.addEventListener('change', onMedia);

  return {
    play, paint,
    stop() {
      cancelAnimationFrame(raf); raf = 0; playing = false; paused = false; show = null;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      onChange('stop');
    },
    pause(value) {
      if (!show) return;
      paused = value;
      if (!paused) { if (progress >= 1) progress = 0; playing = !media.matches; run(); }
      paint();
      onChange('pause');
    },
    seek(value) { if (!show) return; progress = clamp(value, 0, 1); paused = true; playing = true; paint(); onChange('seek'); },
    setEffect(id) { effect = id; paint(); },
    state: () => ({ show, progress, playing, paused, effect, reduced: media.matches }),
    dispose() { cancelAnimationFrame(raf); raf = 0; playing = false; show = null; ro.disconnect(); media.removeEventListener('change', onMedia); },
  };
}

function dsMount(ctx, host) {
  const root = dsEl('div', 'dsdot-root');
  const grain = dsEl('div', 'dsdot-grain');
  const canvas = dsEl('canvas', 'dsdot-canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const toggle = dsButton('', 'dsdot-toggle');
  toggle.innerHTML = DS_WAVE_FISH_BUTTON;
  toggle.title = '点阵纸 · 皮肤设置（按住可拖动）';
  toggle.setAttribute('aria-label', '打开点阵纸皮肤设置');
  toggle.setAttribute('aria-expanded', 'false');
  const panel = dsEl('aside', 'dsdot-panel');
  panel.hidden = true;
  panel.setAttribute('aria-label', '点阵纸皮肤设置');
  root.append(grain, canvas, toggle, panel);
  host.append(root);

  const params = dsLoadParams();
  const styleEl = dsEl('style');
  styleEl.id = 'dot-stage-skin-style';
  styleEl.textContent = DS_CSS;
  document.head.append(styleEl);

  const previousPreference = ctx.theme.getTheme().preference;
  let overrideDispose = null;
  let preferenceChanged = false;
  let disposed = false;
  let currentInk = null;
  let lastAct = {};
  let lastCreature = null;
  let autoIndex = 0;
  let scheduleTimer = 0;
  let nextAt = 0;
  let statusEl = null, pauseBtn = null;

  // ── 悬浮声波鱼：可拖到窗口任意位置，位置记在这台浏览器 ──────────────
  const POS_STORAGE = 'dot-stage-skin:pos:v1';
  const POS_EDGE = 8, PANEL_GAP = 12, PANEL_EDGE = 12;
  let dragState = null, suppressToggleClick = false, clickResetTimer = 0, placeRaf = 0;

  function loadTogglePos() {
    try {
      const v = JSON.parse(localStorage.getItem(POS_STORAGE) || 'null');
      if (v && Number.isFinite(v.left) && Number.isFinite(v.top)) return v;
    } catch (e) {}
    return null;
  }
  function clampToggle(left, top) {
    const w = toggle.offsetWidth || 48, h = toggle.offsetHeight || 48;
    const rw = root.clientWidth || window.innerWidth, rh = root.clientHeight || window.innerHeight;
    return {
      left: Math.round(Math.max(POS_EDGE, Math.min(Math.max(POS_EDGE, rw - w - POS_EDGE), left))),
      top: Math.round(Math.max(POS_EDGE, Math.min(Math.max(POS_EDGE, rh - h - POS_EDGE), top))),
    };
  }
  function setTogglePos(left, top) {
    const c = clampToggle(left, top);
    toggle.style.left = c.left + 'px'; toggle.style.top = c.top + 'px';
    toggle.style.right = 'auto'; toggle.style.bottom = 'auto';
    return c;
  }
  function storeTogglePos(pos) { try { localStorage.setItem(POS_STORAGE, JSON.stringify(pos)); } catch (e) {} }
  function saveTogglePos() {
    const rr = root.getBoundingClientRect(), tr = toggle.getBoundingClientRect();
    storeTogglePos(clampToggle(tr.left - rr.left, tr.top - rr.top));
  }
  function resetTogglePos() {
    try { localStorage.removeItem(POS_STORAGE); } catch (e) {}
    toggle.style.left = toggle.style.top = toggle.style.right = toggle.style.bottom = '';
    placePanel();
  }
  function placePanel() {
    if (panel.hidden) return;
    const rw = root.clientWidth || window.innerWidth, rh = root.clientHeight || window.innerHeight;
    const rr = root.getBoundingClientRect(), tr = toggle.getBoundingClientRect();
    const tLeft = tr.left - rr.left, tTop = tr.top - rr.top, tRight = tr.right - rr.left, tBottom = tr.bottom - rr.top;
    const above = tTop - PANEL_GAP - PANEL_EDGE;
    const below = rh - tBottom - PANEL_GAP - PANEL_EDGE;
    const useAbove = above >= below;
    const room = Math.max(120, Math.min(useAbove ? above : below, rh - 2 * PANEL_EDGE));
    panel.style.maxHeight = Math.round(room) + 'px';
    const pw = panel.offsetWidth, ph = panel.offsetHeight;
    const left = Math.max(PANEL_EDGE, Math.min(Math.max(PANEL_EDGE, rw - pw - PANEL_EDGE), tRight - pw));
    const top = useAbove ? Math.max(PANEL_EDGE, tTop - PANEL_GAP - ph) : Math.min(Math.max(PANEL_EDGE, rh - PANEL_EDGE - ph), tBottom + PANEL_GAP);
    panel.style.left = Math.round(left) + 'px'; panel.style.top = Math.round(top) + 'px';
    panel.style.right = 'auto'; panel.style.bottom = 'auto';
  }
  function schedulePlacePanel() {
    if (placeRaf) return;
    placeRaf = requestAnimationFrame(() => { placeRaf = 0; placePanel(); });
  }
  function armClickSuppression() {
    suppressToggleClick = true;
    if (clickResetTimer) clearTimeout(clickResetTimer);
    clickResetTimer = setTimeout(() => { suppressToggleClick = false; clickResetTimer = 0; }, 0);
  }
  toggle.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (dragState) return;
    const rr = root.getBoundingClientRect(), tr = toggle.getBoundingClientRect();
    dragState = { id: e.pointerId, x: e.clientX, y: e.clientY, left: tr.left - rr.left, top: tr.top - rr.top, moved: false };
    try { toggle.setPointerCapture(e.pointerId); } catch (err) {}
  });
  toggle.addEventListener('pointermove', (e) => {
    if (!dragState || dragState.id !== e.pointerId) return;
    const dx = e.clientX - dragState.x, dy = e.clientY - dragState.y;
    if (!dragState.moved && Math.hypot(dx, dy) < 4) return;
    if (!dragState.moved) { dragState.moved = true; toggle.classList.add('is-dragging'); }
    setTogglePos(dragState.left + dx, dragState.top + dy);
    if (!panel.hidden) placePanel();
  });
  const endPointer = (e) => {
    if (!dragState || dragState.id !== e.pointerId) return;
    const moved = dragState.moved;
    dragState = null;
    toggle.classList.remove('is-dragging');
    if (moved) { saveTogglePos(); armClickSuppression(); }
  };
  toggle.addEventListener('pointerup', endPointer);
  toggle.addEventListener('pointercancel', endPointer);
  toggle.addEventListener('lostpointercapture', endPointer);
  const onViewportResize = () => {
    if (toggle.style.left) {
      const rr = root.getBoundingClientRect(), tr = toggle.getBoundingClientRect();
      setTogglePos(tr.left - rr.left, tr.top - rr.top);
    }
    placePanel();
  };
  window.addEventListener('resize', onViewportResize);
  const panelObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(schedulePlacePanel) : null;
  if (panelObserver) panelObserver.observe(panel);
  const savedTogglePos = loadTogglePos();
  if (savedTogglePos) setTogglePos(savedTogglePos.left, savedTogglePos.top);

  function save() { try { localStorage.setItem(DS_STORAGE, JSON.stringify(params)); } catch (e) {} }
  function paper() { return PAPERS[params.paper] || PAPERS.white; }
  function chooseInk() {
    return dsInkColor(paper(), params.ink);
  }
  function setCurrentInk() {
    currentInk = chooseInk();
    if (player.state().show) player.paint();
  }

  function applyPaperTheme(id) {
    const p = PAPERS[id] || PAPERS.white;
    root.style.cssText = paperCss(p);
    root.style.setProperty('--dsdot-blend', p.blend);
    root.setAttribute('data-dot-paper', p.id);
    document.body.setAttribute('data-dot-paper', p.id);
    const tokens = paperTokens(p);
    const overrides = {};
    for (const [k, v] of Object.entries(tokens)) overrides[k] = { light: v, dark: v };
    try {
      overrideDispose = ctx.theme.overrideTokens('dot-stage-skin', overrides);
    } catch (e) { console.warn('[dot-stage-skin] token override failed', e); }
    const snap = ctx.theme.getTheme();
    if (snap.preference !== p.scheme || snap.active.colorScheme !== p.scheme) {
      try { ctx.theme.setTheme(p.scheme); preferenceChanged = true; } catch (e) { console.warn('[dot-stage-skin] setTheme failed', e); }
    }
  }

  function clearSchedule() {
    if (scheduleTimer) { clearTimeout(scheduleTimer); scheduleTimer = 0; }
    nextAt = 0;
  }
  function updateStatus() {
    if (disposed || !statusEl) return;
    const s = player.state();
    let text;
    if (s.show && (s.playing || s.paused)) {
      const acts = PACK.acts[s.show.id] || [];
      const act = acts[s.show.act];
      const fx = EFFECTS.find((e) => e.id === s.effect);
      text = [PACK.names[s.show.id] || s.show.id, act ? act.name : '动作', fx ? fx.name : ''].filter(Boolean).join(' · ');
      if (s.paused) text += '（暂停）';
      if (s.reduced) text += '（减少动态：静帧）';
    } else if (s.reduced) {
      text = '系统开启「减少动态效果」· 自动演出已停，可手动试演静帧';
    } else if (params.auto) {
      text = nextAt ? '纸面安静 · 下一场约 ' + Math.max(1, Math.round((nextAt - Date.now()) / 1000)) + ' 秒后' : '纸面安静 · 准备下一场';
    } else {
      text = '自动巡游已暂停 · 可手动试演一场';
    }
    if (statusEl.textContent !== text) statusEl.textContent = text;
    if (pauseBtn) {
      pauseBtn.disabled = !s.show;
      pauseBtn.textContent = s.paused ? '继续' : '暂停';
    }
  }

  function onChange(reason) {
    if (disposed) return;
    if (reason === 'end') {
      updateStatus();
      if (params.auto) scheduleNext();
      return;
    }
    if (reason === 'start' || reason === 'stop' || reason === 'pause' || reason === 'seek') updateStatus();
  }

  const player = dsCreatePlayer(canvas, params, onChange, () => currentInk || paper().defaultInk);
  function isIdle(s = player.state()) { return !s.show || (!s.playing && !s.paused); }
  applyPaperTheme(params.paper);
  FX.water = params.water;
  FX.bubbles = params.bubbles;
  FX.animalScale = params.animalScale;
  canvas.style.opacity = String(params.opacity / 100);
  currentInk = chooseInk();

  // 全部轮演：当前停在第几幕、这一幕演了几场
  let tourLeg = 0, tourShows = 0;
  function pickCreature() {
    if (params.creature !== 'random' && PACK.acts[params.creature]) return params.creature;
    let ids = sceneRoster(params.scene);
    if (params.scene === 'all') {
      const leg = TOUR[tourLeg];
      if (tourShows >= TOUR_SHOWS) {
        tourShows = 0;
        tourLeg = (tourLeg + 1) % TOUR.length;
        if (leg.then) return leg.then;
      }
      tourShows++;
      ids = sceneRoster(TOUR[tourLeg].scene);
    }
    if (ids.length === 1) return ids[0];
    let id = ids[Math.floor(Math.random() * ids.length)];
    for (let n = 0; n < 6 && id === lastCreature; n++) id = ids[Math.floor(Math.random() * ids.length)];
    return id;
  }
  function pickShow() {
    const id = pickCreature();
    const acts = PACK.acts[id];
    let act;
    if (params.act !== 'random' && acts[Number(params.act)]) act = Number(params.act);
    else if (lastAct[id] === undefined) act = 0;
    else act = (lastAct[id] + 1 + Math.floor(Math.random() * Math.max(1, acts.length - 1))) % acts.length;
    lastAct[id] = act;
    lastCreature = id;
    const mirror = dsMirrorFor(sceneOf(id), params.dir);
    return { id, act, mirror };
  }
  function pickEffect() {
    if (params.effect !== 'auto') return params.effect;
    return EFFECTS[autoIndex++ % EFFECTS.length].id;
  }
  function playNow() {
    clearSchedule();
    const show = pickShow();
    const fx = pickEffect();
    currentInk = chooseInk();
    player.play(show, fx);
  }
  function scheduleNext(delaySeconds) {
    clearSchedule();
    if (!params.auto || player.state().reduced || document.hidden || disposed) { updateStatus(); return; }
    const min = Math.max(1, Number(params.intervalMin) || 1);
    const max = Math.max(min, Number(params.intervalMax) || min);
    const sec = typeof delaySeconds === 'number' ? delaySeconds : min + Math.random() * (max - min);
    nextAt = Date.now() + sec * 1000;
    scheduleTimer = setTimeout(() => {
      scheduleTimer = 0;
      if (disposed) return;
      if (!params.auto || player.state().reduced) { updateStatus(); return; }
      if (document.hidden) { nextAt = 0; updateStatus(); return; }
      playNow();
    }, Math.max(50, sec * 1000));
    updateStatus();
  }

  // ── 面板 ──────────────────────────────────────────────────────────────
  const refs = { sliders: {}, toggles: {}, papers: [], inks: [], dirs: [], paperHost: null, inkHost: null, dirHost: null,
    creature: null, act: null, effect: null, custom: null, auto: null, min: null, max: null, minOut: null, maxOut: null };

  const head = dsEl('div', 'dsdot-head');
  const titleWrap = dsEl('div');
  titleWrap.append(dsEl('div', 'dsdot-kicker', 'DOT MATRIX · STAGE'), dsEl('h2', 'dsdot-title', '点阵纸'));
  const closeBtn = dsButton('×', 'dsdot-x');
  closeBtn.setAttribute('aria-label', '关闭点阵纸设置');
  head.append(titleWrap, closeBtn);
  statusEl = dsEl('div', 'dsdot-status', '纸面安静 · 准备下一场');
  statusEl.setAttribute('role', 'status');
  statusEl.setAttribute('aria-live', 'polite');
  const actions = dsEl('div', 'dsdot-actions');
  const playBtn = dsButton('试演一场', 'dsdot-primary');
  pauseBtn = dsButton('暂停', 'dsdot-ghost');
  actions.append(playBtn, pauseBtn);
  panel.append(head, statusEl, actions);

  // 纸
  const paperGroup = dsEl('div', 'dsdot-group');
  paperGroup.append(dsEl('div', 'dsdot-label', '纸'));
  refs.paperHost = dsEl('div', 'dsdot-chips');
  for (const id of Object.keys(PAPERS)) {
    const b = dsButton(PAPERS[id].label, 'dsdot-chip');
    b.dataset.paper = id;
    b.addEventListener('click', () => setPaper(id));
    refs.papers.push(b); refs.paperHost.append(b);
  }
  paperGroup.append(refs.paperHost);

  // 墨
  const inkGroup = dsEl('div', 'dsdot-group');
  inkGroup.append(dsEl('div', 'dsdot-label', '墨色'));
  refs.inkHost = dsEl('div', 'dsdot-chips');
  for (const [key, label] of DS_INKS) {
    let b;
    if (key === 'theme') {
      // 「自定」本身就是一个色盘按钮：透明的原生取色器铺满整个 chip，点击即弹出系统色盘。
      b = dsEl('label', 'dsdot-chip dsdot-ink-chip dsdot-ink-custom');
      b.dataset.ink = key;
      const sw = dsEl('span', 'dsdot-swatch');
      const picker = dsEl('input', 'dsdot-color');
      picker.type = 'color'; picker.title = '自选墨色'; picker.setAttribute('aria-label', '自选墨色');
      refs.custom = picker;
      picker.addEventListener('input', () => {
        params.ink = picker.value; save(); syncInk(); setCurrentInk(); updateStatus();
      });
      b.append(sw, document.createTextNode(label), picker);
    } else {
      b = dsButton('', 'dsdot-chip dsdot-ink-chip');
      b.dataset.ink = key;
      const sw = dsEl('span', 'dsdot-swatch');
      if (key === 'white' || key === 'black') sw.classList.add('is-extreme');
      b.append(sw, document.createTextNode(label));
      b.addEventListener('click', () => {
        params.ink = key; save(); syncInk(); setCurrentInk(); updateStatus();
      });
    }
    refs.inks.push(b); refs.inkHost.append(b);
  }
  inkGroup.append(refs.inkHost);
  panel.append(paperGroup, inkGroup);

  // 场景
  const sceneGroup = dsEl('div', 'dsdot-group');
  sceneGroup.append(dsEl('div', 'dsdot-label', '场景'));
  const sceneHost = dsEl('div', 'dsdot-chips');
  const sceneChips = SCENE_IDS.map((id) => {
    const b = dsButton(SCENE_LABELS[id], 'dsdot-chip');
    b.dataset.scene = id;
    b.addEventListener('click', () => setScene(id));
    sceneHost.append(b);
    return b;
  });
  sceneGroup.append(sceneHost);
  panel.append(sceneGroup);

  // 角色 / 动作 / 印法 / 入场
  const grid1 = dsEl('div', 'dsdot-grid2');
  const creatureField = dsEl('label', 'dsdot-field');
  creatureField.append(dsEl('span', '', '角色'));
  const creatureSel = dsEl('select', 'dsdot-select');
  refs.creature = creatureSel;
  function syncScene() {
    for (const b of sceneChips) b.setAttribute('aria-pressed', String(b.dataset.scene === params.scene));
    creatureSel.textContent = '';
    const opts = [['random', '随机角色'], ...sceneRoster(params.scene).map((id) => [id, PACK.names[id] || id])];
    for (const [v, l] of opts) { const o = dsEl('option', '', l); o.value = v; creatureSel.append(o); }
    if (params.creature !== 'random' && !sceneRoster(params.scene).includes(params.creature)) { params.creature = 'random'; params.act = 'random'; }
    creatureSel.value = params.creature;
  }
  function setScene(id) {
    if (!SCENE_IDS.includes(id)) return;
    params.scene = id; params.creature = 'random'; params.act = 'random';
    tourLeg = 0; tourShows = 0;
    save(); syncScene(); syncActs(); playNow();
  }
  creatureField.append(creatureSel);
  const actField = dsEl('label', 'dsdot-field');
  actField.append(dsEl('span', '', '动作'));
  const actSel = dsEl('select', 'dsdot-select');
  refs.act = actSel;
  actField.append(actSel);
  grid1.append(creatureField, actField);

  const grid2 = dsEl('div', 'dsdot-grid2');
  const effectField = dsEl('label', 'dsdot-field');
  effectField.append(dsEl('span', '', '印法'));
  const effectSel = dsEl('select', 'dsdot-select');
  refs.effect = effectSel;
  const fxOpts = [['auto', '自动轮换'], ...EFFECTS.map((e) => [e.id, e.name])];
  for (const [v, l] of fxOpts) { const o = dsEl('option', '', l); o.value = v; effectSel.append(o); }
  effectField.append(effectSel);
  const dirField = dsEl('div', 'dsdot-field');
  dirField.append(dsEl('span', '', '入场'));
  refs.dirHost = dsEl('div', 'dsdot-chips dsdot-dirs');
  for (const [v, l] of DS_DIRS) {
    const b = dsButton(l, 'dsdot-chip');
    b.dataset.dir = v;
    b.addEventListener('click', () => { params.dir = v; save(); syncDirs(); playNow(); });
    refs.dirs.push(b); refs.dirHost.append(b);
  }
  dirField.append(refs.dirHost);
  grid2.append(effectField, dirField);
  panel.append(grid1, grid2);

  // 画面
  const look = dsEl('details', 'dsdot-details');
  const lookSummary = dsEl('summary', '', '画面');
  look.append(lookSummary);
  for (const [key, label, min, max, step, format] of DS_SLIDERS) {
    const row = dsEl('label', 'dsdot-slider');
    row.append(dsEl('span', '', label));
    const input = dsEl('input');
    input.type = 'range'; input.min = String(min); input.max = String(max); input.step = String(step);
    const out = dsEl('output');
    input.addEventListener('input', () => {
      params[key] = Number(input.value); save();
      out.textContent = format(params[key]);
      if (key === 'opacity') canvas.style.opacity = String(params.opacity / 100);
      if (key === 'animalScale') FX.animalScale = params.animalScale;
      player.paint();
    });
    row.append(input, out);
    refs.sliders[key] = { input, out, format };
    look.append(row);
  }
  const checks = dsEl('div', 'dsdot-checks');
  for (const [key, label] of [['water', '水花与云气'], ['bubbles', '气泡与飞屑'], ['trail', '残影']]) {
    const lab = dsEl('label');
    const cb = dsEl('input'); cb.type = 'checkbox';
    cb.addEventListener('change', () => {
      params[key] = cb.checked; save();
      if (key === 'water') FX.water = params.water;
      if (key === 'bubbles') FX.bubbles = params.bubbles;
      player.paint();
    });
    lab.append(cb, document.createTextNode(label));
    refs.toggles[key] = cb;
    checks.append(lab);
  }
  look.append(checks);
  panel.append(look);

  // 节奏
  const rhythm = dsEl('details', 'dsdot-details');
  rhythm.append(dsEl('summary', '', '节奏'));
  const autoLab = dsEl('label', 'dsdot-checks');
  autoLab.style.borderTop = '0'; autoLab.style.paddingTop = '0'; autoLab.style.marginTop = '0';
  const autoCb = dsEl('input'); autoCb.type = 'checkbox';
  refs.auto = autoCb;
  autoLab.append(autoCb, document.createTextNode('自动巡游（空闲间隔随机出场）'));
  autoCb.addEventListener('change', () => {
    params.auto = autoCb.checked; save();
    if (params.auto) {
      const s = player.state();
      if (isIdle(s) && !s.reduced) scheduleNext(1.2);
      else updateStatus();
    } else { clearSchedule(); updateStatus(); }
  });
  rhythm.append(autoLab);
  for (const [key, label] of [['intervalMin', '最短间隔'], ['intervalMax', '最长间隔']]) {
    const row = dsEl('label', 'dsdot-slider');
    row.append(dsEl('span', '', label));
    const input = dsEl('input'); input.type = 'range'; input.min = '6'; input.max = '120'; input.step = '1';
    const out = dsEl('output');
    input.addEventListener('input', () => {
      let v = Math.round(Number(input.value));
      if (key === 'intervalMin') {
        params.intervalMin = v;
        if (params.intervalMax < v) params.intervalMax = v;
      } else {
        params.intervalMax = v;
        if (params.intervalMin > v) params.intervalMin = v;
      }
      save();
      syncRhythm();
      if (params.auto && isIdle()) scheduleNext();
      updateStatus();
    });
    row.append(input, out);
    refs[key] = { input, out };
    rhythm.append(row);
  }
  rhythm.append(dsEl('div', 'dsdot-note', '到点后从角色列表里挑一位，演完再等下一轮。标签页隐藏时暂停；回到页面后继续当前演出，或约 1.5 秒后开下一场。系统开启「减少动态效果」时只保留手动静帧。'));
  panel.append(rhythm);

  const foot = dsEl('div', 'dsdot-foot');
  const resetBtn = dsButton('恢复默认', 'dsdot-reset');
  foot.append(resetBtn, dsEl('small', '', '纸墨与参数记在这台浏览器'));
  panel.append(foot);

  function syncPapers() {
    for (const b of refs.papers) b.setAttribute('aria-pressed', String(b.dataset.paper === params.paper));
  }
  function syncInk() {
    const p = paper();
    const custom = params.ink.charAt(0) === '#';
    for (const b of refs.inks) {
      const key = b.dataset.ink;
      const sw = b.querySelector('.dsdot-swatch');
      if (key === 'theme') sw.style.background = custom ? params.ink : p.defaultInk;
      else if (key === 'random') sw.style.background = 'conic-gradient(from 30deg,#e74c3c,#f39c12,#f1c40f,#2ecc71,#1abc9c,#3498db,#9b59b6,#e74c3c)';
      else sw.style.background = DS_FIXED_INKS[key] || p.inks[key];
      b.setAttribute('aria-pressed', String(params.ink === key || (key === 'theme' && custom)));
    }
    const cur = params.ink === 'random' ? p.defaultInk : dsInkColor(p, params.ink);
    if (refs.custom && /^#[0-9a-fA-F]{6}$/.test(cur)) refs.custom.value = cur;
  }
  function syncDirs() {
    for (const b of refs.dirs) b.setAttribute('aria-pressed', String(b.dataset.dir === params.dir));
  }
  function syncActs() {
    const id = params.creature;
    const acts = id !== 'random' && PACK.acts[id] ? PACK.acts[id] : [];
    actSel.textContent = '';
    if (!acts.length) {
      const o = dsEl('option', '', '各自轮换'); o.value = 'random'; actSel.append(o);
      actSel.disabled = true; params.act = 'random';
    } else {
      const auto = dsEl('option', '', '轮换'); auto.value = 'random'; actSel.append(auto);
      acts.forEach((a, i) => { const o = dsEl('option', '', a.name); o.value = String(i); actSel.append(o); });
      actSel.disabled = false;
      if (params.act !== 'random' && !acts[Number(params.act)]) params.act = 'random';
    }
    actSel.value = params.act;
  }
  function syncRhythm() {
    refs.auto.checked = params.auto;
    refs.intervalMin.input.value = String(params.intervalMin);
    refs.intervalMin.out.textContent = params.intervalMin + 's';
    refs.intervalMax.input.value = String(params.intervalMax);
    refs.intervalMax.out.textContent = params.intervalMax + 's';
  }
  function syncAll() {
    syncPapers(); syncInk(); syncDirs();
    syncScene();
    syncActs();
    refs.effect.value = params.effect;
    for (const [key, , , , , format] of DS_SLIDERS) {
      const s = refs.sliders[key];
      s.input.value = String(params[key]);
      s.out.textContent = format(params[key]);
    }
    for (const key of Object.keys(refs.toggles)) refs.toggles[key].checked = !!params[key];
    syncRhythm();
    canvas.style.opacity = String(params.opacity / 100);
  }

  creatureSel.addEventListener('change', () => {
    params.creature = creatureSel.value; params.act = 'random'; save();
    syncActs(); playNow();
  });
  actSel.addEventListener('change', () => {
    params.act = actSel.value; save(); playNow();
  });
  effectSel.addEventListener('change', () => {
    params.effect = effectSel.value; save();
    const s = player.state();
    if (!s.show) playNow();
    else if (params.effect !== 'auto') player.setEffect(params.effect);
    updateStatus();
  });

  function setPaper(id) {
    if (!PAPERS[id]) return;
    params.paper = id; save();
    applyPaperTheme(id);
    syncPapers(); syncInk();
    setCurrentInk();
    updateStatus();
  }

  resetBtn.addEventListener('click', () => {
    Object.assign(params, DS_DEFAULTS);
    save();
    resetTogglePos();
    applyPaperTheme(params.paper);
    FX.water = params.water; FX.bubbles = params.bubbles; FX.animalScale = params.animalScale;
    clearSchedule();
    player.stop();
    currentInk = chooseInk();
    syncAll();
    if (params.auto && !player.state().reduced) scheduleNext(0.6);
    updateStatus();
  });

  toggle.addEventListener('click', () => {
    if (suppressToggleClick) return;
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) { syncAll(); updateStatus(); placePanel(); }
  });
  closeBtn.addEventListener('click', () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); });
  const onKey = (e) => { if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); } };
  document.addEventListener('keydown', onKey);

  playBtn.addEventListener('click', () => playNow());
  pauseBtn.addEventListener('click', () => {
    const s = player.state();
    if (!s.show) return;
    player.pause(!s.paused);
  });

  const onVisibility = () => {
    if (document.hidden) { clearSchedule(); updateStatus(); }
    else if (params.auto && !player.state().reduced && isIdle()) scheduleNext(1.5);
  };
  document.addEventListener('visibilitychange', onVisibility);
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onReduced = () => {
    if (media.matches) {
      clearSchedule();
      if (player.state().playing) { player.pause(true); }
      updateStatus();
    } else if (params.auto && isIdle()) scheduleNext(1.5);
  };
  media.addEventListener('change', onReduced);

  syncAll();
  updateStatus();
  const debugApi = {
    get params() { return { ...params }; },
    state() { return { ...player.state(), ink: currentInk, paper: params.paper, nextAt }; },
    play: playNow,
    stop() { clearSchedule(); player.stop(); },
    seek(value) { if (!player.state().show) playNow(); player.seek(value); },
    setPaper,
    setInk(key) { params.ink = key; save(); syncInk(); setCurrentInk(); },
    setScene,
    setCreature(id) { if (id !== 'random' && !PACK.acts[id]) return; if (id !== 'random') params.scene = sceneOf(id); params.creature = id; params.act = 'random'; save(); syncAll(); playNow(); },
    setEffect(id) { params.effect = id; save(); syncAll(); const s = player.state(); if (!s.show) playNow(); else if (id !== 'auto') player.setEffect(id); },
    setParam(key, value) {
      if (!(key in DS_DEFAULTS) || key === 'paper') return;
      params[key] = value; save();
      if (key === 'water') FX.water = params.water;
      if (key === 'bubbles') FX.bubbles = params.bubbles;
      if (key === 'animalScale') FX.animalScale = params.animalScale;
      if (key === 'opacity') canvas.style.opacity = String(params.opacity / 100);
      syncAll(); player.paint(); updateStatus();
    },
    open() { panel.hidden = false; toggle.setAttribute('aria-expanded', 'true'); syncAll(); updateStatus(); placePanel(); },
    close() { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); },
  };
  window.__dotStageSkin = debugApi;
  if (!player.state().reduced) {
    scheduleTimer = setTimeout(() => { scheduleTimer = 0; if (!disposed) playNow(); }, 900);
  } else {
    updateStatus();
  }

  return {
    dispose() {
      if (disposed) return;
      disposed = true;
      clearSchedule();
      if (clickResetTimer) { clearTimeout(clickResetTimer); clickResetTimer = 0; }
      if (placeRaf) { cancelAnimationFrame(placeRaf); placeRaf = 0; }
      if (panelObserver) panelObserver.disconnect();
      window.removeEventListener('resize', onViewportResize);
      player.dispose();
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      media.removeEventListener('change', onReduced);
      if (overrideDispose) { try { overrideDispose(); } catch (e) {} overrideDispose = null; }
      if (preferenceChanged) { try { ctx.theme.setTheme(previousPreference); } catch (e) {} }
      document.body.removeAttribute('data-dot-paper');
      styleEl.remove();
      root.remove();
      if (window.__dotStageSkin === debugApi) delete window.__dotStageSkin;
    },
  };
}

function dsOverlayComponent(React, ctx) {
  return function DotStageOverlay() {
    const hostRef = React.useRef(null);
    React.useEffect(() => {
      if (!hostRef.current) return undefined;
      let controller;
      try { controller = dsMount(ctx, hostRef.current); }
      catch (err) { console.error('[dot-stage-skin] mount failed', err); return undefined; }
      return () => { if (controller) controller.dispose(); };
    }, []);
    return React.createElement('div', { ref: hostRef, style: { display: 'contents' } });
  };
}


  const React = require('react');
  return {
    inject: ['slots', 'theme'],
    apply(ctx) {
      const Component = dsOverlayComponent(React, ctx);
      ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'dot-stage-skin',
        order: -100,
      }, Component)));
    },
  };

  },
});

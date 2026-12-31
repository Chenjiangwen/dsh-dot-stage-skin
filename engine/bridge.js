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

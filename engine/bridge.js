  /* 转场：鲲鹏（海 → 天）与 雨落成海（天象 → 海） */

  const BRIDGE_N = 900;
  let kunDots = null, pengDots = null;

  const KUN_PATH = (u) => ({ x: lerp(34, 96, u), y: lerp(SEA + 34, 46, 1 - (1 - u) * (1 - u)) });
  const kunAt = (S, u) => { const p = KUN_PATH(u); humpback(S, pose({ x: p.x, y: p.y, pitch: -1.2 + 0.95 * smooth(0.3, 1, u), yaw: 0.22, roll: -0.15 - 0.3 * u, scale: 1.02, flex: { L: 96, k: 0.012 * Math.sin(Math.PI * u), phase: u * 14, amp: 3 } }), u * 10, 2.4); };
  const pengAt = (S, x, y, s, ph, pitch) => {
    const P = pose({ x, y, pitch, yaw: 0.16, roll: -0.95, scale: s });
    const R = profile([[0, 1], [0.1, 4], [0.22, 3.4], [0.45, 7.4], [0.7, 4.6], [1, 1.4]]);
    body(S, P, { L: 44, ry: R, rz: 0.85, color: (q, th) => (q < 0.24 ? 1.1 : th > 2 ? 0.95 : 0.66) });
    birdWings(S, P, { x: 3, s1: 22, s2: 33, c: 18, feathers: 6, a1: 0.14 + 0.46 * Math.sin(ph), a2: 0.28 + 0.62 * Math.sin(ph - 0.9), sweep: 12, alb: 0.86, tip: 0.55, fingers: 7 });
    // 长尾羽
    for (const k of [-1, -0.5, 0, 0.5, 1]) {
      const pts = [];
      for (let i = 0; i <= 10; i++) { const v = i / 10; pts.push(P.at([-20 - 40 * v * (1 - 0.18 * Math.abs(k)), 3 * Math.sin(v * 6 - ph + k * 2) * v, k * 16 * v])); }
      hose(S, pts, (v) => (2.2 * (1 - v) + 0.5) * P.scale, () => 0.7);
    }
    fin(S, P, [[22, -1.5, 1], [28, 0.5, 1], [27.5, 3.5, 1], [23, 2, 1]], 0.9, 4);
    eye(S, P, [17, -1, 3.6], 1);
  };
  const bridgeShapes = () => {
    if (kunDots) return;
    const keep = FX.animalScale;
    FX.animalScale = 1;
    kunDots = sampleShape((c) => { const S = scene(); kunAt(S, 1); S.flush(c); }, BRIDGE_N, 8);
    pengDots = sampleShape((c) => { const S = scene(); pengAt(S, 96, 52, 0.8, 0.45, -0.2); S.flush(c); }, BRIDGE_N, 9);
    FX.animalScale = keep;
  };

  const BRIDGE_ACTS = {
    kunpeng: [
      airAct('北冥有鱼 · 化而为鹏', 13000, (ctx, t, S) => {
        bridgeShapes();
        const keep = FX.animalScale;
        FX.animalScale = 1; // 两端轮廓固定，重组时才能严丝合缝
        const seaA = 1 - smooth(0.5, 0.7, t);
        const base = ctx.globalAlpha;
        ctx.globalAlpha = base * seaA; sea(ctx, t * 0.8); ctx.globalAlpha = base;
        // 一：水下黑影上浮，破浪而出
        const rise = win(t, 0.1, 0.4);
        if (t < 0.1) { const k = smooth(0.01, 0.1, t); glow(ctx, 40 + 40 * t, SEA + 4, 30 * k, 0.5 * k); }
        const solid = 1 - smooth(0.38, 0.44, t);
        if (rise > 0 && solid > 0) {
          ctx.globalAlpha = base * solid;
          above(ctx, () => { kunAt(S, clamp(rise, 0, 1)); S.flush(ctx); });
          ctx.globalAlpha = base;
        }
        splash(ctx, 40, win(t, 0.1, 0.34), { power: 1.35, seed: 71 });
        splash(ctx, 66, win(t, 0.18, 0.4), { power: 0.9, seed: 72 });
        // 二：身形散作点阵，盘旋，再聚为鹏
        const dots = smooth(0.38, 0.44, t) * (1 - smooth(0.68, 0.74, t));
        if (dots > 0 && kunDots.length && pengDots.length) {
          const rnd = mulberry32(1717);
          for (let i = 0; i < BRIDGE_N; i++) {
            const a = kunDots[i], b = pengDots[i], lag = rnd() * 0.07, spin = 0.6 + rnd() * 0.8;
            const m = smooth(0.43 + lag, 0.63 + lag, t), swirl = Math.sin(Math.PI * m);
            const mx = lerp(a[0], b[0], m), my = lerp(a[1], b[1], m);
            const ang = Math.atan2(my - 50, mx - 96) + swirl * 2.6 * spin, r = Math.hypot(mx - 96, my - 50) * (1 + 0.55 * swirl);
            spot(ctx, 96 + Math.cos(ang) * r, 50 + Math.sin(ang) * r * (1 - 0.12 * swirl), 0.72 + 0.4 * swirl * rnd(), dots * clamp(lerp(a[2], b[2], m) * 1.15, 0.3, 1));
          }
          glow(ctx, 96, 50, 46, 0.3 * Math.sin(Math.PI * win(t, 0.44, 0.68)));
        }
        // 三：鹏振翅，扶摇直上
        const born = smooth(0.66, 0.72, t);
        if (born > 0) {
          const go = easeInCubic(win(t, 0.74, 0.97));
          cloud(ctx, 30, 92 - 4 * born, 1.5, 0.3 * born, 61); cloud(ctx, 140, 98 - 6 * born, 1.8, 0.3 * born, 62);
          ctx.globalAlpha = base * born;
          pengAt(S, 96 + 190 * go, 52 - 86 * go, 0.8 + 0.3 * go, 0.45 + 16 * Math.max(0, t - 0.72) * 1.6, -0.2 - 0.3 * go);
          S.flush(ctx);
          ctx.globalAlpha = base;
          wind(ctx, t * 4, 0.6 * go * (1 - smooth(0.9, 0.97, t)), { n: 12 });
        }
        FX.animalScale = keep;
      }),
    ],
    rainsea: [
      airAct('雨落成海', 12000, (ctx, t, S) => {
        const pour = smooth(0.04, 0.24, t) * (1 - smooth(0.48, 0.62, t));
        const level = lerp(116, 70, smooth(0.16, 0.5, t)) + 50 * smooth(0.82, 0.98, t);
        storm(ctx, t, smooth(0, 0.18, t) * (1 - smooth(0.46, 0.66, t)));
        rain(ctx, t, { n: Math.round(240 * pour), a: 0.7, len: 9, floor: Math.min(100, level) });
        const wave = (x, k) => level + 2.6 * Math.sin(x * 0.07 + t * 22 + k) + 1.2 * Math.sin(x * 0.19 - t * 31);
        // 鲸尾自新海中扬起
        const up = smooth(0.56, 0.68, t) * (1 - smooth(0.72, 0.82, t));
        if (up > 0) {
          ctx.save();
          ctx.beginPath(); ctx.rect(-4, -20, 200, level + 20); ctx.clip();
          humpback(S, pose({ x: 100, y: level + 66 - 66 * up, pitch: 1.5, yaw: 1.05, scale: 1 }), t * 20, 2);
          S.flush(ctx);
          ctx.restore();
        }
        for (let layer = 0; layer < 3; layer++) {
          const pts = [];
          for (let x = -4; x <= 196; x += 4) pts.push([x, wave(x, layer * 2.1) + layer * 7]);
          stroke(ctx, pts, 1.7 - layer * 0.35, 0.95 - layer * 0.2);
          shape(ctx, [[-4, 112], ...pts, [196, 112]], 0.13);
        }
        if (level < 100) ripples(ctx, t, 0.4 * pour, 83);
        splash(ctx, 98, win(t, 0.56, 0.72), { power: 0.9, seed: 73, y: level });
        splash(ctx, 100, win(t, 0.73, 0.92), { power: 1.5, seed: 74, y: level });
      }),
    ],
  };

  const BRIDGE_PACK = {
    id: 'bridge', title: '转场',
    names: { kunpeng: '鲲鹏', rainsea: '雨落成海' },
    acts: BRIDGE_ACTS,
  };

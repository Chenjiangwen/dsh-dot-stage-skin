  /* 主题包：长空。鹰、仙鹤、蜂鸟、猫头鹰、椋鸟群、蝴蝶，每位三套编舞 */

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
    const { fold = 0, talons = 0, amp = 0.55 } = o;
    const L = 36, X = (s) => L * (0.5 - s);
    body(S, P, { L, ry: EAGLE_R, rz: 0.85, rings: 30, seg: 20, color: (s, th) => (s < 0.24 || s > 0.9 ? 1.08 : th > 2 ? 0.66 : 0.5) });
    birdWings(S, P, { x: 2, s1: 19, s2: 27, c: 14, a1: 0.12 + amp * Math.sin(ph), a2: 0.28 + amp * 1.35 * Math.sin(ph - 0.9), sweep: 6, fold, alb: 0.72, tip: 0.46, fingers: 6 });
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

  // 蝴蝶（2D）：ang 朝向，flap 0 合拢..1 全展，grow 破茧时翅膀舒展
  function butterfly(ctx, x, y, s, o = {}) {
    const { ang = 0, flap = 1, grow = 1, tone = 0.9 } = o;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.scale(s, s);
    const w = (0.34 + 0.66 * flap) * (0.35 + 0.65 * grow), h = 0.25 + 0.75 * grow;
    for (const k of [1, -1]) {
      ctx.save();
      ctx.scale(k * w * (k < 0 ? 0.9 : 1), h);
      const path = (pts, v) => {
        ctx.fillStyle = gray(v); ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
        for (let i = 2; i < pts.length; i += 6) ctx.bezierCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3], pts[i + 4], pts[i + 5]);
        ctx.closePath(); ctx.fill();
      };
      path([1, -3, 8, -22, 26, -26, 27, -17, 28, -8, 20, -1, 1, 0], tone);
      path([1, 1, 14, -1, 23, 7, 17, 15, 14, 21, 11, 16, 11, 24, 6, 18, 2, 11, 1, 2], tone * 0.78);
      path([4, -4, 9, -16, 20, -21, 22, -15, 21, -9, 16, -4, 4, -3], 0.3);
      path([4, 3, 11, 2, 16, 8, 13, 12, 10, 14, 5, 9, 4, 4], 0.34);
      for (const [px, py, r] of [[18, -14, 3], [13, -9, 2.1], [11, 8, 2.4], [23.5, -19, 1.2], [24, -13, 1.2], [21, -7, 1.1], [17, 13, 1]]) spot(ctx, px, py, r, 1);
      for (const [px, py] of [[21, -19], [23, -10], [16, 9], [9, 14]]) stroke(ctx, [[2, 0], [px, py]], 0.7, 0.95);
      ctx.restore();
    }
    stroke(ctx, [[0, -5], [0, 11]], 2.6, 0.75);
    spot(ctx, 0, -7, 1.9, 0.9);
    for (const k of [1, -1]) { stroke(ctx, [[0, -8], [k * 4, -14], [k * 7, -17]], 0.7, 0.8); spot(ctx, k * 7, -17, 1, 0.9); }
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
  function stem(ctx, x, y, s, t) {
    const sway = Math.sin(t * 9 + x) * 2;
    stroke(ctx, [[x - 3, 110], [x - 1 + sway * 0.4, (110 + y) / 2], [x + sway, y]], 1.6 * s, 0.6);
    shape(ctx, [[x - 2, 88], [x - 16, 80], [x - 12, 90]], 0.5);
    shape(ctx, [[x - 1, 78], [x + 13, 68], [x + 11, 80]], 0.55);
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
      airAct('乘风盘旋', 11000, (ctx, t, S) => {
        wind(ctx, t, 0.3, { n: 8 });
        cloud(ctx, 150 - 30 * t, 72, 1.2, 0.26, 5);
        const path = route([[-70, 70, -30], [40, 56, -90], [130, 34, -120], [160, 30, -50], [110, 40, 20], [60, 40, -20], [84, 46, 40], [112, 54, 120], [150, 6, 150], [240, -60, 160]]);
        const u = win(t, 0, 0.98);
        fly(S, path, u, (S2, P) => eagle(S2, P, u * 34, { amp: 0.16 + 0.42 * Math.max(0, Math.sin(u * 13)) }), { scale: 1, roll: -0.75 });
      }),
      airAct('双鹰争空', 9500, (ctx, t, S) => {
        cloud(ctx, 30, 84, 1.2, 0.26, 6); cloud(ctx, 164, 90, 1.4, 0.26, 7); wind(ctx, t, 0.18, { n: 6, speed: 0.8 });
        const meet = smooth(0.04, 0.36, t), part = smooth(0.7, 0.96, t), spin = smooth(0.36, 0.7, t);
        const a = spin * TAU * 1.6, r = 26 - 6 * Math.sin(Math.PI * spin);
        for (const k of [1, -1]) {
          const x = 96 - k * lerp(150, r * Math.cos(a), meet) - k * 160 * part * part;
          const y = lerp(30 - 12 * k, 52 - k * r * 0.7 * Math.sin(a), meet) - k * 30 * part;
          eagle(S, pose({ x, y, z: k * 16 * Math.sin(a), yaw: (k > 0 ? 0 : Math.PI) + 0.25 * Math.sin(a), pitch: -0.5 * spin * (1 - part), roll: -0.45 * k, scale: 0.82 }), t * 40 + (k > 0 ? 0 : 2), { talons: meet * (1 - part), amp: 0.6 });
        }
        S.flush(ctx);
        const k = win(t, 0.36, 0.8);
        if (live(k)) motes(ctx, t * 2.4, 96, 44, { n: 18, spread: 40, a: Math.sin(Math.PI * k) });
      }),
    ],

    crane: [
      airAct('双鹤起舞', 11000, (ctx, t, S) => {
        sea(ctx, t * 0.3);
        for (let i = 0; i < 34; i++) { const rnd = mulberry32(200 + i), x = i < 17 ? rnd() * 40 : 152 + rnd() * 40, h = 10 + rnd() * 22; stroke(ctx, [[x, 98], [x + 2 * Math.sin(t * 8 + i), 98 - h * 0.6], [x + 5 * Math.sin(t * 8 + i), 98 - h]], 0.8, 0.45); }
        const off = smooth(0.7, 0.98, t), come = easeOutCubic(win(t, 0, 0.14));
        const dance = smooth(0.14, 0.2, t) * (1 - smooth(0.66, 0.72, t));
        for (const k of [1, -1]) {
          const lag = k > 0 ? 0 : 0.5;
          const hop = Math.max(0, Math.sin((t * 6.5 + lag) * Math.PI)) * dance;
          const bow = Math.max(0, Math.sin((t * 4.2 + lag) * TAU)) * dance * (1 - hop);
          const x = 96 - k * (30 + 110 * (1 - come)) + k * 150 * off * off;
          const y = 71 - 20 * hop - 95 * off * off;
          crane(S, pose({ x, y, yaw: (k > 0 ? 0 : Math.PI) + 0.2, pitch: -0.3 * off, roll: -0.3 * hop * k, scale: 0.98 }), t * 38 + lag * 6, { fly: smooth(0.72, 0.84, t), bow, open: clamp(hop * 1.6 + smooth(0.68, 0.76, t), 0, 1), step: come < 0.98 ? t * 70 : 0 });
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
      airAct('涉水起飞', 10000, (ctx, t, S) => {
        sea(ctx, t);
        const ring = (x, k) => { if (live(k)) for (let j = 0; j < 3; j++) { const r = (4 + 30 * k) * (1 - j * 0.25); ctx.strokeStyle = white(0.8 * (1 - k)); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.ellipse(x, 95, r, r * 0.16, 0, 0, TAU); ctx.stroke(); } };
        const run = smooth(0.5, 0.74, t), up = smooth(0.66, 0.97, t);
        const x = 68 + 36 * run + 170 * up * up, y = 71 - 92 * up * up - 3 * run;
        const bow = smooth(0.18, 0.28, t) * (1 - smooth(0.38, 0.47, t));
        above(ctx, () => { crane(S, pose({ x, y, pitch: -0.34 * up * (1 - up), yaw: 0.16, scale: 1.18 }), t * 34, { fly: smooth(0.72, 0.86, t), bow, open: smooth(0.5, 0.62, t), lift: 1 - smooth(0.46, 0.52, t), step: run > 0 && up < 0.3 ? t * 90 : 0 }); S.flush(ctx); });
        ring(96, win(t, 0.3, 0.52)); ring(72, win(t, 0.5, 0.68)); ring(88, win(t, 0.57, 0.76)); ring(108, win(t, 0.64, 0.86));
        splash(ctx, 90, win(t, 0.56, 0.7), { power: 0.35, seed: 41 }); splash(ctx, 112, win(t, 0.66, 0.82), { power: 0.5, seed: 42 });
        ring(68, win(t, 0.03, 0.3));
      }),
    ],

    hummingbird: [
      airAct('花间悬停', 8500, (ctx, t, S) => {
        const fx = stem(ctx, 138, 52, 1.2, t);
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
      airAct('之字闪现', 7000, (ctx, t, S) => {
        const stops = [[-40, 70], [42, 36], [92, 72], [132, 30], [70, 24], [116, 56], [164, 46], [236, 6]];
        const at = (v) => { const f = clamp(v, 0, 0.999) * (stops.length - 1), i = Math.floor(f), k = smooth(0.55, 1, f - i); return [lerp(stops[i][0], stops[i + 1][0], k), lerp(stops[i][1], stops[i + 1][1], k)]; };
        const u = win(t, 0.02, 0.96);
        if (!live(u)) return;
        const trail = [];
        for (let i = 0; i <= 40; i++) trail.push(at(u - 0.16 + (i / 40) * 0.16));
        for (let i = 1; i < trail.length; i++) if (Math.hypot(trail[i][0] - trail[i - 1][0], trail[i][1] - trail[i - 1][1]) > 0.3) stroke(ctx, [trail[i - 1], trail[i]], 0.4 + (i / 40) * 1.8, 0.6 * (i / 40));
        const p = at(u), q = at(u + 0.02), right = q[0] >= p[0] - 0.5;
        hummer(S, pose({ x: p[0], y: p[1] + Math.sin(t * 80), yaw: right ? 0.2 : Math.PI - 0.2, pitch: -0.25, roll: right ? -0.35 : 0.35, scale: 1.4 }), t * 240);
      }),
      airAct('双雀追逐', 8000, (ctx, t, S) => {
        for (const [x, y, s] of [[30, 74, 0.9], [160, 82, 1.1], [112, 94, 0.8]]) { const fx = stem(ctx, x, y, s, t); blossom(ctx, fx, y, 1.8 * s, t * 0.6); }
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
      airAct('无声扑来', 7500, (ctx, t, S) => {
        moon(ctx, 36, 26, 14, 0.7);
        for (let i = 0; i < 40; i++) { const rnd = mulberry32(800 + i); spot(ctx, rnd() * 192, rnd() * 70, 0.7, 0.3 + 0.5 * Math.abs(Math.sin(t * 9 + i))); }
        const come = easeInCubic(win(t, 0, 0.72)), out = smooth(0.7, 0.96, t);
        owlFront(ctx, 112 - 16 * come + 140 * out * out, 40 + 20 * come - 80 * out * out, 0.22 + 2.1 * come, { open: 1, flap: 0.14 + 0.52 * Math.sin(t * 30), feet: t > 0.5 ? 1 : 0, turn: -0.2 * out });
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
        const form = smooth(0.2, 0.48, t), burst = smooth(0.72, 0.96, t), come = easeOutCubic(win(t, 0, 0.18));
        for (let i = 0; i < whaleDots.length; i++) {
          const p = flockPos(i, rnd, t), q = whaleDots[(i * 7) % whaleDots.length];
          const a = Math.atan2(q[1] - 52, q[0] - 100);
          let x = lerp(p.x - 190 * (1 - come), q[0] + 8 * Math.sin(t * 5) - 4, form), y = lerp(p.y, q[1] + 1.8 * Math.sin(t * 20 + q[0] * 0.05), form);
          x += burst * burst * Math.cos(a) * (90 + 80 * (p.s - 0.55));
          y += burst * burst * Math.sin(a) * (60 + 60 * (p.s - 0.55));
          if (form * (1 - burst) > 0.6) spot(ctx, x, y, 0.55 + 0.35 * p.s, 0.35 + 0.65 * q[2]);
          else starling(ctx, x, y, p.s * 0.9, t * 90 + p.ph, 0.75);
        }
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

    butterfly: [
      airAct('花丛翩跹', 10500, (ctx, t) => {
        const heads = [[36, 78, 1.7], [104, 66, 2.6], [162, 80, 1.9]].map(([x, y, s]) => [stem(ctx, x, y, s / 2, t), y, s]);
        heads.forEach(([x, y, s], i) => blossom(ctx, x, y, s, i + 0.15 * Math.sin(t * 7)));
        const rest = smooth(0.34, 0.44, t) * (1 - smooth(0.66, 0.74, t));
        const path = route([[-40, 30, 0], [30, 44, 0], [66, 22, 0], [104, 46, 0], [104, 46, 0], [138, 26, 0], [170, 50, 0], [236, 10, 0]]);
        const u = win(t, 0, 0.98), p = path(clamp(u, 0, 1));
        const flut = (1 - rest) * 4.5;
        butterfly(ctx, lerp(p.x, 104, rest) + Math.sin(t * 47) * flut * 0.5, lerp(p.y, 48, rest) + Math.sin(t * 61) * flut, 1.15, { ang: 0.28 * Math.sin(t * 13) * (1 - rest), flap: 0.5 + 0.5 * Math.cos(t * lerp(100, 34, rest)) });
        butterfly(ctx, -20 + 240 * win(t, 0.3, 0.92) , 30 + 10 * Math.sin(t * 23) + 3 * Math.sin(t * 61), 0.45, { ang: 0.3, flap: Math.abs(Math.cos(t * 80)), tone: 0.75 });
      }),
      airAct('破茧', 12000, (ctx, t) => {
        branch(ctx, [[-6, 14], [44, 18], [96, 15], [150, 20], [198, 12]], 4);
        const crack = smooth(0.14, 0.3, t), out = smooth(0.28, 0.44, t), grow = smooth(0.4, 0.66, t), leave = smooth(0.74, 0.97, t);
        const shake = Math.sin(t * 190) * 1.6 * crack * (1 - out);
        const half = (k) => {
          ctx.save();
          ctx.translate(96 + shake + k * 2, 19);
          ctx.rotate(-k * 0.34 * out);
          stroke(ctx, [[0, 0], [0, 6]], 1, 0.7);
          ctx.fillStyle = gray(0.55);
          ctx.beginPath(); ctx.moveTo(0, 5); ctx.bezierCurveTo(k * 11, 9, k * 10, 24, 0, 36); ctx.closePath(); ctx.fill();
          for (let i = 0; i < 4; i++) stroke(ctx, [[0, 13 + i * 5], [k * (7 - i), 11 + i * 5]], 0.8, 0.95);
          ctx.restore();
        };
        half(-1); half(1);
        if (crack > 0.05 && out < 0.9) stroke(ctx, [[96 + shake, 24], [93 + shake, 31], [98 + shake, 38], [95 + shake, 24 + 30 * crack]], 1, crack);
        if (out > 0.01) {
          const x = 96 + 130 * leave * leave + 14 * Math.sin(leave * 9) * leave, y = lerp(34, 60, out) - 62 * leave * leave + 4 * Math.sin(t * 50) * leave;
          butterfly(ctx, x, y, lerp(0.6, 1.45, out), { grow, flap: leave > 0.02 ? 0.5 + 0.5 * Math.cos(t * 90) : lerp(0.3, 0.62 + 0.38 * Math.cos(t * 30), grow), ang: 0.5 * leave });
        }
        motes(ctx, t, 96, 36, { n: 12, spread: 26, a: smooth(0.26, 0.34, t) * (1 - smooth(0.5, 0.6, t)) });
      }),
      airAct('蝶群漫天', 10000, (ctx, t) => {
        const rnd = mulberry32(909);
        for (let i = 0; i < 26; i++) {
          const x0 = rnd() * 220 - 30, lag = rnd() * 0.34, sc = 0.24 + rnd() * rnd() * 0.75, ph = rnd() * TAU;
          const u = win(t, lag, lag + 0.64);
          if (!live(u)) continue;
          butterfly(ctx, x0 + 46 * u + 11 * Math.sin(u * 9 + ph), 132 - 165 * u + 6 * Math.sin(u * 27 + ph), sc, { ang: 0.4 * Math.sin(u * 11 + ph), flap: 0.5 + 0.5 * Math.cos(u * 70 + ph), tone: 0.65 + rnd() * 0.3 });
        }
      }),
    ],
  };

  const SKY_PACK = {
    id: 'sky', title: '长空',
    names: { eagle: '雄鹰', crane: '仙鹤', hummingbird: '蜂鸟', owl: '猫头鹰', starling: '椋鸟群', butterfly: '蝴蝶' },
    acts: SKY_ACTS,
  };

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

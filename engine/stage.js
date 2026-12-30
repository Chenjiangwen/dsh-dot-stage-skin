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

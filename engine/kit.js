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

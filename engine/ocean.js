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

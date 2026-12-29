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

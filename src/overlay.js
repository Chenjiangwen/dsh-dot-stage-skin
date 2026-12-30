/* DSH 客户端侧的全窗口点阵纸墨覆盖层。
   引擎来自 dot-stage 的公开源码（kit / stage / ocean / fills），这里只换播放器、调度器和外壳。 */

const DS_STORAGE = 'dot-stage-skin:v1';
const DS_FPS = 24;
const DS_DEFAULTS = {
  paper: 'white', ink: 'theme', creature: 'whale', act: 'random', effect: 'auto', dir: 'random',
  speed: 1, opacity: 26, density: 1, size: 1, gamma: 1, angle: 45, zoom: 1, offset: 0,
  auto: true, intervalMin: 14, intervalMax: 28, water: true, bubbles: true, trail: false,
};

const DS_SLIDERS = [
  ['speed', '速度', 0.4, 2.2, 0.05, (v) => v.toFixed(2) + '×'],
  ['opacity', '墨量', 6, 70, 1, (v) => Math.round(v) + '%'],
  ['density', '网格疏密', 0.6, 2.2, 0.05, (v) => v.toFixed(2)],
  ['size', '点线粗细', 0.5, 1.8, 0.05, (v) => v.toFixed(2)],
  ['gamma', '反差', 0.5, 2.2, 0.05, (v) => v.toFixed(2)],
  ['angle', '网角', 0, 90, 1, (v) => Math.round(v) + '°'],
  ['zoom', '放大', 1, 1.6, 0.05, (v) => v.toFixed(2) + '×'],
  ['offset', '上下', -25, 25, 1, (v) => String(Math.round(v))],
];
const DS_INKS = [['theme', '随纸'], ['indigo', '靛蓝'], ['vermilion', '朱砂'], ['pine', '松绿'], ['amber', '琥珀'], ['random', '随机']];
const DS_DIRS = [['random', '随机'], ['right', '左 → 右'], ['left', '右 → 左']];

function dsLoadParams() {
  const p = { ...DS_DEFAULTS };
  try {
    const raw = JSON.parse(localStorage.getItem(DS_STORAGE) || '{}');
    if (raw && typeof raw === 'object') {
      for (const k of Object.keys(DS_DEFAULTS)) if (typeof raw[k] === typeof DS_DEFAULTS[k]) p[k] = raw[k];
    }
  } catch (e) {}
  if (!PAPERS[p.paper]) p.paper = DS_DEFAULTS.paper;
  if (!PACK.acts[p.creature] && p.creature !== 'random') p.creature = DS_DEFAULTS.creature;
  p.zoom = Math.min(1.6, Math.max(1, Number(p.zoom) || DS_DEFAULTS.zoom));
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
function dsStageFrame(width, height, zoom, offset) {
  const fit = Math.max(width / GRID.width, height / GRID.height);
  const z = Math.max(1, Number(zoom) || 1);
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
.dsdot-inkrow{display:flex;align-items:flex-start;gap:8px;margin-top:7px;}
.dsdot-inkrow .dsdot-chips{flex:1;min-width:0;}
.dsdot-custom{display:inline-flex;align-items:center;gap:6px;color:var(--dsdot-muted);font-size:11px;cursor:pointer;white-space:nowrap;flex:0 0 auto;padding-top:4px;}
.dsdot-color{width:24px;height:22px;padding:1px;border:1px solid var(--dsdot-border);border-radius:6px;background:var(--dsdot-input-bg);cursor:pointer;}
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
  const atlasCanvas = document.createElement('canvas');
  let width = 0, height = 0, dpr = 1;
  let show = null, progress = 0, playing = false, paused = false, effect = 'dots', raf = 0, lastTime = 0, lastDraw = 0;
  let atlasPixels = null, atlasFailed = false;

  function loadAtlas() {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      try {
        atlasCanvas.width = GRID.width * BREACH_ATLAS.columns;
        atlasCanvas.height = GRID.height * Math.ceil(BREACH_ATLAS.frames / BREACH_ATLAS.columns);
        const atlasCtx = atlasCanvas.getContext('2d', { willReadFrequently: true });
        atlasCtx.drawImage(image, 0, 0);
        atlasPixels = atlasCtx.getImageData(0, 0, atlasCanvas.width, atlasCanvas.height).data;
        paint();
      } catch (err) {
        atlasFailed = true;
        console.warn('[dot-stage] 官方鲸鱼图集解码失败', err);
      }
    };
    image.onerror = () => {
      atlasFailed = true;
      console.warn('[dot-stage] 官方鲸鱼图集加载失败');
    };
    image.src = BREACH_ATLAS.url;
  }

  function frameInk(current, t) {
    const acts = PACK.acts[current.id] || PACK.acts[Object.keys(PACK.acts)[0]];
    const act = acts[current.act];
    const out = inkBuffer;
    if (act.kind === 'atlas') {
      if (!atlasPixels) return null;
      const frame = Math.min(BREACH_ATLAS.frames - 1, Math.floor(clamp(t, 0, 1) * BREACH_ATLAS.frames));
      const frameX = frame % BREACH_ATLAS.columns;
      const frameY = Math.floor(frame / BREACH_ATLAS.columns);
      const atlasWidth = GRID.width * BREACH_ATLAS.columns;
      for (let y = 0; y < GRID.height; y++) {
        const srcRow = ((frameY * GRID.height + y) * atlasWidth + frameX * GRID.width) * 4;
        const dstRow = y * GRID.width * 4;
        for (let x = 0; x < GRID.width; x++) {
          const sx = current.mirror ? GRID.width - 1 - x : x;
          out[dstRow + x * 4 + 1] = atlasPixels[srcRow + sx * 4 + 1];
        }
      }
      return out;
    }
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
    if (act.kind === 'atlas' && !atlasPixels) {
      if (atlasFailed) {
        const fallback = acts.findIndex((candidate) => candidate.kind !== 'atlas');
        if (fallback < 0) {
          playing = false;
          show = null;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          onChange('end');
          return;
        }
        show = { ...show, act: fallback };
        progress = 0;
        onChange('start');
      } else {
        paint();
        lastDraw = now;
        raf = requestAnimationFrame(tick);
        return;
      }
    }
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
  loadAtlas();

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
    const p = paper(), v = params.ink;
    if (!v || v === 'theme') return p.defaultInk;
    if (v === 'random') return p.palette[Math.floor(Math.random() * p.palette.length)];
    if (v.charAt(0) === '#') return v;
    return p.inks[v] || p.defaultInk;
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
  canvas.style.opacity = String(params.opacity / 100);
  currentInk = chooseInk();

  function pickCreature() {
    const ids = Object.keys(PACK.acts);
    if (params.creature !== 'random' && PACK.acts[params.creature]) return params.creature;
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
    const mirror = params.dir === 'left' ? true : params.dir === 'right' ? false : Math.random() < 0.5;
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
  titleWrap.append(dsEl('div', 'dsdot-kicker', 'DOT MATRIX · OCEAN'), dsEl('h2', 'dsdot-title', '点阵纸'));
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
    const b = dsButton('', 'dsdot-chip dsdot-ink-chip');
    b.dataset.ink = key;
    const sw = dsEl('span', 'dsdot-swatch');
    b.append(sw, document.createTextNode(label));
    b.addEventListener('click', () => {
      params.ink = key; save(); syncInk(); setCurrentInk(); updateStatus();
    });
    refs.inks.push(b); refs.inkHost.append(b);
  }
  const inkRow = dsEl('div', 'dsdot-inkrow');
  inkRow.append(refs.inkHost);
  const customLabel = dsEl('label', 'dsdot-custom');
  const customInput = dsEl('input', 'dsdot-color');
  customInput.type = 'color'; customInput.title = '自定义墨色';
  refs.custom = customInput;
  customInput.addEventListener('input', () => {
    params.ink = customInput.value; save(); syncInk(); setCurrentInk();
  });
  customLabel.append(customInput, document.createTextNode('自定'));
  inkRow.append(customLabel);
  inkGroup.append(inkRow);
  panel.append(paperGroup, inkGroup);

  // 角色 / 动作 / 印法 / 入场
  const grid1 = dsEl('div', 'dsdot-grid2');
  const creatureField = dsEl('label', 'dsdot-field');
  creatureField.append(dsEl('span', '', '角色'));
  const creatureSel = dsEl('select', 'dsdot-select');
  refs.creature = creatureSel;
  const opts1 = [['random', '随机角色'], ...Object.keys(PACK.acts).map((id) => [id, PACK.names[id] || id])];
  for (const [v, l] of opts1) { const o = dsEl('option', '', l); o.value = v; creatureSel.append(o); }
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
      player.paint();
    });
    row.append(input, out);
    refs.sliders[key] = { input, out, format };
    look.append(row);
  }
  const checks = dsEl('div', 'dsdot-checks');
  for (const [key, label] of [['water', '水面与水花'], ['bubbles', '气泡'], ['trail', '残影']]) {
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
    for (const b of refs.inks) {
      const key = b.dataset.ink;
      const sw = b.querySelector('.dsdot-swatch');
      if (key === 'theme') sw.style.background = p.defaultInk;
      else if (key === 'random') sw.style.background = 'conic-gradient(from 30deg,' + p.palette.join(',') + ')';
      else sw.style.background = p.inks[key];
      b.setAttribute('aria-pressed', String(params.ink === key));
    }
    const cur = params.ink.charAt(0) === '#' ? params.ink : (params.ink === 'theme' ? p.defaultInk : (p.inks[params.ink] || p.defaultInk));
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
    refs.creature.value = params.creature;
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
    FX.water = params.water; FX.bubbles = params.bubbles;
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
    setCreature(id) { if (id !== 'random' && !PACK.acts[id]) return; params.creature = id; params.act = 'random'; save(); syncAll(); playNow(); },
    setEffect(id) { params.effect = id; save(); syncAll(); const s = player.state(); if (!s.show) playNow(); else if (id !== 'auto') player.setEffect(id); },
    setParam(key, value) {
      if (!(key in DS_DEFAULTS) || key === 'paper') return;
      params[key] = value; save();
      if (key === 'water') FX.water = params.water;
      if (key === 'bubbles') FX.bubbles = params.bubbles;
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

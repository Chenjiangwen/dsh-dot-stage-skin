// 构建独立的点阵纸墨网页：海洋 / 长空 / 天象。
// 用法：node web/build.mjs [输出文件，默认 web/index.html]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const skinRoot = resolve(here, '..');
const outFile = process.argv[2] || resolve(here, 'index.html');
const read = (p) => readFileSync(join(skinRoot, p), 'utf8');
const version = JSON.parse(read('package.json')).version;
const tag = `v${version}`;
const { waveFishAnimatedSvg } = await import(join(skinRoot, 'src/wave-fish.mjs'));

const core = `
  const DS_WAVE_FISH_BUTTON = ${JSON.stringify(waveFishAnimatedSvg())};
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
`;

const engine = [
  read('engine/kit.js'),
  read('engine/stage.js'),
  read('engine/ocean.js'),
  read('engine/air.js'),
  read('engine/sky.js'),
  read('engine/weather.js'),
  read('engine/bridge.js'),
  read('engine/scenes.js'),
  read('engine/fills.js'),
  read('src/theme.js'),
  read('src/overlay.js'),
].join('\n');

const iconSvg = read('icon.svg');
const iconUri = 'data:image/svg+xml,' + encodeURIComponent(iconSvg).replace(/%20/g, ' ');

const boot = `
(() => {
  'use strict';
  // DSH 主题 slot 的独立页替代：把纸墨 token 直接写到页面根元素上。
  const state = { preference: 'light', active: { colorScheme: 'light' } };
  const applied = new Set();
  const theme = {
    getTheme() { return { preference: state.preference, active: { colorScheme: state.active.colorScheme } }; },
    setTheme(next) {
      if (next !== 'light' && next !== 'dark') return;
      state.preference = next;
      state.active.colorScheme = next;
      document.documentElement.style.colorScheme = next;
    },
    overrideTokens(id, tokens) {
      const style = document.documentElement.style;
      for (const [key, value] of Object.entries(tokens)) {
        if (!key.startsWith('--')) continue;
        const v = value && typeof value === 'object' ? (value.light ?? value.dark) : value;
        if (v != null) { style.setProperty(key, String(v)); applied.add(key); }
      }
      return () => { for (const key of applied) style.removeProperty(key); applied.clear(); };
    },
  };

  const host = document.getElementById('stage');
  let controller;
  try {
    controller = dsMount({ theme }, host);
  } catch (err) {
    console.error('[dot-stage] mount failed', err);
    document.documentElement.dataset.mountError = String(err && err.stack || err);
    return;
  }
  window.__dotStagePage = controller;

  const root = host.querySelector('.dsdot-root');
  if (root) {
    const credit = document.createElement('div');
    credit.className = 'dm-credit';
    credit.innerHTML = '<a href="https://github.com/Chenjiangwen/dsh-dot-stage-skin/releases/tag/${tag}" target="_blank" rel="noopener"><b>点阵纸 · 海洋 / 长空 / 天象</b><span class="dm-ver">${tag}</span></a><span class="dm-tip">点右下角的小鱼调参数</span>';
    root.append(credit);
  }
})();
`;

const page = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>点阵纸 · 海洋 / 长空 / 天象 — Dot Matrix Stage</title>
<meta name="description" content="点阵纸墨皮肤独立网页：海洋、长空、天象三种场景与转场，在纸面上巡游换场。来自 dsh-dot-stage-skin ${tag}。">
<link rel="icon" href="${iconUri}">
<style>
  html, body { height: 100%; margin: 0; overflow: hidden; background: var(--dsw-alias-bg-base, #ffffff); }
  body { -webkit-font-smoothing: antialiased; }
  #stage { position: fixed; inset: 0; overflow: hidden; }
  .dm-credit { position: absolute; left: 18px; bottom: 14px; z-index: 5; display: flex; align-items: center; gap: 10px; font-size: 11px; line-height: 1.5; letter-spacing: .02em; color: var(--dsdot-muted); pointer-events: none; user-select: none; }
  .dm-credit a { display: inline-flex; align-items: baseline; gap: 6px; color: inherit; text-decoration: none; pointer-events: auto; padding-bottom: 1px; border-bottom: 1px dashed transparent; }
  .dm-credit a:hover, .dm-credit a:focus-visible { border-bottom-color: var(--dsdot-border); outline: none; }
  .dm-credit b { font-weight: 600; color: var(--dsdot-fg); }
  .dm-credit .dm-ver { font-variant-numeric: tabular-nums; opacity: .75; }
  .dm-credit .dm-tip { opacity: .72; }
  @media (max-width: 520px) { .dm-credit { left: 14px; bottom: 10px; } .dm-credit .dm-tip { display: none; } }
  @media (prefers-reduced-motion: reduce) { .dm-credit * { transition: none !important; } }
</style>
</head>
<body>
<main id="stage" aria-label="点阵纸墨舞台"></main>
<noscript>这个页面需要启用 JavaScript 才能播放点阵动画。</noscript>
<script>
/* 由 Chenjiangwen/dsh-dot-stage-skin ${tag} 的引擎与设置面板构建；仅外壳改为独立网页。 */
${core}
${engine}
${boot}
</script>
</body>
</html>
`;
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, page);
console.log(`written ${outFile} (${(Buffer.byteLength(page) / 1024).toFixed(1)} KB) from ${tag}`);

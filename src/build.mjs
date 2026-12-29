// 将点阵引擎、三套纸墨和 DSH 客户端外壳拼成一个可直接加载的浏览器模块。
// 用法：node src/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { waveFishIconSvg, waveFishAnimatedSvg } from './wave-fish.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

// 图标与悬浮开关共用 wave-fish.mjs 的几何：静态图标直接落盘，动画版本拼进 client。
writeFileSync(join(root, 'icon.svg'), waveFishIconSvg());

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

const engineSource = [
  read('engine/kit.js'),
  read('engine/stage.js'),
  read('engine/ocean.js'),
  read('engine/fills.js'),
  read('src/theme.js'),
  read('src/overlay.js'),
].join('\n');
const atlasUrl = `data:image/webp;base64,${readFileSync(join(root, 'assets/breach-atlas.webp')).toString('base64')}`;
if (!engineSource.includes('__BREACH_ATLAS_DATA_URL__')) throw new Error('missing breach atlas placeholder');
const engine = engineSource.replace('__BREACH_ATLAS_DATA_URL__', () => atlasUrl);

const id = '@local/dsh-dot-stage-skin';
const tail = `
  const React = require('react');
  return {
    inject: ['slots', 'theme'],
    apply(ctx) {
      const Component = dsOverlayComponent(React, ctx);
      ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'dot-stage-skin',
        order: -100,
      }, Component)));
    },
  };
`;

const client = `window.__ModuleLoader__.load({
  id: ${JSON.stringify(id)},
  factory(require) {
    'use strict';
${core}
${engine}
${tail}
  },
});
`;
mkdirSync(join(root, 'lib'), { recursive: true });
writeFileSync(join(root, 'lib/client.js'), client);
console.log(`lib/client.js written: ${(Buffer.byteLength(client) / 1024).toFixed(1)} KB`);

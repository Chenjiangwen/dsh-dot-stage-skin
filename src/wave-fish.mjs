// 声波鱼 / wave fish —— 点阵纸皮肤的图标与悬浮开关共用这一份几何。
//
// 形状仍按 fish-voice 的 75×28 母版坐标描述（[主条高, 顶部, 灰倒影高]），
// 但在 36×36 的 DSH 插件图标里加粗了条、放大了纵向比例，并在鱼头补了第 14 根。
// 图标是静态 SVG；悬浮开关里的同一只鱼用 CSS 让各列上下摆动。

export const WAVE_FISH = {
  viewBox: 36,
  // 原稿 75 宽里 13 列、列距 6、条宽 2.9；14 列放进 36 格，条加粗到 1.8。
  barWidth: 1.8,
  pitch: 2.56,
  // 纵向从原稿 28 放大到约 25（原稿 28.5 × 0.88 = 25.08），小尺寸下更清楚。
  yScale: 0.88,
  greyGap: 1.8,
  grey: '#8a8a8a',
  colors: ['#aeb6be', '#4c535a'],
  // 原稿 13 列的坐标（fish-voice/src/client.jsx 的 FISH_COLUMNS），鱼头前补第 14 列。
  columns: [
    [5.5, 4.5, 4], // 新补的鱼头：一根短主条 + 一小段灰倒影
    [9, 2.5, 7], [14, 0.5, 9], [16, 0, 9.5], [15.5, 0.5, 9], [18.5, 1.5, 4],
    [18, 3, 0], [21, 6, 0], [19, 9, 0], [17.5, 11, 0], [10.5, 12, 0],
    [14, 4, 0], [5.5, 5, 0], [2.5, 5, 0],
  ],
  // 悬在从左边数第 11 列（原稿第 10 列）上方的小鳍点。
  fin: { column: 10, top: 3, height: 3.5 },
  // 原稿整个主条区域的纵向范围，用于把整只鱼在 36 格里垂直居中。
  sourceTop: 0,
  sourceBottom: 28.5,
};

const round = (n) => Math.round(n * 100) / 100;

/** 把母版坐标换算成 36×36 里的矩形；返回按列分组的可渲染数据。 */
export function waveFishRects(fish = WAVE_FISH) {
  const n = fish.columns.length;
  const totalWidth = (n - 1) * fish.pitch + fish.barWidth;
  const x0 = (fish.viewBox - totalWidth) / 2;
  const y0 = (fish.viewBox - (fish.sourceBottom - fish.sourceTop) * fish.yScale) / 2;
  const rx = round(fish.barWidth / 2);
  const make = (column, kind, x, top, height) => {
    const h = round(height * fish.yScale);
    return {
      column, kind, x: round(x), y: round(y0 + top * fish.yScale), w: fish.barWidth, h,
      rx: round(Math.min(rx, h / 2)),
      fill: kind === 'grey' ? fish.grey : 'gradient',
    };
  };
  const rects = [];
  fish.columns.forEach(([height, top, grey], column) => {
    const x = x0 + column * fish.pitch;
    if (column === fish.fin.column) rects.push(make(column, 'fin', x, fish.fin.top, fish.fin.height));
    rects.push(make(column, 'body', x, top, height));
    if (grey > 0) rects.push(make(column, 'grey', x, top + height + fish.greyGap, grey));
  });
  return rects;
}

function defs(id, fish = WAVE_FISH) {
  const total = (fish.columns.length - 1) * fish.pitch + fish.barWidth;
  const x0 = round((fish.viewBox - total) / 2);
  const x1 = round(x0 + total);
  return `<defs><linearGradient id="${id}" x1="${x0}" y1="0" x2="${x1}" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${fish.colors[0]}"/><stop offset="1" stop-color="${fish.colors[1]}"/></linearGradient></defs>`;
}

function rectMarkup(r, gradientId) {
  return `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.rx}" fill="${r.kind === 'grey' ? r.fill : `url(#${gradientId})`}"/>`;
}

/** 静态插件图标：36×36、透明、自包含；不含样式/脚本/动画/文字。 */
export function waveFishIconSvg(fish = WAVE_FISH) {
  const id = 'dot-stage-wave-fish';
  const rects = waveFishRects(fish);
  const body = rects.map((r) => rectMarkup(r, id)).join('\n  ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" role="img" aria-label="声波鱼">
  ${defs(id, fish)}
  ${body}
</svg>\n`;
}

// 尾巴不是整根平移：尾柄和尾鳍分成两层，各自绕鱼身关节旋转。
// 尾柄带一点上下位移接住身体波，尾鳍再晚 2 列（110ms）启动，形成甩尾的滞后。
export const WAVE_FISH_TAIL = {
  tailStart: 10,
  finStart: 12,
  tailAngle: 11,
  finAngle: 14,
  tailOrigin: [24.8, 19.5],
  finOrigin: [30, 15.5],
};

/** 悬浮开关里的同一只鱼：身体逐列起波，尾柄绕关节旋转，尾鳍滞后甩动。 */
export function waveFishAnimatedSvg(fish = WAVE_FISH, tail = WAVE_FISH_TAIL) {
  const id = 'dsdot-fish-grad';
  const n = fish.columns.length;
  const rects = waveFishRects(fish);
  const amp = (i) => {
    const t = i / (n - 1);
    // 鱼头几乎不动，越靠尾部摆幅越大；单位是按钮里的 CSS px。
    return (0.18 + 2.9 * Math.pow(t, 1.6)).toFixed(2);
  };
  const inner = (i) => rects.filter((r) => r.column === i).map((r) => rectMarkup(r, id)).join('');
  const body = [];
  for (let i = 0; i < tail.tailStart; i++) {
    body.push(`<g class="dsdot-fish-col" style="--dsdot-i:${i};--dsdot-amp:${amp(i)}">${inner(i)}</g>`);
  }
  const tailSegs = [];
  for (let i = tail.tailStart; i < tail.finStart; i++) tailSegs.push(`<g class="dsdot-fish-seg">${inner(i)}</g>`);
  const finSegs = [];
  for (let i = tail.finStart; i < n; i++) finSegs.push(`<g class="dsdot-fish-seg">${inner(i)}</g>`);
  const pivot = (p) => `${p[0]}px ${p[1]}px`;
  const tailGroup = `<g class="dsdot-fish-tail" style="--dsdot-i:${tail.tailStart};--dsdot-amp:${amp(tail.tailStart)};--dsdot-angle:${tail.tailAngle};transform-origin:${pivot(tail.tailOrigin)}">${tailSegs.join('')}<g class="dsdot-fish-fin" style="--dsdot-i:${tail.finStart};--dsdot-angle:${tail.finAngle};transform-origin:${pivot(tail.finOrigin)}">${finSegs.join('')}</g></g>`;
  return `<svg class="dsdot-fish" viewBox="0 0 36 36" aria-hidden="true" focusable="false">${defs(id, fish)}${body.join('')}${tailGroup}</svg>`;
}

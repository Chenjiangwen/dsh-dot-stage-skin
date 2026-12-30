import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/overlay.js', import.meta.url), 'utf8');
const context = { GRID: { width: 192, height: 108 }, SEA: 94 };
vm.runInNewContext(source + '\n;globalThis.stageFrame = dsStageFrame;', context);
const frame = context.stageFrame;

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);
const covers = (f, width, height) => {
  assert.ok(f.left <= 1e-6, `left ${f.left}`);
  assert.ok(f.top <= 1e-6, `top ${f.top}`);
  assert.ok(f.left + f.w >= width - 1e-6, `right ${f.left + f.w}`);
  assert.ok(f.top + f.h >= height - 1e-6, `bottom ${f.top + f.h}`);
};

test('16:9 fills exactly with no crop', () => {
  const f = frame(1920, 1080, 1, 0);
  close(f.left, 0); close(f.top, 0); close(f.w, 1920); close(f.h, 1080);
});

test('14-inch MacBook and 16:10 monitors crop the sides instead of letterboxing', () => {
  for (const [width, height] of [[1512, 982], [1920, 1200], [2560, 1600]]) {
    const f = frame(width, height, 1, 0);
    covers(f, width, height);
    close(f.top, 0);
    close(f.h, height);
    assert.ok(f.left < 0);
    assert.ok(f.left + f.w > width);
  }
});

test('ultrawide screens fill the width and keep the waterline at the bottom', () => {
  for (const [width, height] of [[2560, 1080], [3440, 1440], [5120, 1440]]) {
    const f = frame(width, height, 1, 0);
    covers(f, width, height);
    close(f.left, 0);
    close(f.w, width);
    close(f.top + 94 * (f.w / 192), height);
    assert.ok(f.top < 0);
  }
});

test('size above 1x keeps the stage covered', () => {
  for (const zoom of [1, 1.2, 1.6]) {
    const f = frame(1920, 1080, zoom, 0);
    covers(f, 1920, 1080);
  }
  close(frame(1920, 1080, 1.2, 0).w, 2304);
  close(frame(1920, 1080, 1.2, 0).h, 1296);
});

test('size below 1x shrinks the stage around its center instead of clamping', () => {
  const f = frame(1920, 1080, 0.7, 0);
  close(f.w, 1344);
  close(f.h, 756);
  close(f.left, (1920 - f.w) / 2);
  close(f.top, (1080 - f.h) / 2);
  assert.ok(f.top > 0 && f.left > 0);
  const small = frame(1920, 1080, 0.3, 0);
  close(small.w, 576);
  close(small.h, 324);
  close(small.left, (1920 - small.w) / 2);
  close(frame(1920, 1080, 0.2, 0).w, 576);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const kit = readFileSync(new URL('../engine/kit.js', import.meta.url), 'utf8');
const context = { clamp: (v, a, b) => Math.max(a, Math.min(b, v)), FX: { animalScale: 1 } };
vm.runInNewContext('const TAU = Math.PI * 2;\n' + kit + '\n;globalThis.pose = pose;', context);

test('animal size scales the creature around its own anchor', () => {
  const normal = context.pose({ x: 100, y: 50, scale: 1 });
  context.FX.animalScale = 2;
  const bigger = context.pose({ x: 100, y: 50, scale: 1 });
  context.FX.animalScale = 0.5;
  const smaller = context.pose({ x: 100, y: 50, scale: 1 });
  context.FX.animalScale = 1;
  assert.deepEqual([...normal.at([0, 0, 0])], [100, 50, 0]);
  assert.deepEqual([...bigger.at([0, 0, 0])], [100, 50, 0]);
  assert.deepEqual([...bigger.at([10, 0, 0])], [120, 50, 0]);
  assert.deepEqual([...smaller.at([10, 0, 0])], [105, 50, 0]);
  assert.equal(bigger.scale, 2);
  assert.equal(smaller.scale, 0.5);
});

const overlay = readFileSync(new URL('../src/overlay.js', import.meta.url), 'utf8');
const overlayContext = { GRID: { width: 192, height: 108 }, SEA: 94 };
vm.runInNewContext(overlay + '\n;globalThis.sliders = DS_SLIDERS;', overlayContext);

test('画面 sliders expose 舞台大小 and 动物大小 separately', () => {
  const byKey = Object.fromEntries(overlayContext.sliders.map(([key, label, min, max, step]) => [key, { label, min, max, step }]));
  assert.equal(byKey.zoom.label, '舞台大小');
  assert.equal(byKey.zoom.min, 0.3);
  assert.equal(byKey.zoom.max, 1.6);
  assert.equal(byKey.animalScale.label, '动物大小');
  assert.equal(byKey.animalScale.min, 0.5);
  assert.equal(byKey.animalScale.max, 2);
});

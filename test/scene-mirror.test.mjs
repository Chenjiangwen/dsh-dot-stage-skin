import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const overlay = readFileSync(new URL('../src/overlay.js', import.meta.url), 'utf8');
const context = { GRID: { width: 192, height: 108 }, SEA: 94 };
vm.runInNewContext(overlay + '\n;globalThis.mirrorFor = dsMirrorFor;', context);
const { mirrorFor } = context;

test('weather and bridge scenes never mirror, so the AI fireworks stay readable', () => {
  for (const scene of ['weather', 'bridge']) {
    for (const dir of ['left', 'right', 'random']) assert.equal(mirrorFor(scene, dir), false);
  }
});

test('ocean and sky keep the 入场 direction', () => {
  for (const scene of ['ocean', 'sky']) {
    assert.equal(mirrorFor(scene, 'left'), true);
    assert.equal(mirrorFor(scene, 'right'), false);
  }
});

test('random direction still mirrors animal scenes both ways', () => {
  const seen = new Set();
  for (let i = 0; i < 400; i++) seen.add(mirrorFor('sky', 'random'));
  assert.deepEqual([...seen].sort(), [false, true]);
});

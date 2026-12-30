import test from 'node:test';
import assert from 'node:assert/strict';
import { waveFishIconSvg, waveFishAnimatedSvg, WAVE_FISH_TAIL } from '../src/wave-fish.mjs';

test('static icon stays a plain 36×36 SVG without animation', () => {
  const svg = waveFishIconSvg();
  assert.match(svg, /viewBox="0 0 36 36"/);
  assert.match(svg, /aria-label="声波鱼"/);
  for (const forbidden of ['<style', '<script', '<animate', '@keyframes']) assert.ok(!svg.includes(forbidden), forbidden);
});

test('floating fish has an articulated tail with a later-swishing fin', () => {
  const svg = waveFishAnimatedSvg();
  assert.match(svg, /class="dsdot-fish-tail"/);
  assert.match(svg, /class="dsdot-fish-fin"/);
  assert.ok(WAVE_FISH_TAIL.finStart > WAVE_FISH_TAIL.tailStart);
  assert.ok(WAVE_FISH_TAIL.finAngle > WAVE_FISH_TAIL.tailAngle);
  // 尾柄在第 10 列，尾鳍第 12 列起（比尾柄晚 110ms）；两段绕各自的关节旋转。
  assert.match(svg, new RegExp(`class="dsdot-fish-tail" style="--dsdot-i:${WAVE_FISH_TAIL.tailStart};[^"]*--dsdot-angle:${WAVE_FISH_TAIL.tailAngle};transform-origin:${WAVE_FISH_TAIL.tailOrigin.join('px ')}px"`));
  assert.match(svg, new RegExp(`class="dsdot-fish-fin" style="--dsdot-i:${WAVE_FISH_TAIL.finStart};[^"]*--dsdot-angle:${WAVE_FISH_TAIL.finAngle};transform-origin:${WAVE_FISH_TAIL.finOrigin.join('px ')}px"`));
  // 尾柄 2 列 + 尾鳍 2 列共 4 根条留在旋转组里；身体仍保留 10 列逐列起波。
  assert.equal((svg.match(/class="dsdot-fish-seg"/g) || []).length, 4);
  assert.equal((svg.match(/class="dsdot-fish-col"/g) || []).length, WAVE_FISH_TAIL.tailStart);
});

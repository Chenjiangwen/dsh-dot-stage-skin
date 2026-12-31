import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/overlay.js', import.meta.url), 'utf8');
const context = { GRID: { width: 192, height: 108 }, SEA: 94 };
vm.runInNewContext(source + '\n;globalThis.inkChoices = DS_INKS; globalThis.inkColor = dsInkColor;', context);
const { inkChoices, inkColor } = context;

function loadWith(stored) {
  const store = { ...stored };
  const ctx = {
    GRID: { width: 192, height: 108 }, SEA: 94,
    PAPERS: { white: { defaultInk: '#234a6b' }, black: { defaultInk: '#e6c88f' } },
    PACK: { acts: { whale: [] } },
    localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } },
  };
  vm.runInNewContext(source + '\n;globalThis.loadParams = dsLoadParams;', ctx);
  return ctx.loadParams();
}
const paper = {
  defaultInk: '#234a6b',
  inks: { indigo: '#2747b0', vermilion: '#c4432b' },
  palette: ['#2747b0', '#c4432b', '#1f7a63', '#c98a1b', '#6b4b32'],
};

test('ink choices put 素白 and 玄墨 right after 自定 and drop 随纸', () => {
  const labels = inkChoices.map(([, label]) => label);
  assert.deepEqual([...labels.slice(0, 3)], ['自定', '素白', '玄墨']);
  assert.ok(labels.includes('靛蓝'));
  assert.ok(!labels.includes('随纸'));
  assert.ok(!labels.includes('白色'));
  assert.ok(!labels.includes('黑色'));
});

test('fixed ink colours resolve regardless of paper', () => {
  assert.equal(inkColor(paper, 'white'), '#ffffff');
  assert.equal(inkColor(paper, 'black'), '#000000');
  assert.equal(inkColor(paper, 'indigo'), '#2747b0');
  assert.equal(inkColor(paper, '#ff8800'), '#ff8800');
  assert.equal(inkColor(paper, 'theme'), paper.defaultInk);
});

test('random ink is an arbitrary 24-bit RGB colour, not limited to the palette', () => {
  const seen = new Set();
  for (let i = 0; i < 200; i++) {
    const c = inkColor(paper, 'random');
    assert.match(c, /^#[0-9a-f]{6}$/);
    seen.add(c);
  }
  assert.ok(seen.size > 50, `only ${seen.size} distinct colours`);
  assert.ok([...seen].some((c) => !paper.palette.includes(c)));
});

test('legacy theme ink migrates to a fixed hex colour and stops following paper', () => {
  const migrated = loadWith({ 'dot-stage-skin:v1': JSON.stringify({ paper: 'black', ink: 'theme' }) });
  assert.equal(migrated.ink, '#e6c88f');
  const fresh = loadWith({});
  assert.equal(fresh.ink, '#234a6b');
  assert.ok(fresh.ink.startsWith('#'));
});

test('legacy saved zoom below 1x is reset to full-width 1.00x; new saved sizes are kept', () => {
  const legacy = loadWith({ 'dot-stage-skin:v1': JSON.stringify({ zoom: 0.5 }) });
  assert.equal(legacy.zoom, 1);
  assert.equal(legacy.zoomFree, true);
  const current = loadWith({ 'dot-stage-skin:v1': JSON.stringify({ zoom: 0.3, zoomFree: true }) });
  assert.equal(current.zoom, 0.3);
});


test('default role is random, and only an explicit saved role pins the creature', () => {
  assert.equal(loadWith({}).creature, 'random');
  assert.equal(loadWith({ 'dot-stage-skin:v1': JSON.stringify({ creature: 'whale' }) }).creature, 'whale');
  assert.equal(loadWith({ 'dot-stage-skin:v1': JSON.stringify({ creature: 'no-such-creature' }) }).creature, 'random');
});

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { contributions } from '../scripts/contributions.mjs';

const read = (file) => readFileSync(file, 'utf8');

test('a clean build reproduces the README and every static SVG', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'profile-'));
  t.after(() => rmSync(dir, { recursive: true }));
  mkdirSync(join(dir, 'assets'));
  execFileSync(process.execPath, [resolve('scripts/generate-profile.mjs')], { cwd: dir });
  assert.equal(read(join(dir, 'README.md')), read('README.md'));
  for (const name of readdirSync(join(dir, 'assets'))) {
    assert.equal(read(join(dir, 'assets', name)), read(join('assets', name)), name);
  }
});

test('all image sources are local, including mobile and night views', () => {
  const readme = read('README.md');
  const sources = [...readme.matchAll(/(?:src|srcset)="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(sources.includes('./assets/guangzhou-dark-mobile.webp'));
  assert.ok(sources.includes('./assets/contributions-mobile.svg'));
  for (const src of sources) {
    assert.match(src, /^\.\/assets\/[\w.-]+\.(svg|webp)$/);
    const data = readFileSync(src);
    if (src.endsWith('.webp')) {
      assert.equal(data.toString('ascii', 8, 12), 'WEBP', src);
    } else {
      assert.doesNotMatch(data.toString(), /<(?:script|foreignObject)\b|href="(?!#)/i, src);
    }
  }
  assert.match(readme, /href="https:\/\/wufulin\.github\.io\/#esp32-iphone"/);
  assert.doesNotMatch(readme, /github\.com\/wufulin\/esp32-iphone/i);
});

function calendar(counts) {
  return {
    totalContributions: counts.reduce((a, b) => a + b, 0),
    weeks: counts.map((contributionCount, i) => ({
      contributionDays: [
        { date: ['2026-12-27', '2027-01-03', '2027-01-10'][i], contributionCount },
      ],
    })),
  };
}

test('calendar weeks and month labels roll over the year boundary', () => {
  const graph = contributions(calendar([3, 10, 1]), false);
  assert.match(graph, /14<\/tspan> 次贡献/);
  assert.match(graph, />Dec<[\s\S]*>Jan</);
  assert.equal(graph.match(/class="shine"/g).length, 1);
});

test('an inactive year has a flat line and no fictional peaks', () => {
  for (const mobile of [true, false]) {
    const graph = contributions(calendar([0, 0, 0]), mobile);
    assert.match(graph, /0<\/tspan> 次贡献/);
    assert.doesNotMatch(graph, /NaN|Infinity|class="shine"/);
  }
});

test('an inconsistent response cannot replace the last published graph', () => {
  assert.throws(
    () => contributions({ ...calendar([2, 5, 9]), totalContributions: 18 }, false),
    /Incomplete/,
  );
});

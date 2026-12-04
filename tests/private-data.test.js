import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

const guard = resolve('scripts/check-private-data.mjs');

test('repository guard blocks staged records and finds records removed before a branch tip', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'aqua-inquiry-guard-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  const run = (...args) => spawnSync(process.execPath, [guard, ...args], { cwd, encoding: 'utf8' });
  git('init', '--quiet');
  git('config', 'user.email', 'qa@example.invalid');
  git('config', 'user.name', 'Synthetic QA');
  writeFileSync(join(cwd, 'catalog.json'), '[{"name":"Shower","category":"Fittings"}]');
  git('add', 'catalog.json');
  git('commit', '-qm', 'Public catalog');
  const base = git('rev-parse', 'HEAD');
  assert.equal(run().status, 0);

  mkdirSync(join(cwd, 'data'));
  writeFileSync(join(cwd, 'data', 'snapshot.json'), '[]');
  git('add', 'data/snapshot.json');
  assert.equal(run().status, 1);
  git('rm', '-f', 'data/snapshot.json');

  writeFileSync(join(cwd, 'capture.json'), JSON.stringify([{ name: 'SYNTHETIC', email: 'qa@example.invalid', message: 'QA-only' }]));
  git('add', 'capture.json');
  const blocked = run();
  assert.equal(blocked.status, 1);
  assert.doesNotMatch(blocked.stderr, /SYNTHETIC|qa@example\.invalid|QA-only/);
  git('commit', '-qm', 'Simulate an accidental commit');
  git('rm', 'capture.json');
  git('commit', '-qm', 'Remove accidental file');
  assert.equal(run().status, 0);
  assert.equal(run(base, git('rev-parse', 'HEAD')).status, 1);
});

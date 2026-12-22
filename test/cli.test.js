import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { suggest } from '../src/index.js';

const BIN = fileURLToPath(new URL('../bin/design-direction.js', import.meta.url));
const run = (args, options) => spawnSync(process.execPath, [BIN, ...args], { encoding: 'utf8', ...options });
const best = (brief) => { const [first] = suggest(brief); return first.score > 0 ? first.id : null; };
const score = (brief, id) => suggest(brief).find((d) => d.id === id).score;

test('briefs lead to a fitting direction, in English and Russian', () => {
  const expected = {
    'Landing page for a small bakery, warm but not cute': 'two-ink-menu',
    'Dashboard for solar energy sensors': 'night-instrument',
    'Admin tool to edit product settings': 'control-desk',
    'Real estate listings in the old town': 'map-room',
    'Сайт стоматологической клиники для пожилых, спокойный': 'quiet-clinic',
    'Турнирная таблица дворовой футбольной лиги': 'pitch',
    'Учёт счетов и налогов для бухгалтера': 'ledger',
    'Игрушки для детей': 'wooden-blocks',
  };
  for (const [brief, id] of Object.entries(expected)) assert.equal(best(brief), id, brief);
});

test('scoring: negation, word limits, ё, and a word counted once', () => {
  assert.ok(score('a playful toy', 'wooden-blocks') > score('a toy', 'wooden-blocks'));
  assert.ok(score('a toy, not too playful', 'wooden-blocks') < score('a toy', 'wooden-blocks'));
  assert.equal(score('не детский', 'wooden-blocks'), -4);
  assert.ok(score('not expensive. toys', 'wooden-blocks') > 0); // a full stop ends the negation
  assert.equal(best('мёд'), best('мед'));
  assert.equal(score('texture and stationery', 'marked-manuscript'), 0);
  assert.equal(score('детали', 'wooden-blocks'), 0);
  assert.equal(score('toys toys toys', 'wooden-blocks'), 3);
  assert.equal(best('SaaS landing page'), null);
});

test('the score is the sum of the listed reasons', () => {
  for (const d of suggest('loud concert poster for kids, not calm, быстро')) assert.equal(d.score, d.reasons.reduce((n, r) => n + r.points, 0));
});

test('suggest, show, list', () => {
  const found = run(['suggest', 'Меню ресторана']);
  assert.equal(found.status, 0);
  assert.match(found.stdout, /^two-ink-menu {2}6[\s\S]+Prata[\s\S]+Next: design-direction show two-ink-menu/);
  assert.equal(run(['suggest', 'SaaS landing page']).status, 1);
  assert.equal(JSON.parse(run(['suggest', 'menu', '--json', '--top', '1']).stdout).length, 1);
  const shown = run(['show', 'ledger']).stdout;
  assert.match(shown, /## ledger: Accounting ledger/);
  assert.match(shown, /--on-accent: #ffffff;/);
  assert.equal(JSON.parse(run(['show', 'ledger', '--json']).stdout).palette.bg, '#E6EEDF');
  assert.ok(run(['list']).stdout.trim().split('\n').length >= 14);
});

test('install copies the skill, refuses to overwrite, and --force keeps other files', () => {
  const dir = mkdtempSync(join(tmpdir(), 'design-direction-'));
  const env = { ...process.env, HOME: dir, USERPROFILE: dir };
  const target = join(dir, '.claude', 'skills', 'design-direction');
  const original = readFileSync(new URL('../skills/design-direction/SKILL.md', import.meta.url), 'utf8');
  try {
    assert.equal(run(['install'], { cwd: dir }).status, 0);
    assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), original);
    assert.ok(existsSync(join(target, 'references', 'directions.md')));

    writeFileSync(join(target, 'SKILL.md'), 'mine');
    writeFileSync(join(target, 'notes.md'), 'keep');
    const refused = run(['install', '--user'], { env });
    assert.equal(refused.status, 2);
    assert.match(refused.stderr, /already exists/);
    assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), 'mine');

    assert.equal(run(['install', '--user', '--force'], { env }).status, 0);
    assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), original);
    assert.equal(readFileSync(join(target, 'notes.md'), 'utf8'), 'keep');
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test('bad usage', () => {
  for (const args of [[], ['suggest'], ['show'], ['show', 'nope'], ['nope'], ['--nope'], ['suggest', 'menu', '--top', '0']]) assert.equal(run(args).status, 2, args.join(' '));
  assert.match(run(['--help']).stdout, /Exit codes/);
  assert.match(run(['--version']).stdout, /^\d+\.\d+\.\d+/);
});

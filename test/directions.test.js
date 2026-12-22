import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KEYWORDS, TEXT_PAIRS, contrast, directions, parseDirections } from '../src/index.js';

const all = directions();
const skill = readFileSync(new URL('../skills/design-direction/SKILL.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');

test('contrast matches published WCAG values', () => {
  assert.equal(contrast('#000000', '#FFFFFF'), 21);
  assert.equal(contrast('#777777', '#FFFFFF').toFixed(2), '4.48');
  assert.equal(contrast('#FFFFFF', '#767676').toFixed(2), '4.54');
});

test('every text and background pair reaches 4.5:1', () => {
  for (const d of all) for (const [a, b] of TEXT_PAIRS) {
    const ratio = contrast(d.palette[a], d.palette[b]);
    assert.ok(ratio >= 4.5, `${d.id}: ${a} on ${b} is ${ratio.toFixed(2)}`);
  }
});

test('directions are complete, unique and differ from each other', () => {
  assert.ok(all.length >= 14);
  for (const key of ['id', 'name', 'idea']) assert.equal(new Set(all.map((d) => d[key])).size, all.length, key);
  const lead = all.map((d) => d.fonts.latin[0]);
  assert.equal(new Set(lead).size, all.length, 'two directions share a leading font');
  const distance = (a, b) => Math.hypot(...[1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)));
  for (const [i, a] of all.entries()) for (const b of all.slice(i + 1)) {
    const same = distance(a.palette.bg, b.palette.bg) < 24 && distance(a.palette.accent, b.palette.accent) < 60;
    assert.ok(!same, `${a.id} and ${b.id} have nearly the same background and accent`);
  }
});

test('keywords exist for exactly the directions in the file', () => {
  assert.deepEqual(Object.keys(KEYWORDS).sort(), all.map((d) => d.id).sort());
  for (const [id, lists] of Object.entries(KEYWORDS)) {
    assert.ok(/[a-z]/.test(lists.subject) && /[а-я]/.test(lists.subject), `${id} needs English and Russian words`);
    assert.ok(!/ё/.test(Object.values(lists).join()), `${id}: write е instead of ё`);
  }
});

test('a broken directions file is reported, not half read', () => {
  assert.throws(() => parseDirections('## Bad Heading\ntext'), /Bad heading/);
  assert.throws(() => parseDirections('## a: A\nidea\n\n- **Suits:** x\n'), /a: no "Does not suit"/);
  assert.equal(parseDirections(all[0].markdown.replaceAll('\n', '\r\n'))[0].id, all[0].id);
});

test('SKILL.md: frontmatter, length, and references that exist', () => {
  const [, front] = /^---\n([\s\S]+?)\n---\n/.exec(skill);
  const fields = Object.fromEntries(front.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  assert.equal(fields.name, 'design-direction');
  // An unquoted YAML value may not contain ": ", and Claude Code cuts descriptions at 1,536 characters.
  assert.ok(fields.description.length <= 1024 && !fields.description.includes(': ') && !/[<>]/.test(fields.description));
  assert.ok(skill.split('\n').length < 250);
  const table = skill.split('| :- | :- |\n')[1].split('\n\n')[0];
  const named = table.split('\n').flatMap((row) => row.split('|')[2].split(',').map((s) => s.trim()));
  const ids = new Set(all.map((d) => d.id));
  for (const id of named) assert.ok(ids.has(id), `SKILL.md mentions ${id}`);
  assert.deepEqual([...ids].filter((id) => !named.includes(id)), [], 'directions missing from the table');
});

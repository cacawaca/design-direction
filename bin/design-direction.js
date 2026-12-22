#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { directions, toCss } from '../src/directions.js';
import { install } from '../src/install.js';
import { isCyrillic, suggest } from '../src/suggest.js';

const USAGE = `design-direction - choose a specific visual direction before writing any UI

Usage:
  design-direction suggest "<brief>"   rank directions for a brief (English or Russian)
  design-direction list                all directions with their ideas
  design-direction show <id>           one direction in full, with its palette as CSS
  design-direction install             copy the Claude Code skill to ./.claude/skills

Options:
  --top <n>      suggest: how many to print (default 3)
  --user         install: into ~/.claude/skills, for all projects
  --force        install: overwrite an existing copy of the skill
  --json         data output (suggest, list, show)
  --version, --help

suggest only counts words (subject +3, mood +2, against -4) and shows which ones
it counted. It does not understand the brief; you or the assistant decide.

Exit codes: 0 ok, 1 nothing in the brief matched, 2 bad usage.
`;

const NOTHING = `No word in the brief matched, so there is nothing to rank.
"Landing page", "SaaS" and "AI" name a category, not a subject. Add what people actually handle
(invoices, routes, recipes), who they are, and one word for the mood. Or read: design-direction list`;

const signed = (n) => (n > 0 ? `+${n}` : String(n));

function runSuggest(brief, { json, top }) {
  const count = Number(top);
  if (!Number.isInteger(count) || count < 1) { console.error('--top must be a whole number above 0.'); return 2; }
  const ranked = suggest(brief).filter((d) => d.score > 0).slice(0, count);
  if (json) console.log(JSON.stringify(ranked, null, 2));
  else if (!ranked.length) console.log(NOTHING);
  else {
    const cyrillic = isCyrillic(brief);
    for (const d of ranked) {
      console.log(`${d.id}  ${d.score}\n  ${d.idea}`);
      console.log(`  Why:   ${d.reasons.map((r) => `${r.word} ${signed(r.points)}`).join(', ')}`);
      console.log(`  Fonts: ${(cyrillic ? d.fonts.cyrillic : d.fonts.latin).join(', ')}${cyrillic ? ' (with Cyrillic)' : ''}`);
      console.log(`  Color: ${['bg', 'text', 'accent'].map((role) => `${role} ${d.palette[role]}`).join('  ')}\n`);
    }
    if (ranked.length > 1 && ranked[0].score === ranked[1].score) console.log('The first ones are tied: pick by the subject, not by the order.');
    console.log(`Next: design-direction show ${ranked[0].id}`);
  }
  return ranked.length ? 0 : 1;
}

function runShow(id, json) {
  const direction = directions().find((d) => d.id === id);
  if (!direction) { console.error(`Unknown direction: ${id}. See design-direction list.`); return 2; }
  const { markdown, ...data } = direction;
  console.log(json ? JSON.stringify(data, null, 2) : `${markdown}\n\n${toCss(direction)}`);
  return 0;
}

function runInstall(options) {
  try {
    const { target, files } = install(options);
    console.log(`Wrote ${files.length} files to ${target}:\n${files.map((f) => `  ${f}`).join('\n')}\nStart a new Claude Code session and type /design-direction, or just ask for a page.`);
    return 0;
  } catch (error) {
    if (!error.code) throw error;
    console.error(error.message);
    return 2;
  }
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      top: { type: 'string', default: '3' }, user: { type: 'boolean' }, force: { type: 'boolean' }, json: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' },
    },
  });
  const [verb, ...rest] = positionals;
  if (values.version) { console.log(JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version); return 0; }
  if (values.help) { process.stdout.write(USAGE); return 0; }
  if (verb === 'suggest' && rest.join(' ').trim()) return runSuggest(rest.join(' '), values);
  if (verb === 'show' && rest.length === 1) return runShow(rest[0], values.json);
  if (verb === 'install' && !rest.length) return runInstall({ user: values.user, force: values.force });
  if (verb === 'list' && !rest.length) {
    if (values.json) console.log(JSON.stringify(directions().map(({ id, name, idea }) => ({ id, name, idea })), null, 2));
    else for (const d of directions()) console.log(`${d.id.padEnd(18)} ${d.idea.replace(/\n/g, ' ')}`);
    return 0;
  }
  process.stderr.write(USAGE);
  return 2;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(error.code?.startsWith('ERR_PARSE_ARGS') ? `${error.message}\n\n${USAGE}` : error);
  process.exitCode = 2;
}

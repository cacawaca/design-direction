import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SKILL_DIR } from './directions.js';

/** Copies the skill to <base>/.claude/skills/design-direction. Returns { target, files }, or throws when it exists. */
export function install({ user = false, force = false, cwd = process.cwd() } = {}) {
  const source = fileURLToPath(SKILL_DIR);
  const target = join(user ? homedir() : cwd, '.claude', 'skills', 'design-direction');
  if (existsSync(target) && !force) throw Object.assign(new Error(`${target} already exists. Use --force to overwrite the skill files in it.`), { code: 'EXISTS' });
  const files = readdirSync(source, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())
    .map((e) => join(e.parentPath ?? e.path, e.name).slice(source.length));
  for (const file of files) {
    mkdirSync(join(target, file, '..'), { recursive: true });
    copyFileSync(join(source, file), join(target, file));
  }
  return { target, files: files.map((f) => f.replaceAll('\\', '/')) };
}

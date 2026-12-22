// The Markdown file is the only source: the skill reads it as text, the CLI parses it.
import { readFileSync } from 'node:fs';

export const SKILL_DIR = new URL('../skills/design-direction/', import.meta.url);
const FIELDS = ['Suits', 'Does not suit', 'Fonts', 'Palette', 'Colour logic', 'Layout', 'Detail', 'Mistakes'];
const ROLES = ['bg', 'surface', 'text', 'muted', 'accent', 'on-accent', 'link'];

/** Returns [{ id, name, idea, fields: {Suits: …}, palette: {bg: '#…'}, fonts: { latin: [], cyrillic: [] }, markdown }]. */
export function parseDirections(markdown) {
  return markdown.replace(/\r\n/g, '\n').split(/^## /m).slice(1).map((section) => {
    const [head, ...rest] = section.trimEnd().split('\n');
    const [, id, name] = /^([a-z][a-z-]*): (.+)$/.exec(head) ?? [];
    if (!id) throw new Error(`Bad heading in directions.md: ${head}`);
    const body = rest.join('\n');
    const fields = Object.fromEntries([...body.matchAll(/^- \*\*(.+?):\*\* (.+)$/gm)].map((m) => [m[1], m[2]]));
    for (const field of FIELDS) if (!fields[field]) throw new Error(`${id}: no "${field}"`);
    const palette = Object.fromEntries(ROLES.map((role) => [role, new RegExp(`(?:^|, )${role} \`(#[0-9A-F]{6})\``).exec(fields.Palette)?.[1]]));
    for (const role of ROLES) if (!palette[role]) throw new Error(`${id}: no palette role "${role}"`);
    const [latin, cyrillic] = fields.Fonts.split('Cyrillic:').map((part) => [...part.matchAll(/`([^`]+)`/g)].map((m) => m[1]));
    const fonts = { latin: [...new Set(latin)], cyrillic: [...new Set(cyrillic.length ? cyrillic : latin)] };
    return { id, name, idea: body.split('\n- ')[0].trim(), fields, palette, fonts, markdown: `## ${section.trimEnd()}` };
  });
}

let cache;
export const directions = () => (cache ??= parseDirections(readFileSync(new URL('references/directions.md', SKILL_DIR), 'utf8')));

const channel = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
/** WCAG 2 contrast ratio of two #RRGGBB colours. */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The pairs that directions.md promises to be readable. */
export const TEXT_PAIRS = [['text', 'bg'], ['text', 'surface'], ['muted', 'bg'], ['muted', 'surface'], ['link', 'bg'], ['link', 'surface'], ['on-accent', 'accent']];

export function toCss({ palette }) {
  return `:root {\n${ROLES.map((role) => `  --${role}: ${palette[role].toLowerCase()};`).join('\n')}\n}`;
}

import { directions } from './directions.js';
import { KEYWORDS } from './keywords.js';

const WEIGHT = { subject: 3, mood: 2, against: -4 };
const NEGATION = new Set(['not', 'no', 'non', 'without', 'never', "isn't", 'avoid', 'не', 'без', 'ни', 'нет']);
// "not too playful", "не слишком громкий": words that may stand between the negation and its word
const FILLER = new Set(['too', 'very', 'so', 'a', 'an', 'the', 'any', 'слишком', 'очень', 'такой', 'такая', 'такое']);

const plain = (text) => text.normalize('NFC').toLowerCase().replaceAll('ё', 'е');

/** Words of a brief: [{ word, negated }]. Hyphenated words also count as their parts, and
 *  two neighbours as one hyphenated word ("real estate" -> "real-estate"). */
export function readBrief(brief) {
  const tokens = plain(brief).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*|[.,;:!?]/gu) ?? [];
  const words = [];
  let negated = false;
  let previous = null;
  for (const token of tokens) {
    if (/^[.,;:!?]$/.test(token)) { negated = false; previous = null; continue; }
    if (NEGATION.has(token.replace('’', "'"))) { negated = true; continue; }
    for (const word of new Set([token, ...token.split('-')])) words.push({ word, negated });
    if (previous) words.push({ word: `${previous}-${token}`, negated });
    previous = token;
    if (!FILLER.has(token)) negated = false;
  }
  return words;
}

const matches = (word, pattern) => (pattern.endsWith('*') ? word.startsWith(pattern.slice(0, -1)) : word === pattern);

/**
 * Ranks all directions for a brief. Returns [{ id, name, idea, score, reasons: [{ word, kind, points }], fonts, palette }],
 * best first; directions with the same score keep the order of directions.md.
 */
export function suggest(brief) {
  const words = readBrief(brief);
  return directions().map((direction) => {
    const reasons = [];
    for (const [kind, list] of Object.entries(KEYWORDS[direction.id])) {
      for (const pattern of plain(list).split(/\s+/).filter(Boolean)) {
        const hit = words.find((w) => matches(w.word, pattern));
        if (!hit || reasons.some((r) => r.word === hit.word)) continue;
        // "not playful" speaks against playful directions, but does not speak for the opposite ones.
        if (hit.negated && kind === 'against') continue;
        reasons.push({ word: hit.word, kind: hit.negated ? `not ${kind}` : kind, points: hit.negated ? WEIGHT.against : WEIGHT[kind] });
      }
    }
    const { id, name, idea, fonts, palette } = direction;
    return { id, name, idea, score: reasons.reduce((sum, r) => sum + r.points, 0), reasons, fonts, palette };
  }).sort((a, b) => b.score - a.score);
}

export const isCyrillic = (text) => /\p{Script=Cyrillic}/u.test(text);

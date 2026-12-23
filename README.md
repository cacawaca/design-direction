# design-direction

![design-direction: Makes an AI pick a visual direction before it codes](docs/cover.svg)

**Ask an AI for a page and you get the same page everyone gets. This skill makes it choose a specific visual direction first, and only then write code.**

[Русская версия](README.ru.md)

It is a Claude Code skill with a short process and a library of twenty directions, plus a small command that searches the library:

```console
$ npx github:cacawaca/design-direction suggest "Dashboard for solar energy sensors, watched at night"
night-instrument  9
  A measuring device in a dark room: one live curve, warm markers, narrow labels.
  Why:   energy +3, sensors +3, dashboard +3
  Fonts: Sofia Sans Condensed, Martian Mono
  Color: bg #06211F  text #E0F0EB  accent #FFB347

Next: design-direction show night-instrument
```

## Install in Claude Code

```
/plugin marketplace add cacawaca/design-direction
/plugin install design-direction@design-direction
```

Or copy only the skill, for one project or with `--user` for all of them:

```bash
npx github:cacawaca/design-direction install
```

Then ask for a page as usual, or type `/design-direction`. Before the code you should see a note of a few lines: the direction and the reason for it, fonts, colours, layout, and what is left out on purpose. Node.js 20 or newer is needed for the command; the skill itself is plain text.

## What the skill does

1. Names the subject: what people handle on this page, who they are, what the subject's world looks like.
2. Rules out the first idea (violet gradients, cream with a serif, near-black with one acid accent, cards in threes).
3. Picks one bold decision and writes down why.
4. Takes a starting point from the library and changes it to fit.
5. Decides type, colour, layout and motion, and says what is left out.
6. Checks the result, for example: cover the logo, can you still tell what the page is about?

It steps aside when the project already has a design system or you described the look yourself.

## The library

`timetable`, `ledger`, `field-guide`, `workshop-manual`, `one-word-poster`, `darkroom`, `teletext`, `two-ink-menu`, `wooden-blocks`, `quiet-clinic`, `one-ink-index`, `two-drum-zine`, `night-instrument`, `showroom`, `map-room`, `pitch`, `popular-science`, `service-desk`, `marked-manuscript`, `control-desk`

They differ in structure, not only in colour. Each one says when it suits and when it does not, and gives fonts, a palette, a layout, one detail and the usual mistakes. [Read them all here](skills/design-direction/references/directions.md).

- Fonts are free and on Google Fonts. Families without Cyrillic have a named replacement.
- Text, muted text, links and button labels reach at least 4.5:1 on their backgrounds. A test checks every pair.

## Commands

| Command | Effect |
| :- | :- |
| `suggest "<brief>"` | rank directions for a brief in English or Russian, `--top <n>` to see more |
| `list` | all directions with a one-line idea |
| `show <id>` | one direction in full, with the palette as CSS variables |
| `install` | copy the skill to `./.claude/skills`; `--user` for `~/.claude/skills`, `--force` to overwrite |

`--json` works with the first three. Exit codes: 0 ok, 1 nothing in the brief matched, 2 bad usage.

## Limits

- `suggest` counts words: +3 for a subject, +2 for a mood, -4 for a word that speaks against a direction. It prints what it counted and understands nothing else. "SaaS landing page" matches nothing, because it does not say what the product is about.
- The directions are opinions. Disagree with them and edit the file: the command reads the same Markdown.
- A skill is advice to a model, not a guarantee. How well it is followed was not measured.
- If everybody uses a direction unchanged, it becomes the next template. Step 4 is there for a reason.

Related: [impeccable](https://github.com/pbakaus/impeccable) is a much larger design toolkit with commands for polishing and reviewing a finished interface, and a detector. Use it for the whole design workflow. This one covers only the decision before the first line of code.

<!-- family -->
## More tools

Small, no dependencies, one job each.

| | |
| :- | :- |
| **Saving tokens** | [bigreads](https://github.com/cacawaca/bigreads) · [cachebreak](https://github.com/cacawaca/cachebreak) · [codeskim](https://github.com/cacawaca/codeskim) · [ctxbill](https://github.com/cacawaca/ctxbill) · [jsonslim](https://github.com/cacawaca/jsonslim) · [schemabrief](https://github.com/cacawaca/schemabrief) · [abbench](https://github.com/cacawaca/abbench) |
| **Design** | [a11ypeek](https://github.com/cacawaca/a11ypeek) · [contrastfix](https://github.com/cacawaca/contrastfix) · [darkgap](https://github.com/cacawaca/darkgap) · [huekit](https://github.com/cacawaca/huekit) · [offgrid](https://github.com/cacawaca/offgrid) · [sloplook](https://github.com/cacawaca/sloplook) · [spriteproof](https://github.com/cacawaca/spriteproof) |
| **Safety** | [hiddenink](https://github.com/cacawaca/hiddenink) · [redactpipe](https://github.com/cacawaca/redactpipe) · [skillguard](https://github.com/cacawaca/skillguard) · [staylane](https://github.com/cacawaca/staylane) |
| **Code and agents** | [shiftbook](https://github.com/cacawaca/shiftbook) · [agentsync](https://github.com/cacawaca/agentsync) · [diffdesk](https://github.com/cacawaca/diffdesk) · [envgap](https://github.com/cacawaca/envgap) · [ghostimport](https://github.com/cacawaca/ghostimport) · [handoff](https://github.com/cacawaca/handoff) · [lazyscan](https://github.com/cacawaca/lazyscan) · [realapi](https://github.com/cacawaca/realapi) · [truexit](https://github.com/cacawaca/truexit) · [winwise](https://github.com/cacawaca/winwise) |
| **Building AI apps** | [anytoken](https://github.com/cacawaca/anytoken) · [fakellm](https://github.com/cacawaca/fakellm) · [jsonmend](https://github.com/cacawaca/jsonmend) · [mcpcheck](https://github.com/cacawaca/mcpcheck) · [mdchunk](https://github.com/cacawaca/mdchunk) · [minieval](https://github.com/cacawaca/minieval) · [sturdyfetch](https://github.com/cacawaca/sturdyfetch) |
| **Text and data** | [csvpeek](https://github.com/cacawaca/csvpeek) · [deslop](https://github.com/cacawaca/deslop) · [i18ngap](https://github.com/cacawaca/i18ngap) · [keepaccents](https://github.com/cacawaca/keepaccents) · [readmeproof](https://github.com/cacawaca/readmeproof) · [texttraps](https://github.com/cacawaca/texttraps) · [srtcheck](https://github.com/cacawaca/srtcheck) |
<!-- /family -->

## License

MIT

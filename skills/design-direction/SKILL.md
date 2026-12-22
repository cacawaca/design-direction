---
name: design-direction
description: Chooses one specific visual direction (type, colour, layout, one bold idea) before any UI code is written, so the result does not look like a template. Use when creating or redesigning a page, landing, site, app screen, dashboard, poster or HTML artifact, or when the user says a design looks generic, boring, "like AI made it". Also for Russian requests such as "сделай сайт", "сделай красивый дизайн", "лендинг", "выглядит как шаблон".
---

# Design direction

A page looks generic when every choice was the first one that came to mind. Decide on a direction in words first, then write
code that follows it. The deciding takes a few minutes and one short note; do not skip it and do not turn it into a report.

## When not to do this

- The project already has a design system, brand guide or a consistent look. Follow it. Use only steps 3 and 7 here.
- The user described the look they want. That is the direction. Fill in what is missing and do not argue with it.
- The change is small: a button, a bug, one more field.

## 1. Name the subject

Answer from the request and the files you have. Ask the user only when the answer would change the direction, and ask one question.

- **What is really on the page?** Not "a SaaS landing" but the thing people handle: invoices, tides, bread, bug reports.
- **Who opens it, where, and in what state?** In a hurry on a phone at a bus stop, or on a large screen for hours.
- **What must they know or do in the first five seconds?**
- **What does the subject's own world look like?** Its paper, instruments, signs, rooms, tools. List five visible things.
  This list is where the design comes from.

No real content yet? Write specific, believable content that is clearly marked as a sample. Never invent customers, quotes,
ratings or numbers. "Lorem ipsum" and "Feature one" make every layout look equally fine, so problems stay hidden.

## 2. Reject the first idea

Say to yourself which page you would make on autopilot, then rule it out. The usual autopilot answers:

- violet-to-blue gradient, dark background, glowing blobs, glass cards;
- cream background, high-contrast serif headline, one word in italics, terracotta accent;
- near-black background with one acid green or orange accent and monospaced labels;
- white page, thin grey borders, rounded cards in threes, a pill badge above the headline;
- newspaper look with hairlines and tiny capitals for everything.

None of these is wrong in itself. They are wrong as a default, because they would fit any other subject just as well.
If your idea survives a change of the product name, it is not a direction yet.

## 3. Pick one bold decision

One thing on the page is unusual and gets all the courage; everything else is quiet and serves it. Good candidates:

- the subject itself at an unexpected size (a price list as the hero, a map as the background, one word across the screen);
- a structure borrowed from the subject's world (a departures board, a repair manual, a menu card);
- a colour that covers the whole page instead of an accent;
- an interaction that explains the subject (dragging the date moves the tide).

Write it as one sentence: "The page is ___, because ___." If the second half is only "it looks modern", choose again.

## 4. Take a starting point, then bend it

`references/directions.md` has twenty directions with fonts, hex palettes, layout and mistakes. Do not read the whole file:

1. List the headings: search for lines that start with `## `.
2. Read the one or two sections that fit the subject. If two fit, take the one that is less obvious for this industry.
3. Change at least the palette or the type so that it comes from this subject. The file is a start, not a set of themes.

| If the page is mostly | Look at |
| :- | :- |
| times, statuses, bookings | timetable, pitch, night-instrument |
| money and arithmetic | ledger, service-desk |
| one physical thing | field-guide, workshop-manual, showroom |
| pictures | darkroom, showroom, two-drum-zine |
| places | map-room, timetable |
| long text | marked-manuscript, popular-science, one-ink-index |
| a list of many things | one-ink-index, ledger |
| a form or a task | service-desk, quiet-clinic, control-desk |
| an event or an announcement | one-word-poster, two-drum-zine, two-ink-menu |
| play | wooden-blocks, teletext, pitch |

With Node.js you can also run `npx github:cacawaca/design-direction suggest "<brief>"`. It only counts words, so treat the
answer as a hint.

If you made something for this user before, choose a direction with a different background, a different kind of typeface and a
different layout idea.

## 5. Decide the parts

**Type.** At most two families.
- The display face carries the character, the text face stays out of the way. If one family can do both, use one.
- Do not reach for Inter, Roboto, Poppins, Space Grotesk, Playfair Display or Fraunces out of habit.
- Set real sizes: text 17 to 20px for reading, and a jump to the display size of at least three times. Five sizes with small
  steps look undecided.
- Check the script. Many popular fonts have no Cyrillic, Greek or Vietnamese, and the browser then mixes in another font.
  The directions file names a pair for Cyrillic.
- Fonts from a CDN may be blocked. Give a fallback with similar width.

**Colour.** Give each colour a job before you choose its value.
- Decide what covers most of the page. White, cream and near-black are three options out of thousands.
- Take hues from the list in step 1, not from a palette site.
- One accent, used in one role. If the accent is on the button, the badge, the icon and the heading, it marks nothing.
- Text pairs need a contrast of 4.5:1, large text 3:1. Compute it, do not guess, above all for grey text and text on the accent.
- A dark version is designed, not inverted: change the background hue and lower the saturation of large areas.

**Layout.** Sketch it in one line per section, in words, before writing HTML.
- The order of sections follows the visitor's questions, not "hero, features, testimonials, pricing, FAQ, call to action".
- Rank the content. If three things matter equally, they still need different treatment when their content differs.
- Use one strong line (a left edge, a baseline, a central axis) that several sections share.
- Boxes are for things one can act on or move. Separate the rest with space.
- Decide what happens at 375px now, not at the end. A clever wide layout needs its own idea for a phone.

**Motion.** At most one moment, tied to the bold decision, plus honest feedback on controls. Respect `prefers-reduced-motion`.

## 6. Say what you leave out

Name three things that this page will not have, although they are usual. For example: no icons, no cards, no section labels.
Leaving things out is what makes the bold decision visible.

## 7. Write the note, then the code

Tell the user in at most eight lines, before the code:

```
Direction: a tide table that fills the screen, because people come for one number.
Type: Sofia Sans Extra Condensed 800 / Sofia Sans 400
Colour: #EEF0EA page, #14231F text, #1D4A44 water; red #B3401F only for closures
Layout: today's times at 120px, week table, "if you get cut off", harbour notice
Left out: cards, icons, a hero slogan
```

Put the colours and sizes into CSS custom properties first and use only those. Do not wait for approval unless the user asked
to choose; if they did, offer two directions that differ in structure, not two colour versions of one.

## 8. Check yourself

Look at the result, in a browser if you can, at 1440px and 375px. Then answer honestly:

1. Cover the logo and the product name. Can you still tell what it is about? If not, the direction did not reach the page.
2. Is the bold decision the first thing you see? Remove whatever competes with it.
3. Could this headline stand on a competitor's page? Rewrite it with a fact.
4. Did habits come back while coding: three equal cards, a label above each heading, a gradient on the button, everything
   rounded and lifted on hover? Take them out or give a reason.
5. Do all text pairs reach 4.5:1? Is the focus ring visible? Does everything work from the keyboard?
6. Do long words, empty lists and 375px break it?
7. What is the weakest section? Redo that one before you say it is finished.

Then report what was built in two or three sentences, with anything that is sample content clearly named.

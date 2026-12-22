# Directions

Twenty starting points that differ in structure, not only in colour. Read one or two sections, not the whole file.
A direction is a place to start: change the palette and fonts as soon as the subject gives you a better reason.

How to read the palette line: `text` and `muted` are safe on `bg` and `surface`, `on-accent` on `accent`, and `link` is the
version of the accent that is safe as text on both backgrounds (all at least 4.5:1). `accent` itself is for fills, not for text.
Fonts are on Google Fonts. "Cyrillic" says what to use when the page is in Russian, Ukrainian, Bulgarian and so on.

## timetable: Station timetable

The page is a departures board: time on the left, what happens on the right, and one yellow band for what matters now.

- **Suits:** booking, delivery, transport, events with a programme, opening hours, status pages, anything people check in a hurry.
- **Does not suit:** products that need a story or a mood; pages with fewer than six facts, where the grid looks empty.
- **Fonts:** display `Sofia Sans Extra Condensed` 800, text `Sofia Sans` 400 and 700. Cyrillic: both have it.
- **Palette:** bg `#FFFFFF`, surface `#EFEFEB`, text `#111111`, muted `#4F4F4F`, accent `#FFD500`, on-accent `#111111`, link `#00469B`.
- **Colour logic:** yellow marks only the current or next item, never a button and a heading at once. Blue is for links only.
- **Layout:** one table across the full width, starting in the first screen. Times 48px and larger in tabular figures. The headline is the next departure, not a slogan.
- **Detail:** the row that is happening now is taller than the others and moves by itself as time passes.
- **Mistakes:** wrapping every row in a card; centring the times; adding a hero above the table; grey text for the times.

## ledger: Accounting ledger

Columns of figures on green-tinted paper. Trust comes from the numbers adding up in front of the reader.

- **Suits:** accounting, invoices, taxes, budgets, pricing pages with real arithmetic, reports, B2B finance.
- **Does not suit:** consumer apps that sell a feeling; any page where the figures would be invented.
- **Fonts:** display `Libre Franklin` 700, text `Libre Franklin` 400, figures `Overpass Mono` 400. Cyrillic: both have it.
- **Palette:** bg `#E6EEDF`, surface `#F6FAF2`, text `#15241B`, muted `#4A5C4F`, accent `#1D5C3A`, on-accent `#FFFFFF`, link `#1D5C3A`. Negative amounts: `#9C2118`.
- **Colour logic:** green is the paper and the ink, red only ever means minus. No third colour.
- **Layout:** a real sum is the hero: three or four lines and a total with a double rule under it. Text sits in the wide "description" column, figures align on the decimal point.
- **Detail:** the total recalculates when the visitor edits a line.
- **Mistakes:** line charts that show nothing; coins and shields as icons; proportional figures; red for buttons.

## field-guide: Naturalist's plate

One specimen, drawn or photographed large, with numbered call-outs and dry, exact captions.

- **Suits:** nature, museums, gardening, food producers, education, a single physical product with parts worth naming.
- **Does not suit:** software without a visible object; brands with ten equal products.
- **Fonts:** display `Alegreya` 500 and its italic for Latin names, text `Alegreya Sans` 400. Cyrillic: both have it.
- **Palette:** bg `#FBFCFA`, surface `#E9EEE9`, text `#1F2B27`, muted `#55625D`, accent `#7A3B70`, on-accent `#FFFFFF`, link `#7A3B70`.
- **Colour logic:** pick the accent from the specimen itself with a colour picker; the thistle purple here is a placeholder. Everything else stays almost white.
- **Layout:** the specimen takes two thirds of the first screen and is cut by no box. Numbers on it match a numbered list in the margin.
- **Detail:** a scale bar with a true length ("5 cm") next to the picture.
- **Mistakes:** decorative leaves in the corners; brown "vintage paper"; call-outs that repeat marketing copy instead of naming a part.

## workshop-manual: Repair manual

Exploded views, step numbers and part codes on cool grey card. It says "we know how this works inside".

- **Suits:** hardware, tools, spare parts, installation guides, developer tools with a clear sequence, industrial B2B.
- **Does not suit:** health, hospitality, anything that should feel gentle.
- **Fonts:** display `Barlow Condensed` 600, text `Barlow` 400. Cyrillic: `Fira Sans Condensed`, `Fira Sans`.
- **Palette:** bg `#D5DBDE`, surface `#FFFFFF`, text `#13181B`, muted `#434E55`, accent `#F06A00`, on-accent `#13181B`, link `#8A3300`.
- **Colour logic:** orange points at the part being discussed in the drawing and nowhere else. The rest is grey, black and white line work.
- **Layout:** drawing on the left stays in view while the steps scroll on the right. Steps are numbered because their order matters.
- **Detail:** hovering a step highlights its part in the drawing, and the other way round.
- **Mistakes:** hazard stripes; stencil fonts; a blueprint-blue background; numbers on things that are not steps.

## one-word-poster: One-word poster

One word or number fills the width of the screen. The rest of the page is small and calm.

- **Suits:** concerts, launches, festivals, agencies, campaigns, countdowns, a brand with a short name.
- **Does not suit:** tools people use every day; long names; anything where the visitor came for details first.
- **Fonts:** display `Anton` 400, text `Work Sans` 400. Cyrillic: `Dela Gothic One`, `Golos Text`.
- **Palette:** bg `#F5B3C6`, surface `#FAD2DD`, text `#1C0A10`, muted `#5A2C3A`, accent `#C8001E`, on-accent `#FFFFFF`, link `#8C0015`.
- **Colour logic:** a flat, slightly wrong pair (pink and signal red) does the work a photo would do. Two colours and black, no tints.
- **Layout:** the word is set in `vw` units and touches both edges; it may be cropped by the fold. Date, place and one link sit in a single line under it.
- **Detail:** the word changes once with real information: the city, the days left, "sold out".
- **Mistakes:** a second big element; a subtitle of three lines; splitting the word into animated letters; a gradient "to add depth".

## darkroom: Darkroom print

The pictures are the only light on the page. Text is small and stays out of the frame.

- **Suits:** photographers, film, galleries, architecture, portfolios with strong images.
- **Does not suit:** anyone without excellent pictures: this direction hides nothing. Not for long reading.
- **Fonts:** one family, `Instrument Sans` 400 and 600, 15 to 18px, no display size at all. Cyrillic: `Onest`.
- **Palette:** bg `#0F0D0C`, surface `#1D1A18`, text `#EDE8E2`, muted `#A79F96`, accent `#C92A17`, on-accent `#FFFFFF`, link `#FF8573`.
- **Colour logic:** the background is a warm black, so that skin tones look right. Red is the safelight: one small mark for "now showing" or "selected".
- **Layout:** one picture per screen at its own proportions, with uneven margins. A contact sheet of small frames is the navigation.
- **Detail:** picking a frame develops it from flat grey to full contrast in about a second.
- **Mistakes:** headlines over photos; equal thumbnails cropped to squares; film grain and sprocket holes; a glow around frames.

## teletext: Teletext page

A 40-column grid of characters, eight pure colours and page numbers. Loud, fast to load, funny on purpose.

- **Suits:** games, hobby projects, hackathons, radio, retro communities, weekend side projects, 404 pages.
- **Does not suit:** anything about money, health or trust; long texts.
- **Fonts:** one family, `VT323` 400, from 24px up. Cyrillic: `Handjet`.
- **Palette:** bg `#000000`, surface `#0000A8`, text `#FFFFFF`, muted `#00FFFF`, accent `#FFFF00`, on-accent `#000000`, link `#00FF00`.
- **Colour logic:** only black, white and the six full RGB mixes exist. No greys, no transparency, no tints.
- **Layout:** everything sits on a character grid (`ch` and one line height). Sections are pages with numbers, reached by typing the number.
- **Detail:** pictures are drawn from 2 by 3 block characters.
- **Mistakes:** green-on-black hacker terminal; CRT scan lines and flicker; mixing in a second smooth font; rounded corners.

## two-ink-menu: Two-ink menu card

A printed card in two inks, centred, with generous leading. Names of dishes and prices do the decorating.

- **Suits:** restaurants, wine, weddings, small hotels, theatres, invitations.
- **Does not suit:** delivery apps, long catalogues, anything with filters.
- **Fonts:** display `Bodoni Moda` 500, text `Old Standard TT` 400, at least 20px. Cyrillic: `Prata`, `Old Standard TT`.
- **Palette:** bg `#D3E0EC`, surface `#EBF2F7`, text `#5E0D20`, muted `#74384A`, accent `#123A5C`, on-accent `#FFFFFF`, link `#123A5C`.
- **Colour logic:** the text itself is oxblood, there is no black. Navy is the second ink, for prices and one ornament. The paper is pale blue, not cream.
- **Layout:** one centred column, 34 characters wide, like a card on a table. Sections are separated by space and one small ornament.
- **Detail:** the card changes with the time of day: lunch until four, then dinner.
- **Mistakes:** dot leaders to the prices; food photos behind text; a script font; hairline type below 20px, where Bodoni breaks up.

## wooden-blocks: Wooden blocks

Flat shapes with real weight: they stack, roll and fall. Big targets for small hands.

- **Suits:** children, toys, kindergartens, family events, learning games.
- **Does not suit:** selling to parents who compare prices (add a plain page for them); teenagers.
- **Fonts:** display `Fredoka` 600, text `Nunito` 600. Cyrillic: `Balsamiq Sans`, `Nunito`.
- **Palette:** bg `#FFDF4A`, surface `#FFFFFF`, text `#17265A`, muted `#3A4677`, accent `#D2281F`, on-accent `#FFFFFF`, link `#1A45B0`.
- **Colour logic:** paint colours at full strength, one per shape. Navy replaces black everywhere.
- **Layout:** the navigation is a pile of three or four shapes at the bottom of the first screen. No columns, one thing per row.
- **Detail:** shapes can be dragged and thrown, and they keep working as links from the keyboard.
- **Mistakes:** pastel gradients; a mascot with sparkles; a different font for every word; motion that ignores reduced-motion settings.

## quiet-clinic: Quiet clinic

One question at a time in very readable type. The page behaves like a calm nurse, not like a brochure.

- **Suits:** clinics, therapy, insurance, elderly users, sensitive forms, aftercare instructions.
- **Does not suit:** fitness, beauty, anything that sells excitement.
- **Fonts:** one family, `Atkinson Hyperlegible Next` 400 and 700, text from 20px. Cyrillic: `Golos Text`.
- **Palette:** bg `#EDF5F7`, surface `#FFFFFF`, text `#102F3A`, muted `#41606B`, accent `#0A6478`, on-accent `#FFFFFF`, link `#0A6478`.
- **Colour logic:** one teal for everything that can be pressed. Red appears only next to a phone number for emergencies.
- **Layout:** a single narrow column on the left, the phone number always in the same place. The first screen asks "What do you need?" and lists four plain answers.
- **Detail:** every step says how long it takes and what happens next.
- **Mistakes:** stock photos of smiling doctors; hearts and crosses as icons; light grey text; hiding the phone number in the footer.

## one-ink-index: One-ink index

A list is the whole site. One ink, one type size, no pictures until you ask for one.

- **Suits:** archives, libraries, studios with many projects, link collections, personal sites, documentation indexes.
- **Does not suit:** a single product; visitors who do not know what they are looking for.
- **Fonts:** one family, `Familjen Grotesk` 400 and 700, one size (20px) for everything. Cyrillic: `Commissioner`.
- **Palette:** bg `#FFFFFF`, surface `#EEF2FB`, text `#0A2FA0`, muted `#4560B0`, accent `#0A2FA0`, on-accent `#FFFFFF`, link `#0A2FA0`.
- **Colour logic:** blue is the ink, so it is the text colour, not a decoration. Selected rows are inverted.
- **Layout:** full-width rows with year, name, kind and place. Sorting by any column is the main interaction. The heading is the first row.
- **Detail:** pointing at a row opens its picture inside the list and pushes the other rows apart.
- **Mistakes:** adding a hero "to introduce" the list; a second type size; zebra stripes; pagination.

## two-drum-zine: Two-drum zine

Risograph printing: two spot colours that overlap and miss each other by a millimetre.

- **Suits:** communities, music, independent shops, student projects, newsletters, protest and local culture.
- **Does not suit:** corporate clients, precise product photos, data.
- **Fonts:** display `Bricolage Grotesque` 800, text `Bricolage Grotesque` 400. Cyrillic: `Rubik` 800, `Rubik` 400.
- **Palette:** bg `#F1F2EE`, surface `#D9E8DF`, text `#00493A`, muted `#2F6656`, accent `#FF74AC`, on-accent `#00302A`, link `#00614C`.
- **Colour logic:** two drums, green and fluorescent pink. The third colour is only where they overlap (`mix-blend-mode: multiply`). Pink is never text.
- **Layout:** pages like folded sheets: each section has its own arrangement, some text runs sideways, pictures are halftoned in one of the inks.
- **Detail:** the pink layer is shifted by 2 to 3px and settles when the section comes into view.
- **Mistakes:** grain over everything; five colours; tidy equal columns; torn-paper edges.

## night-instrument: Night instrument

A measuring device in a dark room: one live curve, warm markers, narrow labels.

- **Suits:** monitoring, science, weather, energy, audio analysis, dashboards watched for hours.
- **Does not suit:** marketing pages with no data; daytime use on phones outdoors.
- **Fonts:** display and labels `Sofia Sans Condensed` 500, figures `Martian Mono` 400. Cyrillic: both have it.
- **Palette:** bg `#06211F`, surface `#0E3431`, text `#E0F0EB`, muted `#93B8AF`, accent `#FFB347`, on-accent `#231400`, link `#7ADDC4`.
- **Colour logic:** the dark is green, not blue-black, so that amber reads as light. Amber means "look here now" and disappears when all is well.
- **Layout:** one full-width plot with real axes is the page. Other values are lines of text under it, not tiles.
- **Detail:** the reading under the cursor is printed on the axis itself, not in a floating tooltip.
- **Mistakes:** glowing lines; gauges and dials; six equal metric tiles; neon green; random demo data that looks like nothing.

## showroom: Quiet showroom

A large grey room with one object in it. Space is the luxury, and nothing asks for attention.

- **Suits:** fashion, furniture, jewellery, perfume, expensive single items, architecture studios.
- **Does not suit:** discounts, large catalogues, anything urgent.
- **Fonts:** one family, `Tenor Sans` 400, sizes 16 and 40 only. Cyrillic: it has it.
- **Palette:** bg `#C7CBC5`, surface `#DCDFDA`, text `#1A1D1B`, muted `#464C48`, accent `#1A1D1B`, on-accent `#FFFFFF`, link `#1A1D1B`.
- **Colour logic:** the walls are a middle grey with a little green, close to an unlit gallery. The object brings the only colour.
- **Layout:** the object sits off centre at its true relative size, on the floor line. Price and material are in one line at the bottom. At most one object per screen.
- **Detail:** the shadow of the object follows the time of day at the visitor's place.
- **Mistakes:** gold; thin letter-spaced capitals everywhere; black background; a serif "for elegance"; hiding the price.

## map-room: The map is the page

The map fills the window, and everything else is pinned to a place on it.

- **Suits:** travel, property, local services, hiking, delivery zones, city projects, festivals on a site.
- **Does not suit:** businesses where the place does not matter; fewer than three places.
- **Fonts:** one family, `Overpass` 400 and 800, which comes from road signs. Cyrillic: it has it.
- **Palette:** bg `#D3E3C8`, surface `#FFFFFF`, text `#1B2B25`, muted `#475A51`, accent `#B93A0B`, on-accent `#FFFFFF`, link `#18568C`.
- **Colour logic:** colours mean what they mean on a map: green land, blue water, orange-red route. Never use blue for a button.
- **Layout:** draw a simplified map yourself (SVG) with only the features that matter. Text sits in labels on the map and in one side sheet, which is also the version for small screens.
- **Detail:** scrolling moves along the route, and distances count up in real kilometres.
- **Mistakes:** a grey embedded map with one pin; drop-shaped markers in brand colours; a map used as a faint background picture.

## pitch: Pitch and scoreboard

The field markings are the grid, and the score is the headline.

- **Suits:** sport clubs, gyms, tournaments, e-sports, rankings, bets between friends.
- **Does not suit:** wellness, yoga, anything about rest; business software.
- **Fonts:** display `Saira Extra Condensed` 800, text `Saira` 400. Cyrillic: `Oswald`, `PT Sans`.
- **Palette:** bg `#0A5A39`, surface `#07452B`, text `#FFFFFF`, muted `#CBE5D8`, accent `#FFE500`, on-accent `#0A2418`, link `#FFE500`.
- **Colour logic:** the page has the colour of the surface being played on: grass here, clay `#A8432B` or ice for other sports. White is for lines and text, yellow for the ball.
- **Layout:** seen from above: halves, centre circle and box hold the next match, the table and the squad. Figures are as tall as a third of the screen.
- **Detail:** the ball marks the visitor's place on the page and moves along the lines.
- **Mistakes:** diagonal stripes and sparks; a dark photo of an athlete with a slogan; italics for "speed"; carbon texture.

## popular-science: Sixties science magazine

Flat two-colour drawings, a curious question on the cover, short explanations with a bit of wit.

- **Suits:** podcasts, explainers, courses, science blogs, newsletters, school projects.
- **Does not suit:** serious product documentation; brands that need photographs.
- **Fonts:** display `Yeseva One` 400, text `PT Sans` 400 and 700. Cyrillic: both have it.
- **Palette:** bg `#E5A92E`, surface `#F4D68D`, text `#0E272E`, muted `#273B3F`, accent `#0F4650`, on-accent `#FFFFFF`, link `#0D3A52`.
- **Colour logic:** mustard is the whole background, petrol the drawing. White appears only inside drawings.
- **Layout:** a cover first: one drawing and one question. Then articles as spreads, where the drawing takes a different side and size each time.
- **Detail:** every drawing has one moving part that shows the principle: a pendulum, a valve, an orbit.
- **Mistakes:** rockets and atoms as filler; fake paper wear; brown added to the palette; "retro" sunburst rays.

## service-desk: Public service desk

A form that anybody can finish. The design is the wording, the order of questions and the focus state.

- **Suits:** government, applications, internal tools, checkouts, onboarding, universities, anything people must do.
- **Does not suit:** pages that have to make somebody want something.
- **Fonts:** one family, `Public Sans` 400 and 700, text from 19px. Cyrillic: `Golos Text`.
- **Palette:** bg `#FFFFFF`, surface `#F0F2E4`, text `#1A1C12`, muted `#54594A`, accent `#4B5A00`, on-accent `#FFFFFF`, link `#4B5A00`. Focus: `#FFBF00` behind black text.
- **Colour logic:** dark olive marks actions and links. The focus colour is the loudest thing on the page, on purpose.
- **Layout:** one question per screen, left aligned, with a visible label, a hint and one button. The first screen lists what to have ready.
- **Detail:** the review page lets people change one answer and return, without going through the rest.
- **Mistakes:** placeholders instead of labels; two columns of fields; a progress bar that lies; disabled buttons with no reason given.

## marked-manuscript: Marked-up manuscript

A text with an editor's pencil in the margin. The argument and the comment on it are visible together.

- **Suits:** writers, law, journalism, investigations, research, essays, code review and editing tools.
- **Does not suit:** little text; visitors on the go who only need an address.
- **Fonts:** text `Literata` 400, notes `Playpen Sans` 400, headings `Literata` 700 only slightly larger than the text. Cyrillic: both have it.
- **Palette:** bg `#FFFFFF`, surface `#FFF3A3`, text `#1D1D1F`, muted `#59595E`, accent `#BE1230`, on-accent `#FFFFFF`, link `#BE1230`.
- **Colour logic:** red pencil for remarks and links, marker yellow for quoted evidence. Yellow always sits behind words, never as a panel.
- **Layout:** a text column of 62 characters left of centre and a wide right margin for notes, sources and pictures. On phones the notes open in place.
- **Detail:** strike-throughs and insertions show how a claim was corrected, with the date.
- **Mistakes:** handwriting for whole paragraphs; coffee stains; notes that add nothing; justified text without hyphenation.

## control-desk: Control desk

A panel of physical controls in light grey plastic: grouped, labelled, within reach.

- **Suits:** editors, admin tools, audio and video software, configurators, settings, dense web apps.
- **Does not suit:** landing pages, reading, first-time visitors without a task.
- **Fonts:** labels `Archivo Narrow` 600, text `Archivo` 400. Cyrillic: `PT Sans Narrow`, `PT Sans`.
- **Palette:** bg `#C2C8CA`, surface `#E6E9EA`, text `#14181A`, muted `#40494D`, accent `#0B5A37`, on-accent `#FFFFFF`, link `#0C4668`.
- **Colour logic:** grey for the housing, colour only for state: green is on, amber `#F2A900` waits, red `#B3261E` stopped.
- **Layout:** controls are grouped by task order, most used at the bottom right. No page scrolling: panels have fixed places, so that hands learn them.
- **Detail:** every control shows its keyboard key, printed on it.
- **Mistakes:** skeuomorphic screws and knobs; the same button style for "save" and "delete"; icons without labels; hiding frequent actions behind three dots.

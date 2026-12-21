---
name: Eyasu Mekonen & Associates Law Office
description: A full-service Addis Ababa law office, set like a ruled codex with red rubric and navy ink.
colors:
  paper: "#ffffff"
  ink: "#0b1238"
  ink-2: "#2b3256"
  ink-3: "#555b78"
  rubric: "#cd0100"
  rubric-on-navy: "#ff4a3d"
  link: "#011a76"
  rule: "#d5d8e3"
  rule-strong: "#0b1238"
  footer-text: "#c3c7dc"
typography:
  display:
    fontFamily: "Noto Serif Display Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.1rem + 4.4vw, 5.25rem)"
    fontWeight: 430
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Noto Serif Display Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(2rem, 1.25rem + 2.3vw, 3.375rem)"
    fontWeight: 450
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  index-title:
    fontFamily: "Noto Serif Display Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.55vw, 1.75rem)"
    fontWeight: 450
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  date-numeral:
    fontFamily: "Noto Serif Display Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1vw, 2.375rem)"
    fontWeight: 450
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "\"lnum\" 1, \"tnum\" 1"
  title:
    fontFamily: "Noto Serif Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  statement:
    fontFamily: "Noto Serif Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.1rem + 0.9vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Noto Serif Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(1.125rem, 1.02rem + 0.35vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Noto Serif Variable, Noto Serif Ethiopic Variable, Georgia, serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.2vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.62
  ui:
    fontFamily: "Hanken Grotesk Variable, Noto Sans Ethiopic Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.01em"
  label:
    fontFamily: "Hanken Grotesk Variable, Noto Sans Ethiopic Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  meta:
    fontFamily: "Hanken Grotesk Variable, Noto Sans Ethiopic Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"lnum\" 1, \"tnum\" 1"
  instrument:
    fontFamily: "Hanken Grotesk Variable, Noto Sans Ethiopic Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.02em"
    fontFeature: "\"lnum\" 1, \"tnum\" 1"
rounded:
  none: "0px"
spacing:
  s-1: "0.25rem"
  s-2: "0.5rem"
  s-3: "0.75rem"
  s-4: "1rem"
  s-5: "1.5rem"
  s-6: "2rem"
  s-7: "3rem"
  s-8: "4.5rem"
  s-9: "clamp(4.5rem, 3rem + 5vw, 8rem)"
  gutter: "clamp(1rem, 0.5rem + 1.6vw, 2rem)"
  pad: "clamp(1.25rem, 0.5rem + 3.5vw, 3.5rem)"
  max: "84rem"
components:
  button-primary:
    backgroundColor: "{colors.link}"
    textColor: "{colors.paper}"
    typography: "{typography.ui}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-small:
    backgroundColor: "{colors.link}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 1rem"
    height: "2.5rem"
  text-link:
    textColor: "{colors.link}"
    typography: "{typography.ui}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    padding: "0.5rem 0"
  nav-link-hover:
    textColor: "{colors.link}"
  margin-label:
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
  index-row:
    textColor: "{colors.ink}"
    typography: "{typography.index-title}"
    padding: "1.5rem 0"
  chronology-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "2rem 0"
  site-footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.footer-text}"
    typography: "{typography.ui}"
---

# Design System: Eyasu Mekonen & Associates Law Office

## Overview

**Creative North Star: "The Rubricated Text"**

The site is set like a ruled two-column Ethiopian codex, written to an international standard. A wide text column carries the argument; a narrow ruled margin carries glosses, facts and reference codes. Red ink is rubric: the scribe's red, used only for the one word in a heading that carries the matter. Everything else is navy ink on white paper, divided by hairline ruling, with logo blue kept for what can be clicked.

Density is editorial and restrained: generous vertical rhythm between sections, tight internal leading, and no containers. Structure comes from ruling lines, the 12-column grid and chronology (newest first, dates set as headings), never from boxes or fills. The only ornament is the band, a frieze cut from the shield's own roofed bay, which closes the first viewport.

The world refuses the legal-category defaults it was built against: the skyline-photo hero, a card grid of practice-area icons, and animated stat strips.

**Key Characteristics:**
- White paper, navy ink, red rubric, blue for links and buttons; no other hues.
- A 12-column codex grid: text column across 8, ruled margin across 3 (columns 10 to 12).
- Hairline ruling is the structural device: under headline lines, between rows, at the margin's left edge.
- High-contrast display serif for headings, a book serif for reading, a quiet grotesk for the margin and UI.
- Flat, square, shadowless. Motion is drawn lines, not moving boxes.

## Colors

A three-ink manuscript palette on white: navy for the text, red for rubric, blue for anything you can click.

### Primary
- **Logo Blue** (link): every clickable thing and nothing else. Inline links, text links, button fills, focus outlines, and the hover colour of row titles. Never on static text or decoration.

### Secondary
- **Rubric Red** (rubric): one word per heading, set as a rubric span (weight 500 in the hero display). Also the hover and focus marker: the drawn hairline under nav links and practice rows, the signature gloss rule, an instrument code turning red while its row is hovered, and the footer link underline on hover. Text selection and caret also use it. Red is not used for static instruments, labels, borders or fills. The logo's own red (shield half and the "& Associates · Law Office" line of the lockup) is brand identity, not rubric.

### Neutral
- **Paper** (paper): the page ground everywhere except the footer.
- **Codex Navy** (ink): all headings and primary text, the header nav, the band frieze, the strong rule at the head of an index or chronology, the button hover fill, and the footer ground.
- **Second Ink** (ink-2): ledes, body paragraphs under a headline, summaries, excerpts, margin prose.
- **Margin Ink** (ink-3): labels, metadata, years, instrument codes at rest.
- **Pale Ruling** (rule): every hairline. Row dividers, margin rule, header base line, logo strip border, the ruling behind the hero statement.
- **Strong Ruling** (rule-strong): the first rule of a ruled list, marking where an index or chronology begins.
- **Footer Ink** (footer-text): text and links on the navy footer; white for its headings and hover.

### Named Rules
**The Rubric Rule.** Red marks one word per heading, and otherwise only appears in response to hover or focus. If a static screen shows red anywhere other than a heading's rubric word or the logo, it is wrong.

**The Clickable Blue Rule.** Logo blue means "this goes somewhere". Static text is never blue; links never rely on red.

**The Three Inks Rule.** No fourth hue, no gradients as colour, no tinted panels. Depth and hierarchy come from navy's three text weights and the ruling.

## Typography

**Display Font:** Noto Serif Display (with Noto Serif Ethiopic, Georgia)
**Body Font:** Noto Serif (with Noto Serif Ethiopic, Georgia)
**Label/UI Font:** Hanken Grotesk (with Noto Sans Ethiopic, system-ui)

**Character:** A sharp, high-contrast display serif sets the voice of the page in headings only; the calmer text cut of the same family carries reading, ledes and the lead testimonial; a quiet grotesk handles the margin apparatus, numbers and controls. Ethiopic fallbacks load only when Amharic glyphs appear.

### Hierarchy
- **Hero Motto** (400, clamp 2.5rem to 4.5rem, 1.08, -0.022em): the firm's motto, set centred in white in two lines over the immersive hero (variant B), with "Proven" rubricated in the lifted red.
- **Display** (430, clamp 2.5rem to 5.25rem, 1.08): the hero statement only, held to about 15.5ch so it breaks into ruled lines. Rubric word at 500.
- **Headline** (450, clamp 2rem to 3.375rem, 1.08): section headings and the closing call, balanced, one rubric word each.
- **Index Title** (display face, 450, clamp 1.375rem to 1.75rem, 1.2): practice-area names in the codex index.
- **Date Numeral** (display face, clamp 1.75rem to 2.375rem, 1, lining tabular): the day-and-month heading of a chronology row; the year sits below in meta.
- **Title** (text face, 500, clamp 1.25rem to 1.5rem, 1.3): h3s, Insight titles in the chronology. Margin gloss titles step down to 1.0625rem, the lead gloss to 1.3125rem.
- **Statement** (text face, 400, clamp 1.375rem to 1.875rem, 1.4): the lead testimonial, max 34ch with hanging open quote. The firm lede uses the same face at clamp 1.375rem to 1.75rem, 1.3.
- **Lede** (text face, 400, clamp 1.125rem to 1.3125rem, 1.55): standfirsts, max 44 to 46ch, in second ink.
- **Body** (text face, 400, clamp 1.0625rem to 1.1875rem, 1.62): reading text; excerpts at 1rem, max 60ch.
- **UI** (grotesk, 500 to 600, 0.9375rem): nav, buttons, text links, margin prose.
- **Label** (grotesk, 600, 0.8125rem, 0.08em, uppercase): names a margin list or a datum (Latest analysis, Founded, Office, footer column heads).
- **Meta / Instrument** (grotesk, 0.8125rem, lining tabular numerals): bylines, dates, reading time; instrument codes (proclamation and directive numbers) at 600 with 0.02em tracking.

### Named Rules
**The Display-for-Headings Rule.** Noto Serif Display sets headings, index titles and date numerals only. Ledes, testimonials and anything longer than a heading use Noto Serif.

**The Margin Voice Rule.** Everything in the ruled margin that is apparatus (labels, metadata, codes) is set in the grotesk at 0.8125rem; prose in the margin uses the UI size in second ink.

**The Label Is Not a Kicker Rule.** Uppercase labels name the list or datum they sit on. They never sit above a section headline as an eyebrow.

## Layout

One grid governs everything: a 12-column codex, max width 84rem, side padding clamp 1.25rem to 3.5rem, gutter clamp 1rem to 2rem. The text column spans columns 1 to 8; the margin spans 10 to 12 with a hairline down its left edge and a gutter of padding, leaving column 9 empty as the gutter between text and gloss. A `--col` token measures one column so drawn rules can span exactly a column plus gutters.

Section rhythm is asymmetric: clamp 4.5rem to 8rem above each section, nothing below, and 3rem between a section heading and its content. Section heads align to the baseline end, so margin prose sits level with the last line of the headline. Internal spacing uses one scale (0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4.5rem).

Ruled lists (the practice index, the chronology) run full width inside the padding: title across 4 columns, summary across 4, margin entries in 10 to 12; chronology puts the date in 1 to 2, the entry in 3 to 8.

Responsive behaviour: at 70rem the header phone number hides and the footer regroups; at 62rem the margin drops below the text, swapping its left rule for a top rule, and the signature gloss rule is withdrawn; at 56rem the nav collapses to a two-bar toggle opening a ruled list set in the display face at 1.5rem; the client logo strip runs 8, then 4 (70rem), then 3 (40rem) across.

## Elevation & Depth

Completely flat. No shadows, no layered surfaces, no gradient fills. The one exception is the photographic hero, where navy scrims (gradients at the top, centre and bottom) sit over the image only so the type reads; they are never decoration. Depth is conveyed by ink weight (navy, second ink, margin ink) and by ruling: a strong navy rule where a list begins, pale hairlines between entries. The only surface change is the footer, which inverts to a navy ground. The sticky header separates itself with a single pale hairline, not a shadow.

### Named Rules
**The Ruling-Not-Boxes Rule.** Grouping is done with hairlines and the grid. If a component needs a border on all four sides or a background to read as a group, restructure it as a ruled row.

## Shapes

Square throughout: zero radius on buttons, images and rows (the focus outline carries a 1px softening only). Arrows are 1.5px stroked SVG with square caps; the lockup's separator is a 3px square dot. The recurring silhouette is the shield: its roofed bay (a gabled notch) is repeated as the band frieze, a 14px tall strip between two navy hairlines, mirrored either side of a 20 by 25px colour shield. Photographs are hard-edged crops (portrait 4:5, team 3:2) with a ruled caption beneath.

## Components

### Buttons
Quiet, solid and square, used only for Book a Consultation.
- **Shape:** square corners (0px), 1px border matching the fill.
- **Primary:** logo blue fill, white grotesk at 0.9375rem / 600, 3rem tall, 1.5rem side padding, with a 14px trailing arrow.
- **Hover / Focus:** fill and border shift to navy over 0.25s; the arrow nudges 3px right. Focus is a 2px blue outline offset 3px.
- **Small:** 2.5rem tall, 1rem padding, 0.8125rem text; used in the header.
- **Light** (on navy or photo): white fill, navy text; hover empties to a white outline. The single solid action in the hero.
- **Outline** (on navy or photo): transparent with a 1px white border at 55%, white text; hover fills white. The secondary hero action, and the header button while it floats over the hero.

### Text Links
- **Style:** grotesk 0.9375rem / 600 in logo blue, the words underlined at 1px with a 0.3em offset in a faded blue, plus a 12px arrow.
- **Hover:** underline goes full blue, arrow nudges 3px right.
- Inline body links are blue with a 1px underline at 0.22em offset.

### Navigation
- **Header:** sticky white bar, min 5rem tall, pale hairline beneath. Lockup left across 4 columns; nav right in navy grotesk 0.9375rem / 500, then a ruled divider, the phone number in second ink, and the small button.
- **Hover:** text turns blue and a 1px red hairline draws in from the left beneath it (0.4s). **Active page:** the red hairline is held, text stays navy.
- **Overlay header** (pages with an immersive hero): the nav list centres in the viewport, the phone number is dropped, and while the page sits at the top (a class the script adds, so it stays solid white without JavaScript) the bar is transparent with the reversed lockup, white nav, an outline button and a faint white hairline. Past 8px of scroll, or with the menu open, it returns to the standard white header.
- **Practice Areas menu** (desktop only): hovering or focusing "Practice Areas" opens a white panel from under the header's hairline. It is revealed top-down by a clip (0.55s), and its nine entries fade down into place one after another, 35ms apart. On the left is "Nine practice areas under *one* roof." in the display face, with an "All practice areas" text link. On the right the practices sit in three columns (two under 70rem) as ruled entries: name in the text face, summary in micro grotesk. On hover a red hairline draws across the entry's top rule, and the current practice keeps it. A 180ms grace period lets the pointer travel into the panel; Escape closes it and returns focus. Over an overlay hero, the open menu turns the bar solid white.
- **Mobile:** two-bar toggle that crosses to an X; the nav opens as a vertical ruled list in the display face at 1.5rem, with a full-width button below.

### Immersive Hero (variant B, chosen)
Full viewport (min 36rem), navy ground. Behind it is a CC0 photograph looking straight up between two towers, converted to monochrome and toned to the site navy. It is drawn taller than the hero, anchored at the top, so the lit crown of the lower tower sits beneath the actions rather than behind them. The content is centred: the Hero Motto, then a lede at most 34ch in #cfd3e6, then a Light button and an Outline button (stacked full width under 56rem). A 1px, 3rem hairline at the bottom centre, with a travelling white tick, is the scroll cue into the Latest analysis strip. The entrance is the motto's settle and a slow 1.04 to 1 scale on the photo. The only rubric is the lifted red on "Proven".

### Margin Gloss (signature component, codex hero only)
The right-margin list of the latest analysis, under a "Latest analysis" label. Each entry is ruled on top: a title in the text face (lead entry larger), then an instrument code and byline with date in meta. On hover or focus, a red hairline draws leftward from the entry across exactly one column plus two gutters, ending where the text column's ruling ends, and the instrument code turns red. The title link draws a 1px blue underline in from the left. Withdrawn below 62rem.

### Home page order (calm structure)
Hero, client marquee, practice areas, the firm, insights, one testimonial, then the close. Practice areas come before the firm because they answer the investor's next question ("do they handle my matter?"). They are set as the Practice Rail on white. One idea per section and mostly a single column. The close has no margin column: its facts live in the footer. The team photo and the "standards" pair live on the About page, not the home page.

### Client Marquee
A white band directly under the hero, with a hairline beneath:
- **Left:** an uppercase "Clients include" label, ruled off on its right.
- **Centre:** the eight client marks on one slow line, drifting left at about 28px per second (52s per loop). Two copies of the list make a seamless loop; the second copy is hidden from assistive tech. The ends fade out with a mask.
- **Right:** a square Pause / Play button, needed so keyboard and touch users can stop the motion. Hover also pauses it.

The marks are greyscale with 1.2 contrast, multiply blending and 85% opacity, each at its own optical height (about 1.35 to 3.6rem); colour returns on hover. With reduced motion, the line stops and wraps as a centred static row, and the second copy and the button are dropped. The band carries a 5rem scroll margin so the hero's scroll cue lands clear of the sticky header.

### Practice Rail (plates)
A white section in which each practice gets its own leaf, like the chapters of a book, on a horizontal rail.

**Head:**
- The heading sits in columns 1–7.
- On the right are "All practice areas" and a pair of joined square 3rem step buttons (← →). The buttons appear only once JS runs. They fill blue on hover and fade when at either end.

**Rail:**
- It starts on the grid's left edge and bleeds off the right edge of the window.
- It scrolls natively sideways with scroll-snap, a hidden scrollbar and keyboard focus.
- Under it, a 1px bar with a navy thumb shows the position.

**Leaf (plate):**
- 17.5 to 23.5rem wide (82vw on mobile) and at least 30rem tall.
- Flat #f3f4f8 tint with 0.75rem white gaps between leaves; no borders.
- Contents:
  - the practice name in the display face (1.5 to 1.875rem), with two lines reserved so the plates align;
  - the one-line summary in second ink;
  - at the foot, a "Typical matters" label over a ruled list in grotesk, then "Explore →" in blue.
- The whole plate is the link. On hover or focus it inverts to navy over 0.5s: the name, matters and Explore turn white, the summary #cfd3e6, the label #9ea4c4. A 3px red rule draws across its top.

**Why:** the user asked for clear separation between the practices, on white, after a grid, a ruled list, navy tabs and a single sentence were each rejected.

### Partner Portrait (home page)
The home page's firm section (`FirmPartner.astro`): a full-bleed navy band with the Principal Attorney in the firm's own office.
- **Photo:** right half, bleeding off the top, right and bottom edges. The room is toned to navy and the sitter keeps natural colour. The left edge runs out into the navy ground, with no frame. Never cut the figure out onto a blank page.
- **Copy (cols 1-6):** heading at the normal h2 size in white, with "More than 80%" in rubric-on-navy; one paragraph carrying the founder's career, attorneys and practice areas; the About link; then name and title. The record is said in sentences, never as stat blocks.
- **Motion:** the photo settles from 107% to 100% as it scrolls in. Off under reduced motion.
- **Under 56rem:** photo on top fading down into navy, then name, heading, paragraph, link.
- **Height:** at most 44rem, clearly shorter than the hero. The only navy band between hero and footer.
- **Who may front the firm:** only Eyasu Mekonen, the sole partner.

### The Decade
The firm's history, told as a ten-year ruler. Used on the About page only (`Decade.astro`); the home page uses the Partner Portrait.
- **Ruler (cols 1–9):** a 1px navy line with a tick and year for 2016 to 2026. Milestone years are set in bold navy; the rest in third ink. Today (2026) is a 2px red tick.
- **Milestones:** each hangs from its year by a hairline, above or below the line. The text face is at 0.97rem, at most 30ch. Content comes from the live About page: 2016 founded; 2022 Banking & Finance and IP, plus IBA membership; 2025 Real Estate.
- **Today (cols 10–12):** sits level with the line. Above it, "2026 · Today" and the newest practice desk. Below it, the record (10+ attorneys, 9 practice areas, 80%+ cases won) as a ruled list: display numerals at 2.25 to 3.25rem, units in the text face at 0.5em.
- **Motion:** the line draws left to right over 2.2s, then ticks and milestones arrive in year order, and Today arrives last. This runs once, on scroll into view, and only when JS is on and reduced motion is off. Otherwise everything is visible from the start.
- **Under 62rem:** becomes a vertical chronology on a navy rail, then Today. On desktop, the list is kept for screen readers and the ruler is aria-hidden.

### Insight Cover
`InsightCover.astro`, used on /insights, under each article and (wide) on the home page.
- **Plate:** #f3f4f8, at least 24rem tall. The title in the display face leads, then up to four lines of summary. At the foot, above a hairline, are the law it reads, the author, the date and the reading time. On hover or focus it turns navy with a 3px red top rule, as on the Practice Rail.
- **Home page:** the newest Insight as a wide cover (cols 1-8) and the next two as ruled entries (cols 9-12). It stays pale at rest: the Partner Portrait is the home page's only navy band.
- **/insights:** the newest Insight is one navy plate, full grid width, with the title on the left and the summary on the right.
- No large law numbers (the user rejected them on 20 Dec 2026) and no stock photographs.

### Band### Band
The section divider: two 14px friezes of the shield's roofed bay between navy hairlines, the right one mirrored, centred on a small colour shield. Used only to close the first viewport. The user had it removed from above the closing call (21 Dec 2026).

### Ruled Ruling (hero statement)
The hero display sits on one pale hairline per line of text, set just under the baseline. On load the ruling draws in left to right once (1.6s) and the text settles 0.06em onto it.

### Testimonial
One testimonial only, the Cradle ICT excerpt verbatim:
- It runs across the full grid under a pale hairline, set in the text face at 1.375 to 2rem with hanging curly quotes, at most 40ch.
- The attribution is in grotesk 600, with "Client" in meta below it.
- The section heading is visually hidden.

### Facts
- **Firm facts:** a 2×2 definition grid under a hairline, inside the firm copy column.
- **Close:** one pale rectangle (#f3f4f8, the plate ground) across the grid, with no border or shadow. The headline at h2 size and one line about the complimentary first consultation are on the left; the Book a Consultation button and "or call" the main number are on the right, aligned to the bottom. It stacks under 52rem and runs edge to edge on phones. The address, second number and hours are only in the footer. The user rejected a Meet / Call / Write row and a typeset sentence as cluttered (21 Dec 2026).
- Both use an uppercase label, then the value at 1rem in navy. Phone numbers are blue tabular links without underline until hover.

### Footer
Inverted to a navy ground with footer ink text in the grotesk at 0.9375rem. Reverse white lockup, column heads as white labels, links underline in red on hover, white focus outline and white selection. A faint white hairline separates the legal line.

### Practice Area Page
One template for all nine practices (`PracticeArea.astro`, filled from each area's Markdown file). Approved by the user on 20 Dec 2026, after Technology & Data Protection was built first.
- **Hero:** full bleed, 34 to 54rem tall, on a navy-toned photograph that shows the sector (fibre-optic strands, a boardroom, construction steel, laboratory glass, coins, wind turbines, a group on a hill, an airport hall, a column). The practice name is set at display size in white, bottom left across 8 columns, with one rubric word in the lifted red. The tagline and a Light button sit in columns 9 to 12. A ruled foot strip holds "All practice areas" and the next practice. Each photo carries its own `photoFocus` so the subject survives the phone crop.
- **Photo treatment:** greyscale, normalised, then gradient-mapped through deep navy, codex navy and a pale blue-grey; nothing brighter than the pale stop. Photos are reframed so the subject sits above the headline.
- **Overview:** the first paragraph in the statement size, the rest at lede size in second ink.
- **How we can help:** sticky heading and a service index in cols 1 to 4; the services as ruled entries in cols 6 to 12. The index marks the service being read with a red hairline that slides in.
- **Proof section (only where the firm has real proof):** a register of the laws the practice works under, newest first, year as heading, with the firm's own Insight in the margin. Where the founder did the work himself, a navy bracket draws from those rows to his portrait (Technology: laws he drafted; Energy: the stages of one project he worked on).
- **Written as the law changes:** the practice's other Insights as ruled entries.
- **Then:** questions (a ruled accordion, plus/minus in blue), three related practices as the home page's plates, and the shared close.

## Do's and Don'ts

### Do:
- **Do** put exactly one rubric word in red in each headline, and nowhere else at rest.
- **Do** colour every link and button in logo blue, and nothing that is not clickable.
- **Do** group content with hairline ruling on the 12-column codex grid: text in columns 1 to 8, glosses in 10 to 12.
- **Do** set dated material newest first with the date as the heading, and set instrument codes and dates with lining tabular numerals.
- **Do** size drawn hover rules from the grid (`--col` and `--gutter`) so they land on the ruling, not at arbitrary lengths.
- **Do** use the band (the shield's roofed-bay frieze) as the only ornament, sparingly at major breaks.
- **Do** set client marks greyscale with multiply blending and per-mark optical heights.

### Don't:
- **Don't** use red for static instruments, labels, borders or fills; red at rest is rubric only.
- **Don't** build cards, tiles or icon grids; practice areas are a ruled index.
- **Don't** add shadows, rounded corners, gradient fills or tinted background panels.
- **Don't** set ledes, testimonials or body copy in Noto Serif Display.
- **Don't** place an uppercase label above a headline as an eyebrow or kicker.
- **Don't** use skyline or stock photography, or animated stat counters. The one exception is the navy-toned sector photos heading the practice pages, until the firm supplies its own.

### Link Preview
`public/link-preview.jpg` (1200 x 630) is the picture shown when any page's link is pasted. It is the home hero recomposed for a small size: the reversed lockup, the motto at 86px and the towers photo, with no menu, buttons or address. It is drawn from `src/pages/_link-preview.astro`; redraw it whenever the hero photo or motto changes. The tags are in `Base.astro`, and each page uses its own title and description.

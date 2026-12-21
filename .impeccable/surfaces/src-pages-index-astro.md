---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home page

Scope: the eyasulaw.com home page prototype (the only page in this phase). Mode: Persuade.
Audience: foreign investors and international companies doing due diligence on Addis Ababa counsel. Action: Book a Consultation. Proof: dated, authored Insights on new Ethiopian law; named clients and testimonials; nine Practice Areas. Constraints: white ground, logo colors only, no stock imagery, unverified claims flagged for firm approval, terms per GLOSSARY.md.

## Direction contract

THESIS: The page is set like a ruled two-column Ethiopian codex, written to an international standard. Red is used only as rubric, for the words that carry the matter. It refuses the category default: skyline-photo hero, a card grid of nine icons, and a strip of animated stats.

OWN-WORLD: White page, navy ink (#0B1238) for all text, logo red (#CD0100) only as rubric (one word per heading, section numerals, the active marker), logo blue (#011A76) only on things you can click. Hairline ruling in pale navy. A band ornament built from the shield's geometry divides the major sections. A sharp, high-contrast serif carries the text; a quiet grotesk carries the margin. No cards, shadows, gradients or rounded corners. Ink discipline: no tints.

STORY: The visitor understands this is a full-service Addis firm, believes it is current on Ethiopia's newest law because the dated, authored analysis is right there, and books a Consultation.

FIRST VIEWPORT: A header with the horizontal shield lockup, nav and a Book a Consultation button. Below it, a ruled text block across 8 of 12 columns: a large navy serif statement whose key phrase is rubricated red, a short standfirst, then the Book a Consultation button and a phone line. In a right margin across 3 columns, headed "Latest analysis", three dated proclamation entries (number, title, author), each linked to an Insight. A band ornament closes the viewport. Signature interaction: hovering a margin entry rubricates its proclamation number and draws its ruling line across to the body. Motion: on load, the ruling lines draw in left to right once, then the text settles on them.

FORM: The Rubricated Text, Ethiopian manuscript rubrication, position 6 of 7 on the ordered list; seed key 24abd1b9. Raises: one law held in the hero (event display); navy/red ink discipline with blue only on clickable things (risograph); chronology as structure, newest first with dates as headings (sticker accretion); running margin of reference codes (film edge codes); one vertical ruling governing the copy (dive profile).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Hero iteration (user request: image-led, premium)

The user found the text-only codex hero not premium enough and asked for two image-led versions. Both are built on the same page body (src/components/Home.astro, `hero` prop):
- /hero-a ("portrait"): an editorial split. Ruled headline on white on the left; Eyasu Mekonen's portrait runs off the right edge with a white caption plate and a red top rule.
- /hero-b ("signing"): the gallery signing photo, full width, toned navy, under a left-weighted navy gradient. White ruled headline; the rubric is lifted to #FF4A3D on navy; white button.
Refinement round 3 (supersedes round 2, which used an Addis night skyline): the user called the skyline and the right-aligned structure "usual and generic" and supplied a reference (images/strucutre-feel inspiration .png). The reference is a dark, monochrome photo looking straight up between towers, a centred serif headline, a centred lede, two buttons, a transparent header with centred nav and an outlined header button, and a small scroll cue.
- Built to match: the CC0 photo looking up at towers, toned navy; the motto verbatim in two centred lines with "Proven" rubricated; a Light button and an Outline button.
- The overlay header has centred nav, no phone and an outline button. It is transparent only via a JS-added .is-top class.
- The scroll cue is a hairline. No credit line is needed. The reference's carousel dots were left out on purpose: one image, no carousel.
In both, "Latest analysis" moves to a ruled strip under the hero. The original codex hero is kept at /. The user picks one.

## Unresolved

- Outcome claims (80%+ cases won, highly ranked, 10+ attorneys) pending firm approval.
- Original vector logo not supplied; the SVG is a redraw.

## Lower page, round 4: "very noisy" → calm structure
The user found the lower sections very noisy and asked for an auto-scrolling client strip directly after the hero.

New order: hero → client marquee (pausable, still for reduced motion) → firm (copy, a 2×2 facts grid and the portrait) → practice areas (a ruled 3×3 of name plus one line) → insights (the newest 3 in a row) → one testimonial (Cradle ICT) → close.

Removed from the home page:
- the Latest analysis strip, merged into Insights;
- the chronology excerpts and margin meta;
- the matters lists for each practice area;
- the "Counsel held to an international standard" section, with the team photo and the two standards;
- the two secondary testimonials;
- the margin blurbs beside section heads.

Nothing was deleted from the content collections. The team photo and the extra testimonials belong on About. Page height at 1440 went from 7056 to 5066px.

Round 5: the user asked for a very clean practice-areas section, with no slop. Practice areas moved above the firm section, and the 3×3 grid became a ruled index: a sticky head (heading, intro, link) beside a single list of nine rows, each with name, summary and arrow. This removes the visual repeat with the 3-column Insights row.

Round 6: the user said "implement it". The chosen design (towers hero, then the calm lower page) is now the home page at `/` (index.astro uses hero="skyline"). /hero-a and /hero-b stay only as comparison routes.

Round 7: the user said that after the calm, premium hero the plain white list of services broke the feel, and asked for "a very different way". It is replaced by the navy Practice Room: a muted index of the nine practices on the left and a large reading panel on the right (name, summary, typical matters, Explore link), selected by hover, click or arrow keys, and an accordion on mobile. The page now alternates navy hero / white clients / navy practice / white firm.

Round 8: the user rejected the navy room ("it should be white") and asked for a different structure, backed by research and hard thinking.
- **Research:** Beker Guiramand (Awwwards) uses a numbered editorial list, close to the version already rejected. Mannheimer Swartling, Hengeler and Bredin Prat keep no practice menu on the home page at all, only a statement plus a link. The industry guides (Paperstreet, Growlaw) recommend grids, accordions and lists, which are exactly the three already rejected.
- **Decision:** the Practice Sentence. All nine practices as one large display-face passage with each name a link; hover or focus dims the rest and glosses the chosen practice on a ruled line below. It sits on white, with no grid, list or panel.
- **Alternative held in reserve:** group the practices by investor stage (Establish / Operate / Resolve).

Round 9: the user found the sentence "a little creative but chunked" and wanted clarity between the practices. It is replaced by the Practice Rail: a horizontal, scroll-snapped rail of leaves, one per practice, each with its name, summary, typical matters and an Explore link. The rail bleeds off the right edge and has step buttons and a position bar. It is on white.

Round 10: the user asked for premium design iterations within the Practice Rail structure. Home takes a `rail` prop: ledger (default, on /), folio, plates or facade. Comparison routes are /rail-ledger, /rail-folio, /rail-plates and /rail-facade, and the comparison sheet is at .impeccable/review/rail-variants.png. The user has not chosen yet.
- **Folio:** navy Roman folio numerals and a double head rule, with matters run in and divided by red pilcrows (red kept to the small marks).
- **Plates:** #f3f4f8 tinted plates with 0.75rem gaps; hover or focus inverts the plate to navy.
- **Facade:** each leaf is headed by a 4:3 crop of the towers photo (scale 2.6 from a different origin per leaf), which zooms slowly on hover.

Round 11: the user chose Plates ("keep it rail-plates, remove the other"). Plates is now the only rail treatment, on the home page. The ledger, folio and facade code and the /rail-* routes were deleted. Researched refinements (Practices/Sectors split, 01–09 numbering, investor line, an "Investing in Ethiopia" plate) were offered but not taken.

Round 12: the user rejected a four-figure stat ledger ("very generic… find another way to integrate this on the firm about, with very great design"). Built The Decade: a 2016–2026 ruler with milestones from the live About page, ending at "Today" with the record (10+, 9, 80%+). The firm heading became "Ten years of counsel, built for commercial stakes."

Round 13: the user found the firm section still "very generic". The cause was the unchanged skeleton (heading and copy left, portrait right). Replaced whole with `FirmGlass.astro`: the team cut out of law-team.jpg, standing in the white page in front of a grid-wide "Ten years", with the record as three lettered lines. The Decade moved to the About page. User approval pending.

Round 14: the user rejected the cut-out team and giant lettering: Eyasu is the only partner, so nobody else can be the face of the business; a photo is a good idea, but not in that way. Replaced with `FirmPartner.astro`: Eyasu's captioned portrait, the office toned navy, the record in one heading and one paragraph. User approval pending.

Round 15: the user liked the navy Partner Portrait and asked to see the same design in white without changing it. Preview built at /firm-white (`FirmPartnerWhite.astro`, `firm="white"` on Home). The home page keeps navy; delete the preview once the user has chosen.

Round 16: the user worried that navy might contradict the page. Navy kept, the band cut from 52rem to 44rem so it supports the hero, and the /firm-white preview deleted at the user's request. It stays the only navy band between hero and footer.

Testimonials round (20 Dec 2026): the user wants all the testimonials in the home page's testimonial section, not on a page of their own. Built `Testimonials.astro`, replacing the single Cradle quotation: a visible heading, one large quotation in columns 1-8, and the six client names as a ruled list in columns 10-12 that choose it (held red hairline on the current one). Words darken in reading order and the key passage stays in full ink. Under 62rem the quotations are swiped side by side. No auto-advance. User approval pending, so DESIGN.md still describes the single quotation.

Testimonials, second round: the user rejected choosing a client by clicking ("bad design, we want people to see testimonial without clicking"). Rebuilt so all six are in view: Advantech set large across columns 1-11, then two staggered columns (1-5 and 7-12) of hairline-ruled quotations, each cut to its strongest sentence. Nothing to click, swipe or wait for; one column on phones. The ink remains as the only motion. User approval pending.
Testimonials, third round: the user rejected the staggered unboxed spread ("what atrocity is that, make it in some kind of card"). It is now six cards in a 3 × 2 grid (2 columns under 62rem, 1 under 40rem), with 0.75rem gaps and the #f3f4f8 card tint. Each card has a drawn navy quote mark, the excerpt with its key passage in navy 500, and a hairline over the client name, note and logo. Advantech's card leads, inverted to navy with the mark in lifted red and the text in the display face. The cards rise in turn and their words are written in once. This overrides DESIGN.md's no-cards rule at the user's request. User approval pending.
- To confirm: the quotation credited to Cradle ICT Consultancy speaks, in its full live text, for an independent power project. The firm must say who gave it.
- To confirm: "6 years" (Retina) and "2 years" (Sol-Zer) come from undated quotations.

Round 17: the Insights section became `InsightsFeature.astro`: one wide cover and two ruled entries. Round 18: the large law numbers were removed at the user's request, so titles lead. See src-pages-insights-index-astro.md. User approval pending.

Round 19 (21 Dec 2026): the shared close (`Close.astro`) was redesigned at the user's request. The band above it was removed, and the margin of contact facts became a ruled row of three ways to begin: Meet, Call and Write. User approval pending.

Round 20: the user called the Meet / Call / Write row "typical AI slop". The close is now one typeset sentence whose links are the ways to begin. User approval pending.

Round 21: the user found the sentence cluttered and asked for "some rectangle clean". The close is now one pale panel with the headline, one line, the button and the phone number. User approval pending.

Round 22 (21 Dec 2026): the comparison routes /hero-a and /hero-b, their unused hero code and the band were removed. The towers hero is the only one. The practice section is now #practice-areas.

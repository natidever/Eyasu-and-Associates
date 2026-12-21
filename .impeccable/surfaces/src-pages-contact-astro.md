---
version: 1
slug: "src-pages-contact-astro"
primary_target: "src/pages/contact.astro"
related_targets: ["src/assets/contact/bole-medhanealem-map.svg"]
---

# Contact page

Scope: /contact. Mode: Persuade, with one task. Audience: mostly foreign visitors in another time zone who clicked Book a Consultation. Action: send the matter, or call. Constraints: DESIGN.md is fixed; copy comes from the live contact page; terms per GLOSSARY.md; form delivery is undecided (PRODUCT.md), so while testing the form shows its confirmation without sending (user's request, 21 Dec 2026).

## Direction contract

THESIS: The visitor writes the first line of their file. The form is a ruled sheet that asks for the matter first and the person second. It refuses the category default: "Get in touch", a row of icon cards for phone, email and address, and an embedded Google map.

OWN-WORLD: A flat navy pane bleeding off the left edge, white paper on the right. Fields are ruled lines with no boxes; the matter is written on codex ruling. The map is drawn in the site's own tones, and the only red on it is the firm's building.

STORY: The visitor sees that the consultation is complimentary and answered within one business day, knows whether the office is open now, writes the matter, sees when the office is open in their own time, and finds the building.

FIRST VIEWPORT: Navy pane, columns 1 to 5: "Book a Consultation.", one lede, the two numbers and the email as ruled lines, and the live Addis Ababa time. Columns 7 to 12: the whole form, button included, at 1440 x 900.

FORM: Ruled sheet beside a navy pane; code-led, chosen without a decision round.

FINISH: self-inspected on desktop and mobile; no separate finish reviewer was run.

## Unresolved

- Where the form is delivered. Set PUBLIC_CONTACT_ENDPOINT to any service that accepts a JSON POST.
- User approval pending, so DESIGN.md does not describe this page yet.

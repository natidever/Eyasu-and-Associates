---
version: 1
slug: "src-pages-insights-index-astro"
primary_target: "src/pages/insights/index.astro"
related_targets: ["src/pages/insights/[slug].astro","src/components/InsightCover.astro","src/components/InsightsFeature.astro","src/lib/insights.ts"]
---

# Insights

Scope: /insights, the 13 article pages, and the home page Insights section. Mode: Read. Audience: foreign investors and general counsel checking that the firm follows new Ethiopian law. Constraints: DESIGN.md; Markdown, no database; article text word for word from the live site.

THESIS: The title leads. The Insights read as a quiet library of plates that match the Practice Rail, with the law each one reads stated plainly at the foot.

STRUCTURE: /insights opens on white ("New law, explained."), then the newest Insight as one navy plate, a practice-area filter, and the rest as pale plates that turn navy on hover. The article page sets the text at 40rem, with the facts and a live contents list in the margin.

DECISIONS: Round 1 set the law's number (e.g. 1150/2026) large as cover art. The user said "I don't like the big numbers", so round 2 removed it everywhere. Without JS the filter is hidden and every Insight but the lead is listed below it.

User approval pending.

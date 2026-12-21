import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    title: z.string(),
    /** The law the Insight analyses, e.g. "Proclamation No. 1321/2024". */
    instrument: z.string().optional(),
    date: z.coerce.date(),
    author: z.string(),
    practiceArea: z.string(),
    readingMinutes: z.number(),
    /** One or two sentences, shown on the Insights page and at the head of the article. */
    summary: z.string().optional(),
  }),
});

const practiceAreas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/practice-areas" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    matters: z.array(z.string()),

    /* Detail page. An area gets a page once `services` is filled in; the Markdown body is the overview. */
    /** The word of the title set in red. */
    rubric: z.string().optional(),
    tagline: z.string().optional(),
    /** File name in src/assets/practice. */
    photo: z.string().optional(),
    /** object-position of the photo, so its subject survives narrow crops. */
    photoFocus: z.string().optional(),
    services: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
    /** The register of governing laws. `rubric` is the red word of its heading. */
    law: z
      .object({
        heading: z.string(),
        rubric: z.string(),
        lede: z.string(),
        /** Newest first. `insight` is the id of the firm's own analysis of that law. */
        instruments: z.array(
          z.object({
            year: z.number(),
            title: z.string(),
            number: z.string(),
            insight: z.string().optional(),
            drafted: z.boolean().default(false),
          }),
        ),
        draftedNote: z.string().optional(),
      })
      .optional(),
    /** Work the founder has done himself, bracketed to his portrait. */
    record: z
      .object({
        heading: z.string(),
        rubric: z.string(),
        lede: z.string(),
        items: z.array(z.object({ title: z.string(), role: z.string() })),
        note: z.string(),
      })
      .optional(),
    questions: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    related: z.array(z.string()).optional(),
  }),
});

export const collections = { insights, practiceAreas };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        authors: z.array(z.string()),
        venue: z.string(),
        year: z.number(),
        type: z.enum(['journal', 'preprint', 'proceedings', 'thesis']),
        /** Full publication date; falls back to <year>-01-01 when omitted. Breaks same-year ties. */
        date: z.coerce.date().optional(),
        /** Last meaningful revision. Only affects ordering within the featured showcase. */
        updated: z.coerce.date().optional(),
        /** Show an "Updated" badge on the card (featured area only). */
        'show-updated': z.boolean().default(false),
        doi: z.string().optional(),
        /** DOI of a published erratum/corrigendum, e.g. 10.3934/jgm.2021030 */
        erratum: z.string().optional(),
        arxiv: z.string().optional(),
        /** Path under public/, e.g. /pdfs/publications/2019-fairing-elastica.pdf */
        pdf: z.string().optional(),
        /** Cover figure; falls back to a generated typographic cover when absent. */
        image: image().optional(),
        /** Highlight in the "Selected" showcase and on the homepage. */
        featured: z.boolean().default(false),
        volume: z.string().optional(),
        pages: z.string().optional(),
        /** Free-form remark shown after the citation, e.g. "In preparation". */
        note: z.string().optional(),
      })
      .transform((data) => ({
        ...data,
        date: data.date ?? new Date(data.year, 0, 1),
      })),
});

/** Research areas. Each entry gets its own page at /research/<id>/. */
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One-line subtitle shown on the card and as the page lede. */
      summary: z.string(),
      /** Small label on the card, e.g. "Current focus". */
      kicker: z.string().optional(),
      image: image().optional(),
      /** Sort date (newest first). Use it to arrange the mosaic by hand. */
      date: z.coerce.date(),
      /** Last meaningful revision; when set, the area re-sorts by this date. */
      updated: z.coerce.date().optional(),
      /** Show an "Updated" badge on the card. */
      'show-updated': z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

/** Group members. Rendered as a grouped list; schema is card-ready. */
const members = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/members' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** One or more roles; each renders on its own line as "Title, Affiliation". */
      positions: z
        .array(z.object({ title: z.string(), affiliation: z.string().optional() }))
        .default([]),
      /** External personal site; when absent the name renders as plain text. */
      website: z.string().optional(),
      group: z.enum(['staff', 'student', 'collaborator', 'alumni']),
      /** Primary sort within a group (ascending, lower first). */
      order: z.number().default(0),
      /** Optional date (e.g. join date). Tiebreaker when `order` is equal; earlier date first. */
      date: z.coerce.date().optional(),
      /** Card-ready, unused in v1. */
      photo: image().optional(),
      interests: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
});

/** Curated, hand-maintained list of highlighted repositories. */
const repos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/repos' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    url: z.string(),
    language: z.string().optional(),
    tags: z.array(z.string()).default([]),
    authors: z.array(z.string()).default([]),
    date: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

export const collections = { publications, research, members, repos };

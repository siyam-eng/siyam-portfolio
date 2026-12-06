import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ base: './src/content/case-studies', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    year: z.string(),
    track: z.enum(['engineering', 'literature']),
    secondaryTrack: z.enum(['engineering', 'literature']).optional(),
    visibility: z.enum(['Public', 'Private', 'Local Studio']),
    summary: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    releaseUrl: z.string().url().optional(),
    order: z.number(),
    banglaNote: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    track: z.enum(['engineering', 'literature']),
    form: z.enum(['essay', 'close-reading', 'field-note']),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { caseStudies, writing };

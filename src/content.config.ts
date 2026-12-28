import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseSchema = z.object({
  caseSlug: z.string(),
  locale: z.enum(['en', 'pt']),
  order: z.number(),
  title: z.string(),
  context: z.string(),
  summary: z.string(),
  stack: z.array(z.string()),
  highlights: z.array(z.string()),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: caseSchema,
});

export const collections = { cases };

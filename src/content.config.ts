import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    // The rest drives the interactive lab on the home page.
    button: z.string(),
    fault: z.enum(['ssd', 'postgres', 'cloudflare']),
    message: z.string(),
    cause: z.string(),
    fixButton: z.string(),
    fix: z.string(),
    settled: z.enum(['hdd', 'postgres', 'nextcloud']),
  }),
});

export const collections = { cases };

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ base: './src/content', pattern: 'docs/**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    order: z.coerce.number().int().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { docs };

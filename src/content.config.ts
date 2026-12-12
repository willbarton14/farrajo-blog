import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    // One-sentence summary shown under the headline on cards and posts
    subheading: z.string(),
    date: z.coerce.date(),
    // Tags are lowercased so 'Stocks' and 'stocks' are the same topic
    tags: z.array(z.string().transform((t) => t.trim().toLowerCase())).default([]),
    draft: z.boolean().default(false),
    // true = keep this post as the lead story at the top of the home page
    pinned: z.boolean().default(false),
  }),
});

export const collections = { posts };

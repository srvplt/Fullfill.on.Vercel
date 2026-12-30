import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdoc}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    /** Which part of the 4C method the post belongs to. */
    topic: z.enum(['calmness', 'clarity', 'control', 'connection']),
    image: image().optional(),
  }),
});

export const collections = { blog };

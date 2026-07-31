import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.md',
  }),

  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.string(),
      projectType: z.string(),
      year: z.string(),
      cover: image(),
      tools: z.array(z.string()),
    }),
});

export const collections = {
  projects,
};
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topic = z.enum(['music', 'golf', 'spiritual-life', 'neat-things', 'general']);
const kind = z.enum(['journal', 'goal', 'milestone', 'reflection']);

function publicationStatus() {
  return z.enum(['draft', 'published']).default('draft');
}

const journal = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/journal',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    // Keep raw draft text out of the content store. Pages render published entries on demand.
    retainBody: false,
    deferRender: true,
  }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    summary: z.string().min(1),
    topics: z.array(topic).min(1),
    country: z.string().regex(/^[a-z]{2}$/).optional(),
    kind,
    status: publicationStatus(),
    sample: z.boolean().default(false),
  }),
});

const countries = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/countries',
    generateId: ({ data }) => {
      const code = data.code;
      if (typeof code !== 'string' || !/^[a-z]{2}$/.test(code)) {
        throw new Error('Each country file needs a lowercase two-letter code.');
      }
      return code;
    },
    retainBody: false,
    deferRender: true,
  }),
  schema: ({ image }) =>
    z.object({
      code: z.string().regex(/^[a-z]{2}$/),
      name: z.string().min(1),
      summary: z.string().min(1),
      status: publicationStatus(),
      sample: z.boolean().default(false),
      photos: z
        .array(
          z.object({
            file: image(),
            alt: z.string().min(1),
            caption: z.string().min(1),
          }),
        )
        .default([]),
    }),
});

const profile = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/profile',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    name: z.string().min(1).optional(),
    goal: z.string().min(1).optional(),
    placeholder: z.boolean().default(true),
  }),
});

const interests = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/interests',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    summary: z.string().min(1),
    order: z.number().int(),
  }),
});

export const collections = { journal, countries, profile, interests };

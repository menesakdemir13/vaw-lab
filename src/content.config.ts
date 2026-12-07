import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localizedString = z.object({
  en: z.string().min(1),
  tr: z.string().min(1),
  ar: z.string().min(1),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int().positive(),
    slug: z.string().min(1),
    status: z.enum(['live', 'development', 'planned']),
    category: z.enum(['database', 'tool', 'education']),
    startDate: z.union([
      z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/),
      z.date().transform((d) => d.toISOString().slice(0, 7)),
    ]),
    url: z.union([z.literal(''), z.string().url()]).default(''),
    tone: z.enum(['malachite', 'vermilion', 'lapis', 'saffron', 'sand']).optional(),
    title: localizedString,
    summary: localizedString,
  }),
});

const projectTranslations = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/projects/translations',
    generateId: ({ entry }) => entry.replace(/\.md$/i, ''),
  }),
  schema: z.object({}).passthrough(),
});

const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z.object({
    slug: z.string().min(1),
    date: z.union([
      z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      z.date().transform((d) => d.toISOString().slice(0, 10)),
    ]),
    title: localizedString,
    summary: localizedString,
  }),
});

const noteTranslations = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/notes/translations',
    generateId: ({ entry }) => entry.replace(/\.md$/i, ''),
  }),
  schema: z.object({}).passthrough(),
});

export const collections = {
  projects,
  projectTranslations,
  notes,
  noteTranslations,
};

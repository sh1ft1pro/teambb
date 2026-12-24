import { defineCollection, z } from 'astro:content';

const newsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default(['#Новости']),
    hypeScore: z.number().default(50),
    summary: z.string().default(''),
    image: z.string().optional(),
    commentsCount: z.number().default(0),
  }),
});

const guidesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    map: z.string().default('Общее'),
    category: z.string().default('Тактика'),
    tags: z.array(z.string()).default(['#Гайд']),
    hypeScore: z.number().default(50),
    date: z.coerce.date(),
    summary: z.string().default(''),
  }),
});

const downloadsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    fileSize: z.string().default('—'),
    map: z.string().default('Все карты'),
    tags: z.array(z.string()).default(['#Демки']),
    downloadUrl: z.string(),
    date: z.coerce.date(),
    description: z.string().default(''),
  }),
});

export const collections = {
  news: newsCollection,
  guides: guidesCollection,
  downloads: downloadsCollection,
};

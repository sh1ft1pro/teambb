import { defineCollection, z } from 'astro:content';

const news = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default(['#Девлог']),
    hypeScore: z.number().default(50),
    summary: z.string().optional(),
    image: z.string().optional(),
    author: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    map: z.string().default('Общее'),
    category: z.string().default('Разработка'),
    tags: z.array(z.string()).default(['#Гайд']),
    hypeScore: z.number().default(50),
    date: z.coerce.date(),
    summary: z.string().optional(),
    author: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

const downloads = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    fileSize: z.string().default('—'),
    map: z.string().default('Team BB'),
    tags: z.array(z.string()).default(['#Софт']),
    downloadUrl: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    badge: z.string().default('Robotics / Hardware'),
    status: z.string().default('В разработке'),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    downloadZip: z.string().optional(),
    repoUrl: z.string().optional(),
    priority: z.number().default(50),
  }),
});

export const collections = { news, guides, downloads, projects };

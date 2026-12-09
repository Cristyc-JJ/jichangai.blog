import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    directAnswer: z.string(),
    category: z.enum(['ai-airport', 'ai-network', 'airport-guide', 'client-troubleshooting']),
    categoryLabel: z.string(),
    keywords: z.array(z.string()),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    relatedArticles: z.array(z.string()).default([]),
    relatedTools: z.array(z.string()).default([]),
    references: z.array(z.object({ label: z.string(), url: z.string().optional() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { articles };

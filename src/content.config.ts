import { defineCollection, z } from 'astro:content';

const lessons = defineCollection({
  loader: async () => {
    const files = import.meta.glob('./content/lessons/*.md', { eager: true, query: '?raw', import: 'default' });
    const entries = [];
    for (const [file, raw] of Object.entries(files)) {
      const { parse } = await import('yaml');
      const content = String(raw);
      const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
      if (!match) continue;
      const data = parse(match[1]);
    entries.push({ id: file.split('/').at(-1)?.replace(/\.md$/, ''), ...data, content: match[2] });
    }
    return entries;
  },
  schema: z.object({
    title: z.string(), topic: z.number().int().min(1).max(6),
    type: z.enum(['theory', 'practice']), description: z.string(), order: z.number().int(),
    summary: z.array(z.string()).optional(),
    sources: z.array(z.string()).default([]), source: z.string().optional(), sourcePages: z.number().optional(),
    extractedPages: z.number().optional(), conversionStatus: z.string().optional(), content: z.string().optional(),
  }),
});
export const collections = { lessons };

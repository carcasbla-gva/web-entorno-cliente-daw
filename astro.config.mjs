// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

const processor = unified({ rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]] });
export default defineConfig({
  site: 'https://carcasbla-gva.github.io',
  base: '/web-entorno-cliente-daw',
  markdown: { syntaxHighlight: { type: 'shiki', theme: 'github-light', wrap: true }, processor },
  integrations: [mdx({ processor })],
  vite: { plugins: [tailwindcss()] },
});

import { getCollection } from 'astro:content';
import { topics } from '../data/topics';
import { createSearchIndex } from '../utils/search.mjs';

export async function GET() {
  const lessons = await getCollection('lessons');
  const index = createSearchIndex(topics, lessons, import.meta.env.BASE_URL);

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
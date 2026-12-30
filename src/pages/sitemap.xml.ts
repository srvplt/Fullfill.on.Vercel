import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL } from '../site';

// Add new public pages here. Blog posts are added automatically.
const pages = ['/', '/corporate', '/contribute', '/blog', '/try', '/contact', '/privacy', '/terms'];

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const urls = [
    ...pages.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`),
    ...posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => `  <url><loc>${SITE_URL}/blog/${post.id}</loc></url>`),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};

import type { APIContext } from 'astro';
import { NAV } from '../consts';
import { getPosts } from '../lib';

// Sitemap at /sitemap.xml (same address as the old Jekyll sitemap).
export async function GET(context: APIContext) {
  const posts = await getPosts();
  const urls = [
    { path: '/' },
    ...NAV.map((item) => ({ path: item.href })),
    ...posts.map((post) => ({ path: `/${post.id}/`, lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${new URL(u.path, context.site).href}</loc>${'lastmod' in u ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

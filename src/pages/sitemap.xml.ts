import type { APIRoute } from 'astro';
import { siteUrl } from '../data/site';
import { getPublicPaths } from '../lib/content';

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async () => {
  const paths = await getPublicPaths();
  const origin = siteUrl.replace(/\/$/, '');
  const urls = paths
    .map((path) => {
      const loc = origin ? new URL(path, `${origin}/`).href : path;
      return `  <url><loc>${escapeXml(loc)}</loc></url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

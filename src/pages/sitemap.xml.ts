import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sections, toLite } from '../data/sections';

/** 构建期生成 sitemap.xml(零依赖,不引入 @astrojs/sitemap) */
export const GET: APIRoute = async () => {
  const site = (import.meta.env.SITE ?? 'https://grafana.ndjp.net').replace(/\/$/, '');

  const docs = await getCollection('docs', ({ data }) => !data.draft);
  const lite = docs.map(toLite);

  const urls: { loc: string; priority: string; changefreq: string }[] = [
    { loc: `${site}/`, priority: '1.0', changefreq: 'weekly' },
    ...sections.map((s) => ({ loc: `${site}/docs/${s.slug}/`, priority: '0.8', changefreq: 'weekly' })),
    ...lite.map((e) => ({ loc: `${site}${e.url}`, priority: '0.7', changefreq: 'monthly' })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

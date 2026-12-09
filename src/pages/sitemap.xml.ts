import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@/config/site';
import { getAllAirports } from '@/data/airports';
import { AI_TOOLS, AI_CATEGORY_META } from '@/data/ai-tools';
import { CLIENTS } from '@/data/clients';

interface UrlEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = async () => {
  const updated = SITE_CONFIG.dataSnapshot.siteUpdatedAt;
  const entries: UrlEntry[] = [
    // Core hubs
    { path: '/', lastmod: updated, changefreq: 'daily', priority: '1.0' },
    { path: '/recommendations/', lastmod: updated, changefreq: 'weekly', priority: '0.9' },
    { path: '/rankings/', lastmod: updated, changefreq: 'weekly', priority: '0.9' },
    { path: '/plans/', lastmod: updated, changefreq: 'weekly', priority: '0.9' },
    { path: '/compare/', lastmod: updated, changefreq: 'weekly', priority: '0.8' },
    { path: '/brands/', lastmod: updated, changefreq: 'weekly', priority: '0.8' },
    { path: '/reviews/', lastmod: updated, changefreq: 'weekly', priority: '0.8' },
    { path: '/ai/', lastmod: updated, changefreq: 'weekly', priority: '0.9' },
    { path: '/ai/tools/', lastmod: updated, changefreq: 'weekly', priority: '0.8' },
    { path: '/ai/network/', lastmod: updated, changefreq: 'weekly', priority: '0.9' },
    { path: '/ai/compatibility/', lastmod: updated, changefreq: 'weekly', priority: '0.8' },
    { path: '/clients/', lastmod: updated, changefreq: 'weekly', priority: '0.8' },
    { path: '/troubleshooting/', lastmod: updated, changefreq: 'weekly', priority: '0.8' },
    { path: '/articles/', lastmod: updated, changefreq: 'weekly', priority: '0.9' },
    { path: '/faq/', lastmod: updated, changefreq: 'monthly', priority: '0.7' },
    { path: '/search/', lastmod: updated, changefreq: 'monthly', priority: '0.5' },
    // Policy & site pages
    { path: '/about/', lastmod: updated, changefreq: 'monthly', priority: '0.6' },
    { path: '/privacy/', lastmod: updated, changefreq: 'monthly', priority: '0.4' },
    { path: '/terms/', lastmod: updated, changefreq: 'monthly', priority: '0.4' },
    { path: '/disclaimer/', lastmod: updated, changefreq: 'monthly', priority: '0.4' },
    { path: '/corrections/', lastmod: updated, changefreq: 'monthly', priority: '0.4' },
    { path: '/changelog/', lastmod: updated, changefreq: 'weekly', priority: '0.5' },
    { path: '/contact/', lastmod: updated, changefreq: 'monthly', priority: '0.5' },
    { path: '/sitemap/', lastmod: updated, changefreq: 'weekly', priority: '0.5' },
  ];

  // 12 Brands + 12 Reviews
  for (const a of getAllAirports()) {
    entries.push({ path: `/brands/${a.slug}/`, lastmod: a.verifiedAt, changefreq: 'weekly', priority: '0.8' });
    entries.push({ path: `/reviews/${a.slug}/`, lastmod: a.verifiedAt, changefreq: 'weekly', priority: '0.7' });
  }

  // 4 AI Categories + 36 AI Tools
  for (const cat of Object.values(AI_CATEGORY_META)) {
    entries.push({ path: cat.href, lastmod: updated, changefreq: 'weekly', priority: '0.8' });
  }
  for (const tool of AI_TOOLS) {
    entries.push({ path: `/ai/tools/${tool.slug}/`, lastmod: tool.verifiedAt, changefreq: 'monthly', priority: '0.7' });
  }

  // 5 Clients
  for (const c of CLIENTS) {
    entries.push({ path: c.guideHref, lastmod: c.verifiedAt, changefreq: 'monthly', priority: '0.7' });
  }

  // All published Articles
  const posts = (await getCollection('articles', ({ data }) => !data.draft)).sort((a, b) =>
    a.slug.localeCompare(b.slug)
  );
  for (const p of posts) {
    entries.push({
      path: `/articles/${p.slug}/`,
      lastmod: p.data.updatedAt,
      changefreq: 'weekly',
      priority: p.data.featured ? '0.9' : '0.8',
    });
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (e) =>
        `  <url>\n    <loc>${SITE_CONFIG.domain}${e.path}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@/config/site';

export const GET: APIRoute = () => {
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <sitemap>',
    `    <loc>${SITE_CONFIG.domain}/sitemap.xml</loc>`,
    `    <lastmod>${SITE_CONFIG.dataSnapshot.siteUpdatedAt}</lastmod>`,
    '  </sitemap>',
    '</sitemapindex>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

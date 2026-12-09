import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@/config/site';

export async function GET(context: { site: URL }) {
  const posts = await getCollection('articles', ({ data }) => !data.draft);
  return rss({
    title: `${SITE_CONFIG.brandCn} (${SITE_CONFIG.brandEn})`,
    description: SITE_CONFIG.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/articles/${post.slug}/`,
    })),
    customData: `<language>${SITE_CONFIG.language}</language>`,
  });
}

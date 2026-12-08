import type { MetadataRoute } from 'next';
import { getLegalDocs } from '@/lib/legal';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedLegalRoutes = getLegalDocs()
    .filter((doc) => !doc.draft)
    .map((doc) => `/legal/${doc.slug}`);
  const routes = ['/', '/contact', '/legal', ...publishedLegalRoutes];

  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified: new Date(),
  }));
}

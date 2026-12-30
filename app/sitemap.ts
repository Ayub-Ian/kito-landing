import type { MetadataRoute } from 'next';
import { getLegalDocs } from '@/lib/legal';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const legalRoutes = getLegalDocs().map((doc) => `/legal/${doc.slug}`);
  const routes = ['/', '/contact', '/legal', ...legalRoutes];
  const buildDate = new Date();

  return routes.map((route) => ({
    url: new URL(route === '/' ? route : `${route}/`, siteConfig.url).toString(),
    lastModified: buildDate,
  }));
}

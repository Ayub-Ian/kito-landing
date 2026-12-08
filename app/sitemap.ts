import type { MetadataRoute } from 'next';
import { legalPages, siteConfig } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/contact', '/legal/privacy', ...legalPages.map((page) => page.href)];

  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified: new Date(),
  }));
}

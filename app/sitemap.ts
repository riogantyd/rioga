import type { MetadataRoute } from 'next';
import { caseStudies } from '@/data/caseStudies';
import { profile } from '@/data/site';

export const dynamic = 'force-static';

// URLs end with a slash to match trailingSlash in next.config.mjs.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, profile.siteUrl).href;
  return [
    { url: url('/'), changeFrequency: 'monthly', priority: 1 },
    ...caseStudies.map((c) => ({ url: url(`/work/${c.slug}/`), changeFrequency: 'yearly' as const, priority: 0.8 })),
  ];
}

import type { MetadataRoute } from 'next'
import { publishedPosts } from '@/content/journal'
import { learnTerms, termPath } from '@/content/learn'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

/**
 * Pages worth indexing. /projects is left out because it is only a redirect.
 */
const pages: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/work', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/journal', priority: 0.8, changeFrequency: 'weekly' },
  ...publishedPosts.map((p) => ({ path: `/journal/${p.slug}`, priority: 0.8, changeFrequency: 'monthly' as const })),
  { path: '/learn', priority: 0.8, changeFrequency: 'weekly' },
  ...learnTerms.map((t) => ({ path: termPath(t), priority: 0.8, changeFrequency: 'monthly' as const })),
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return pages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))
}

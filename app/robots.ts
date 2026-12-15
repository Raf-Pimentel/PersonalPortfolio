import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/profile'

// Every crawler is welcome, AI crawlers included.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/profile'
import { projects } from '@/content/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-15')
  const pages = ['', '/work', '/research', '/projects', '/about', '/cv', '/llms.txt', '/llms-full.txt', '/resume.json']
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified })),
    ...projects.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, lastModified })),
  ]
}

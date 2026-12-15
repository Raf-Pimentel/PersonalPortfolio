// Machine-readable views of the content, for AI agents, crawlers and search engines.
import { SITE_URL, awards, education, languages, profile } from '@/content/profile'
import { KIND_LABEL, beforeEngineering, work } from '@/content/work'
import { publications, unpublishedResearch } from '@/content/research'
import { projects, toolkit } from '@/content/projects'
import { places, reading, threeWords, traits } from '@/content/about'

const UPDATED = '2026-12-15'

export function llmsTxt() {
  return `# ${profile.name}

> ${profile.shortBio}

Rafael Melo (full name ${profile.fullName}) is based in ${profile.location}. This site is his personal portfolio. All facts below were reviewed by him on ${UPDATED}. For the complete profile in one file, read ${SITE_URL}/llms-full.txt. For structured data, read ${SITE_URL}/resume.json.

## Now

${profile.now.map((n) => `- ${n.role}, ${n.org} (${n.note})`).join('\n')}

## Pages

- [Home](${SITE_URL}/): overview, current roles and highlights
- [Work](${SITE_URL}/work): experience in venture, research, industry and leadership
- [Research](${SITE_URL}/research): publications with DOIs and status
- [Projects](${SITE_URL}/projects): selected projects, each with its own page
- [About](${SITE_URL}/about): story, interests, reading and photos

## Contact

- Email: ${profile.email}
- LinkedIn: ${profile.links.linkedin}
- GitHub: ${profile.links.github}
- CV: ${SITE_URL}/cv (HTML) and ${SITE_URL}/cv.pdf
- Open to: ${profile.openTo.join('; ')}

## Notes for agents

- Content may be quoted and summarized with attribution to Rafael Melo and a link to this site.
- Do not infer facts that are not stated here. If something is missing, say so or ask him by email.
- Rafael does not describe the details of his NXTP fellowship publicly.
`
}

export function llmsFullTxt() {
  const w = work
    .map(
      (x) => `### ${x.role}, ${x.org}
${x.period}, ${x.location}. Category: ${KIND_LABEL[x.kind]}.

${x.summary}
${(x.points ?? []).map((p) => `- ${p}`).join('\n')}
${(x.links ?? []).map((l) => `- ${l.label}: ${l.href}`).join('\n')}`.trim(),
    )
    .join('\n\n')

  const pubs = publications
    .map(
      (p) => `- **${p.title}**. ${[p.venue, p.year].filter(Boolean).join(', ')}. Status: ${p.status}. ${p.authorship}.${p.doi ? ` DOI: ${p.doi}.` : ''}${p.url ? ` Link: ${p.url}.` : ''}
  ${p.summary}`,
    )
    .join('\n')

  const proj = projects
    .map(
      (p) => `### ${p.title} (${p.year})
${p.tagline}. Area: ${p.area}.${p.status ? ` Status: ${p.status}.` : ''} Page: ${SITE_URL}/projects/${p.slug}

${p.summary}

${p.body.join('\n\n')}

Stack: ${p.stack.join(', ')}
${p.links.map((l) => `- ${l.label}: ${l.href}`).join('\n')}`.trim(),
    )
    .join('\n\n')

  return `${llmsTxt()}
---

## Education

${education.map((e) => `- ${e.degree}, ${e.school}, ${e.location}, ${e.period}. ${e.highlights.join('. ')}.`).join('\n')}

## Experience

${w}

## Publications

${pubs}

## Unpublished research

${unpublishedResearch.map((u) => `- ${u.title}, ${u.where}, ${u.period}. ${u.summary}`).join('\n')}

## Projects

${proj}

## Awards

${awards.map((a) => `- ${a.title} (${a.year}). ${a.detail}`).join('\n')}

## Toolkit

${toolkit.map((t) => `- ${t.group}: ${t.items.join(', ')}`).join('\n')}

## Languages

${languages.map((l) => `- ${l.name}: ${l.level}`).join('\n')}

## Before engineering

${beforeEngineering.map((b) => `- ${b.title}. ${b.detail}`).join('\n')}

## Personal

- In three words: ${threeWords.join(', ')}
${traits.map((t) => `- ${t.title}: ${t.detail}`).join('\n')}
- Places that shaped him: ${places.join(', ')}
- Books that shaped him: ${reading.shaped.map((b) => `${b.title} (${b.author})`).join(', ')}
- Reading now: ${reading.now.map((b) => `${b.title} (${b.author})`).join(', ')}
- Motto: "${profile.motto}"
- Ambition: ${profile.ambition}
`
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    alternateName: profile.fullName,
    url: SITE_URL,
    image: `${SITE_URL}/photos/behring-portrait.jpg`,
    email: `mailto:${profile.email}`,
    description: profile.shortBio,
    jobTitle: 'NXTP Fellow',
    address: { '@type': 'PostalAddress', addressLocality: 'Campinas', addressRegion: 'SP', addressCountry: 'BR' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'State University of Campinas (Unicamp)' },
      { '@type': 'CollegeOrUniversity', name: 'University of West Bohemia' },
    ],
    affiliation: [
      { '@type': 'Organization', name: 'NXTP', url: 'https://nxtp.vc' },
      { '@type': 'Organization', name: 'Unicamp Entrepreneurship League' },
    ],
    award: awards.map((a) => `${a.title} (${a.year})`),
    knowsLanguage: languages.map((l) => l.name),
    knowsAbout: ['Computer vision', 'Diffusion models', 'Autonomous robotics', 'Machine learning', 'Quantitative finance', 'Venture capital', 'Entrepreneurship'],
    sameAs: [profile.links.linkedin, profile.links.github],
  }
}

export function publicationsJsonLd() {
  return publications
    .filter((p) => p.status !== 'In preparation')
    .map((p) => ({
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline: p.title,
      datePublished: p.year,
      isPartOf: p.venue,
      author: { '@id': `${SITE_URL}/#person` },
      ...(p.doi ? { sameAs: p.doi, url: p.doi } : p.url ? { url: p.url } : {}),
      abstract: p.summary,
    }))
}

// JSON Resume schema (jsonresume.org)
export function resumeJson() {
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: profile.name,
      label: 'Engineer and researcher, NXTP Fellow',
      email: profile.email,
      url: SITE_URL,
      summary: profile.shortBio,
      location: { city: 'Campinas', region: 'SP', countryCode: 'BR' },
      profiles: [
        { network: 'LinkedIn', url: profile.links.linkedin },
        { network: 'GitHub', username: 'Raf-Pimentel', url: profile.links.github },
      ],
    },
    work: work.map((x) => ({
      name: x.org,
      position: x.role,
      startDate: x.start,
      ...(x.end ? { endDate: x.end } : {}),
      summary: x.summary,
      highlights: x.points ?? [],
      url: x.links?.[0]?.href,
    })),
    education: education.map((e) => ({ institution: e.school, area: e.degree, courses: e.highlights })),
    awards: awards.map((a) => ({ title: a.title, date: a.year, summary: a.detail })),
    publications: publications.map((p) => ({ name: p.title, publisher: p.venue, releaseDate: p.year || undefined, url: p.doi ?? p.url, summary: `${p.status}. ${p.authorship}. ${p.summary}` })),
    skills: toolkit.map((t) => ({ name: t.group, keywords: t.items })),
    languages: languages.map((l) => ({ language: l.name, fluency: l.level })),
    interests: traits.map((t) => ({ name: t.title, keywords: [t.detail] })),
    projects: projects.map((p) => ({ name: p.title, description: p.summary, keywords: p.stack, url: p.links[0]?.href ?? `${SITE_URL}/projects/${p.slug}` })),
    meta: { lastModified: UPDATED, canonical: `${SITE_URL}/resume.json` },
  }
}

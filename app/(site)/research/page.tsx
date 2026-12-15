import type { Metadata } from 'next'
import Link from 'next/link'
import { Fade } from '@/components/Reveal'
import { Container, PageHero, SectionHead } from '@/components/Section'
import { publications, unpublishedResearch } from '@/content/research'
import { publicationsJsonLd } from '@/lib/agents'

export const metadata: Metadata = {
  title: 'Research',
  description: 'Publications and research by Rafael Melo in remote sensing, machine learning for mechanical systems, robotics and medical imaging.',
  alternates: { canonical: '/research' },
}

export default function ResearchPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(publicationsJsonLd()) }} />
      <PageHero
        label="Research"
        title={['Research']}
        intro="From wetlands seen from space to bearings, rovers and brains. Machine learning applied where the physical world is hard to measure."
      />

      <Container className="pb-24">
        <ol className="border-t border-rule">
          {publications.map((p, i) => (
            <Fade key={p.id}>
              <li className="grid grid-cols-12 gap-4 border-b border-rule py-10">
                <div className="col-span-12 md:col-span-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-dim">{String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-3 inline-block rounded-full border border-rule px-3 py-1 font-mono text-[11px] uppercase tracking-widest">
                    {p.status}
                  </p>
                </div>
                <div className="col-span-12 md:col-span-9">
                  <h2 className="max-w-4xl font-serif text-3xl leading-[1.1] md:text-4xl">{p.title}</h2>
                  <p className="mt-4 font-mono text-xs uppercase tracking-widest text-dim">
                    {[p.venue, p.year].filter(Boolean).join(', ')}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-widest text-faint">{p.authorship}</p>
                  <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-paper/80">{p.summary}</p>
                  <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest">
                    {p.doi && <a href={p.doi} target="_blank" rel="noopener noreferrer" className="u-link">DOI ↗</a>}
                    {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="u-link">Link ↗</a>}
                    {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="u-link">Code ↗</a>}
                    {p.project && <Link href={`/projects/${p.project}`} className="u-link">Project</Link>}
                  </p>
                </div>
              </li>
            </Fade>
          ))}
        </ol>
      </Container>

      <Container className="pb-32">
        <SectionHead label="Unpublished" title={['In the lab']} />
        {unpublishedResearch.map((u) => (
          <div key={u.title} className="grid grid-cols-12 gap-4 border-b border-rule py-8">
            <p className="col-span-12 font-mono text-xs uppercase tracking-widest text-dim md:col-span-3">{u.period}</p>
            <div className="col-span-12 md:col-span-9">
              <h3 className="font-serif text-3xl">{u.title}</h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-faint">{u.where}</p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-paper/75">{u.summary}</p>
              <Link href={`/projects/${u.project}`} className="u-link mt-5 inline-block font-mono text-xs uppercase tracking-widest">Project</Link>
            </div>
          </div>
        ))}
      </Container>
    </>
  )
}

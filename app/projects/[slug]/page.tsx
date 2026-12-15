import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PillLink } from '@/components/Magnetic'
import { Fade, Lines } from '@/components/Reveal'
import { Container, Label } from '@/components/Section'
import { getProject, projects } from '@/content/projects'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug)
  if (!p) return {}
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: p.image ? { images: [p.image] } : undefined,
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug)
  if (!p) notFound()
  const i = projects.indexOf(p)
  const next = projects[(i + 1) % projects.length]
  const words = p.title.split(' ')
  const longest = Math.max(...words.map((w) => w.length))
  const mobileSize = longest > 11 ? 'text-[8.5vw]' : longest > 8 ? 'text-[10vw]' : 'text-[14vw]'
  const lines = words.length > 1 && p.title.length > 12 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [p.title]

  return (
    <article>
      <Container className="pb-12 pt-36 md:pt-48">
        <Link href="/projects" className="u-link font-mono text-xs uppercase tracking-widest text-dim hover:text-paper">
          Projects
        </Link>
        <Lines as="h1" auto lines={lines} className={`mt-6 font-display ${mobileSize} font-bold uppercase leading-[0.85] tracking-tightest md:text-[8vw]`} />
        <p className="mt-8 max-w-2xl font-serif text-3xl italic leading-snug text-dim">{p.tagline}</p>
      </Container>

      <Container>
        <Fade>
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-rule bg-card">
            {p.video ? (
              <video src={p.video} poster={p.poster} autoPlay loop muted playsInline className="h-full w-full object-cover grayscale" />
            ) : p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={p.title} className={`h-full w-full grayscale ${p.fit === 'contain' ? 'object-contain p-6' : 'object-cover'}`} />
            ) : null}
          </div>
        </Fade>
      </Container>

      <Container className="grid grid-cols-12 gap-6 py-20 md:py-28">
        <dl className="col-span-12 space-y-6 font-mono text-xs uppercase tracking-widest md:col-span-3">
          <div><dt className="text-dim">Year</dt><dd className="mt-1">{p.year}</dd></div>
          <div><dt className="text-dim">Area</dt><dd className="mt-1">{p.area}</dd></div>
          {p.status && <div><dt className="text-dim">Status</dt><dd className="mt-1">{p.status}</dd></div>}
          <div>
            <dt className="text-dim">Stack</dt>
            <dd className="mt-1 leading-relaxed">{p.stack.join(', ')}</dd>
          </div>
        </dl>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <p className="font-serif text-3xl leading-snug md:text-4xl">{p.summary}</p>
          <div className="mt-10 space-y-5 text-[16px] leading-relaxed text-paper/80">
            {p.body.map((b) => <p key={b}>{b}</p>)}
          </div>
          {p.links.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3">
              {p.links.map((l, k) => (
                <PillLink key={l.href} href={l.href} external solid={k === 0}>{l.label} ↗</PillLink>
              ))}
            </div>
          )}
        </div>
      </Container>

      {p.gallery && (
        <Container className="grid gap-4 pb-20 md:grid-cols-3">
          {p.gallery.map((src) => (
            <div key={src} className="photo relative aspect-[4/3] overflow-hidden border border-rule bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${p.title}, detail`} className="h-full w-full object-cover" />
            </div>
          ))}
        </Container>
      )}

      <Container className="pb-24">
        <Link href={`/projects/${next.slug}`} className="group block border-t border-rule pt-6">
          <Label>Next project</Label>
          <p className="mt-4 break-words font-display text-[8vw] font-bold uppercase leading-none tracking-tightest transition-transform duration-500 group-hover:translate-x-3 md:text-7xl">
            {next.title} →
          </p>
        </Link>
      </Container>
    </article>
  )
}

import type { Metadata } from 'next'
import { SITE_URL, awards, education, languages, profile } from '@/content/profile'
import { work } from '@/content/work'
import { publications } from '@/content/research'
import { projects, toolkit } from '@/content/projects'

// Printable CV generated from the same content as the site.
// public/cv.pdf is produced from this page by scripts/build-cv.mjs.

export const metadata: Metadata = {
  title: 'CV',
  description: `CV of ${profile.name}.`,
  alternates: { canonical: '/cv' },
}

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 mt-5 border-b border-black pb-1 font-display text-[10.5px] font-bold uppercase tracking-[0.18em]">{children}</h2>
  )
}

function Item({ title, sub, right, rightSub, children }: { title: string; sub?: string; right: string; rightSub?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-2.5 break-inside-avoid">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold">{title}</p>
        <p className="shrink-0 text-[9.5px] text-neutral-600">{right}</p>
      </div>
      {(sub || rightSub) && (
        <div className="flex items-baseline justify-between gap-4 text-neutral-700">
          <p className="italic">{sub}</p>
          {rightSub && <p className="shrink-0 text-[9.5px] text-neutral-600">{rightSub}</p>}
        </div>
      )}
      {children}
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1 space-y-0.5">
      {items.map((i) => (
        <li key={i} className="grid grid-cols-[10px_1fr]">
          <span>-</span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CV() {
  const experience = work.filter((w) => w.kind !== 'volunteer')
  const selected = projects.filter((p) => ['talents', 'mri-validation-app', 'fixed-income-ranking'].includes(p.slug))

  return (
    <>
      <style>{`
        html, body { background: #fff !important; color: #000 !important; }
        @page { size: A4; margin: 0; }
      `}</style>
      <article className="mx-auto w-[210mm] bg-white px-[14mm] py-[12mm] font-sans text-[10px] leading-[1.42] text-black">
        <header className="flex items-end justify-between gap-6 border-b-2 border-black pb-3">
          <div>
            <h1 className="font-display text-[30px] font-extrabold uppercase leading-none tracking-tight">{profile.name}</h1>
            <p className="mt-1.5 font-serif text-[14px] italic">{profile.headline}</p>
          </div>
          <div className="shrink-0 text-right text-[9.5px] leading-[1.5]">
            <p>{profile.location}</p>
            <p>{profile.email}</p>
            <p>{host(SITE_URL)}</p>
            <p>{host(profile.links.github)}</p>
            <p>linkedin.com/in/rafael-rodrigues-pimentel-de-melo</p>
          </div>
        </header>

        <H>Education</H>
        {education.slice(0, 1).map((e) => (
          <Item key={e.school} title={e.school} sub={e.degree} right={e.period} rightSub={e.location}>
            <Bullets items={e.highlights} />
          </Item>
        ))}

        <H>Experience</H>
        {experience.map((w) => (
          <Item key={w.id} title={w.org} sub={w.role} right={w.period} rightSub={w.location}>
            <Bullets items={[w.summary, ...(w.points ?? [])]} />
          </Item>
        ))}

        <H>Publications</H>
        {publications.map((p) => (
          <div key={p.id} className="mb-1.5 break-inside-avoid">
            <p>
              <span className="font-semibold">{p.title}.</span> <span className="italic">{p.venue}</span>{p.year && `, ${p.year}`}. {p.status}. {p.authorship}.
              {p.doi && <span className="text-neutral-600"> {p.doi.replace('https://', '')}</span>}
            </p>
          </div>
        ))}

        <H>Selected projects</H>
        {selected.map((p) => (
          <div key={p.slug} className="mb-1.5 break-inside-avoid">
            <p>
              <span className="font-semibold">{p.title}.</span> {p.summary} <span className="text-neutral-600">({p.stack.join(', ')})</span>
            </p>
          </div>
        ))}

        <H>Awards</H>
        {awards.map((a) => (
          <div key={a.title} className="mb-1 flex items-baseline justify-between gap-4 break-inside-avoid">
            <p>
              <span className="font-semibold">{a.title}.</span> {a.detail}
            </p>
            <p className="shrink-0 text-[9.5px] text-neutral-600">{a.year}</p>
          </div>
        ))}

        <H>Skills and languages</H>
        {toolkit.map((t) => (
          <p key={t.group}>
            <span className="font-semibold">{t.group}:</span> {t.items.join(', ')}
          </p>
        ))}
        <p>
          <span className="font-semibold">Languages:</span> {languages.map((l) => `${l.name} (${l.level})`).join(', ')}
        </p>
      </article>
    </>
  )
}

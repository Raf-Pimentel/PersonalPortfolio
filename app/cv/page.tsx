import type { Metadata } from 'next'
import { Fragment, ReactNode } from 'react'
import { Source_Serif_4 } from 'next/font/google'
import { SITE_URL, education, languages, profile } from '@/content/profile'
import { work } from '@/content/work'
import { cvAwards, cvExtra, cvProjects, cvPublications, cvSkills, cvWork } from '@/content/cv'

// One-page printable CV, in black only, built from content/.
// public/cv.pdf is produced from this page by scripts/build-cv.mjs (npm run cv).

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['400', '600', '700'], style: ['normal', 'italic'] })

export const metadata: Metadata = {
  title: 'CV',
  description: `One-page CV of ${profile.name}.`,
  alternates: { canonical: '/cv' },
}

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
const dates = (p: string) => p.replace(/ to /g, ' – ').replace('present', 'Present')

/** Renders **bold** and _italic_ marks. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|_[^_]+_)/).map((part, i) =>
        part.startsWith('**') ? <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
        : part.startsWith('_') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em>
        : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-[9px]">
      <h2 className="border-b border-black pb-[1px] text-[13.5px] font-semibold [font-variant:small-caps] tracking-[0.02em]">{title}</h2>
      <div className="mt-[4px]">{children}</div>
    </section>
  )
}

function Row({ left, right, italic = false }: { left: ReactNode; right?: ReactNode; italic?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${italic ? 'italic' : ''}`}>
      <div className={italic ? '' : 'font-bold'}>{left}</div>
      {right && <div className={`shrink-0 ${italic ? '' : 'font-bold'}`}>{right}</div>}
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="ml-[14px] list-disc pl-[10px] marker:text-[9px]">
      {items.map((b) => (
        <li key={b} className="pl-[2px]"><Rich text={b} /></li>
      ))}
    </ul>
  )
}

export default function CV() {
  const uni = education[0]
  const gpa = uni.highlights[0].match(/GPA [^,]+/)?.[0]

  return (
    <>
      <style>{`
        html, body { background: #fff !important; color: #000 !important; }
        @page { size: A4; margin: 0; }
      `}</style>
      <article className={`${serif.className} mx-auto h-[297mm] w-[210mm] overflow-hidden bg-white px-[15mm] pb-[10mm] pt-[10mm] text-[10.6px] leading-[1.245] text-black`}>
        <header className="flex items-end justify-between gap-6">
          <div>
            <h1 className="whitespace-nowrap text-[24px] font-bold leading-none">{profile.fullName}</h1>
            <p className="mt-[5px]">Mechatronics Engineering, Unicamp | {profile.location}</p>
          </div>
          <div className="shrink-0 text-right text-[10px] leading-[1.3]">
            <p>{profile.email}</p>
            <p>{host(SITE_URL)}</p>
            <p>linkedin.com/in/rafael-rodrigues-pimentel-de-melo</p>
            <p>{host(profile.links.github)}</p>
          </div>
        </header>

        <Section title="Education">
          <Row left={uni.school} right={dates(uni.period)} />
          <Row italic left={uni.degree} right={gpa} />
        </Section>

        <Section title="Honors and Awards">
          <Bullets items={cvAwards} />
        </Section>

        <Section title="Experience">
          {cvWork.map((c) => {
            const w = work.find((x) => x.id === c.id)!
            return (
              <div key={c.id} className="mb-[3px]">
                <Row left={c.org ?? w.org} right={dates(w.period)} />
                <Row italic left={c.role ?? w.role} right={w.location} />
                <Bullets items={c.bullets} />
              </div>
            )
          })}
        </Section>

        <Section title="Publications">
          <Bullets items={cvPublications} />
        </Section>

        <Section title="Projects">
          {cvProjects.map((p) => (
            <div key={p.title}>
              <Row left={p.title} />
              <Bullets items={p.bullets} />
            </div>
          ))}
        </Section>

        <Section title="Technical Skills">
          {cvSkills.map((s) => (
            <p key={s.group} className="ml-[14px]"><strong className="font-semibold">{s.group}:</strong> {s.items}</p>
          ))}
          <p className="ml-[14px]"><strong className="font-semibold">Spoken Languages:</strong> {languages.map((l) => `${l.name} (${l.level})`).join(', ')}</p>
        </Section>

        <Section title="Extra-Curriculars">
          <Bullets items={cvExtra} />
        </Section>
      </article>
    </>
  )
}

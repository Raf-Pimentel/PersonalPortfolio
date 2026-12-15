import type { Metadata } from 'next'
import { Fade } from '@/components/Reveal'
import { Container, Label, PageHero, SectionHead } from '@/components/Section'
import { awards, education } from '@/content/profile'
import { KIND_LABEL, work, type WorkItem } from '@/content/work'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Experience of Rafael Melo in venture, research, quantitative finance, robotics and leadership.',
  alternates: { canonical: '/work' },
}

function Row({ w }: { w: WorkItem }) {
  return (
    <li className="grid grid-cols-12 gap-4 border-b border-rule py-10">
      <div className="col-span-12 md:col-span-3">
        <p className="font-mono text-xs uppercase tracking-widest text-dim">{w.period}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-faint">{w.location}</p>
      </div>
      <div className="col-span-12 md:col-span-7">
        <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight md:text-4xl">{w.org}</h3>
        <p className="mt-3 font-serif text-xl italic text-dim">{w.role}</p>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-paper/85">{w.summary}</p>
        {w.points && (
          <ul className="mt-5 max-w-2xl space-y-2 text-[15px] leading-relaxed text-paper/70">
            {w.points.map((p) => (
              <li key={p} className="grid grid-cols-[1.25rem_1fr]">
                <span className="text-faint">/</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        )}
        {w.links && (
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest">
            {w.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="u-link text-paper">
                {l.label} ↗
              </a>
            ))}
          </p>
        )}
      </div>
      <p className="col-span-12 font-mono text-xs uppercase tracking-widest text-faint md:col-span-2 md:text-right">{KIND_LABEL[w.kind]}</p>
    </li>
  )
}

export default function WorkPage() {
  const main = work.filter((w) => w.kind !== 'volunteer')
  const volunteer = work.filter((w) => w.kind === 'volunteer')
  return (
    <>
      <PageHero
        label="Work"
        title={['Work']}
        intro="Venture, research, quantitative finance and robotics. Different rooms, same habit: build the thing, then build the team around it."
      />

      <Container className="pb-24">
        <ul className="border-t border-rule">
          {main.map((w) => (
            <Fade key={w.id}>
              <Row w={w} />
            </Fade>
          ))}
        </ul>
      </Container>

      <Container className="pb-28">
        <SectionHead label="Education" title={['Education']} />
        <ul>
          {education.map((e) => (
            <Fade key={e.school}>
              <li className="grid grid-cols-12 gap-4 border-b border-rule py-8">
                <p className="col-span-12 font-mono text-xs uppercase tracking-widest text-dim md:col-span-3">{e.period}</p>
                <div className="col-span-12 md:col-span-9">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">{e.school}</h3>
                  <p className="mt-2 font-serif text-xl italic text-dim">{e.degree}</p>
                  <ul className="mt-4 space-y-1 text-[15px] text-paper/75">
                    {e.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </div>
              </li>
            </Fade>
          ))}
        </ul>
      </Container>

      <Container className="pb-28">
        <SectionHead label="Recognition" title={['Awards']} />
        <ul className="grid gap-px bg-rule md:grid-cols-2">
          {awards.map((a) => (
            <li key={a.title} className="bg-ink p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-dim">{a.year}</p>
              <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-tight">{a.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-paper/70">{a.detail}</p>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-32">
        <div className="border-t border-rule pt-5">
          <Label>Also</Label>
        </div>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {volunteer.map((w) => (
            <li key={w.id} className="text-[15px] leading-relaxed text-paper/70">
              <span className="text-paper">{w.org}</span>, {w.role.toLowerCase()}, {w.period.toLowerCase()}. {w.summary}
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}

import type { Metadata } from 'next'
import ProjectList from '@/components/ProjectList'
import { Container, PageHero, SectionHead } from '@/components/Section'
import { projects, toolkit } from '@/content/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected projects by Rafael Melo in AI, robotics, research, finance and software.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero label="Projects" title={['Projects']} intro="Selected things I have built, alone or with great teams." />
      <Container className="pb-28">
        <ProjectList projects={projects} />
      </Container>
      <Container className="pb-32">
        <SectionHead label="Toolkit" title={['Toolkit']} />
        <p className="mb-10 max-w-xl text-[15px] text-dim">Only what I have actually used to ship the projects above.</p>
        <div className="grid gap-px bg-rule md:grid-cols-4">
          {toolkit.map((g) => (
            <div key={g.group} className="bg-ink p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-dim">{g.group}</p>
              <ul className="mt-5 space-y-2 font-serif text-2xl">
                {g.items.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </>
  )
}

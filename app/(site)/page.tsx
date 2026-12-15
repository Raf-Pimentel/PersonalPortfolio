import Link from 'next/link'
import Image from 'next/image'
import AsciiPortrait from '@/components/AsciiPortrait'
import ProjectList from '@/components/ProjectList'
import { Stroke, Wedge } from '@/components/Graphics'
import { PillLink } from '@/components/Magnetic'
import { Counter, Fade, Lines } from '@/components/Reveal'
import { Container, Label, SectionHead } from '@/components/Section'
import { awards, profile } from '@/content/profile'
import { KIND_LABEL, work } from '@/content/work'
import { projects } from '@/content/projects'
import { publications } from '@/content/research'

export default function Home() {
  const featuredWork = work.filter((w) => w.featured)
  const behring = awards[0]

  return (
    <>
      {/* Hero */}
      <Container className="relative flex min-h-[100svh] flex-col justify-end pb-14 pt-24 md:pb-20">
        <div className="relative mx-auto mb-8 w-[78%] max-w-[420px] md:absolute md:bottom-16 md:right-10 md:mb-0 md:w-[38%] md:max-w-[560px]">
          <AsciiPortrait className="[mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />
        </div>
        <div className="relative z-10">
          <Fade auto>
            <Label>{profile.location}, engineer and researcher</Label>
          </Fade>
          <Lines
            as="h1"
            auto
            lines={['Rafael', 'Melo']}
            delay={150}
            stagger={120}
            className="mt-6 font-display text-[13vw] font-extrabold uppercase leading-[0.8] tracking-tightest mix-blend-difference md:text-[13vw] xl:text-[12.5vw] 2xl:text-[180px]"
          />
        </div>
        <div className="relative z-10 md:w-[56%]">
          <Fade auto delay={500}>
            <p className="mt-8 max-w-xl font-serif text-3xl leading-[1.1] md:text-[2.6rem]">
              Engineer building <em>AI systems</em>, and the people and ecosystems around them.
            </p>
          </Fade>
          <Fade auto delay={650}>
            <dl className="mt-10 grid max-w-xl gap-2 border-t border-rule pt-5 font-mono text-xs uppercase tracking-widest">
              {profile.now.map((n, i) => (
                <div key={n.role} className="grid grid-cols-[4.5rem_1fr] gap-4">
                  <dt className="text-dim">{i === 0 ? 'Now' : ''}</dt>
                  <dd>
                    {n.role}, {n.org} <span className="text-faint">/ {n.note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Fade>
          <Fade auto delay={800}>
            <div className="mt-10 flex flex-wrap gap-3">
              <PillLink href="/work" solid>See the work</PillLink>
              <PillLink href="/cv.pdf">Download CV</PillLink>
              <PillLink href="#contact">Get in touch</PillLink>
            </div>
          </Fade>
        </div>
      </Container>

      {/* Numbers */}
      <section aria-label="In numbers" className="border-y border-rule">
        <Container className="grid grid-cols-2 md:grid-cols-4">
          {profile.stats.map((s, i) => (
            <div key={s.label} className={`py-10 md:py-14 ${i % 2 ? 'pl-6' : ''} ${i > 0 ? 'md:border-l md:border-rule md:pl-8' : ''} ${i === 1 || i === 3 ? 'border-l border-rule' : ''}`}>
              <p className="font-serif text-6xl leading-none text-accent md:text-7xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-dim">{s.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Work */}
      <Container className="py-28 md:py-40">
        <SectionHead label="01 / Work" title={['Where I', 'spend my time']} more={{ href: '/work', text: 'All work' }} />
        <ul>
          {featuredWork.map((w, i) => (
            <Fade key={w.id} delay={i * 60}>
              <li className="grid grid-cols-12 gap-4 border-b border-rule py-7">
                <span className="col-span-12 font-mono text-xs uppercase tracking-widest text-dim md:col-span-3">{w.period}</span>
                <div className="col-span-12 md:col-span-6">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">{w.org}</h3>
                  <p className="mt-1 text-sm text-dim">{w.role}</p>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-paper/80">{w.summary}</p>
                </div>
                <span className="col-span-12 font-mono text-xs uppercase tracking-widest text-faint md:col-span-3 md:text-right">{KIND_LABEL[w.kind]}</span>
              </li>
            </Fade>
          ))}
        </ul>
      </Container>

      {/* Behring band */}
      <section className="relative">
        <div className="relative h-[80vh] min-h-[520px] overflow-hidden">
          {/* Box kept at the photo's own 3:2 ratio, so the spotlight and the marker stay on Rafael at any screen size */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 'max(100vw, 120vh, 780px)', aspectRatio: '3 / 2' }}>
            <Image src="/photos/behring-audience.jpg" alt="Rafael at Behring Founders, in the second row with his hand on his chin" fill sizes="(min-width: 1400px) 100vw, 1400px" className="object-cover grayscale brightness-[0.45]" />
            <Image src="/photos/behring-audience.jpg" alt="" aria-hidden fill sizes="(min-width: 1400px) 100vw, 1400px" className="object-cover grayscale contrast-110 [mask-image:radial-gradient(ellipse_14%_22%_at_41%_46%,black_55%,transparent)]" />
            <div aria-hidden className="absolute left-[34.5%] top-[33%] h-[24%] w-[13%]">
              <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-accent" />
              <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-accent" />
              <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-accent" />
              <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-accent" />
              <span className="absolute -top-7 left-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-widest text-accent">Rafael</span>
            </div>
          </div>
          <Wedge />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        </div>
        <Container className="relative -mt-56 pb-10">
          <Label>Recognition, {behring.year}</Label>
          <Lines lines={['Behring Founders', 'semi-finalist']} className="mt-4 font-display text-5xl font-bold uppercase leading-[0.9] tracking-tightest md:text-8xl" />
          <Fade>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-paper/80">{behring.detail}</p>
          </Fade>
        </Container>
      </section>

      {/* Projects */}
      <Container className="py-28 md:py-40">
        <SectionHead label="02 / Projects" title={['Things I', 'have built']} more={{ href: '/projects', text: 'All projects' }} />
        <ProjectList projects={projects.filter((p) => p.featured)} />
      </Container>

      {/* Research */}
      <Container className="pb-28 md:pb-40">
        <SectionHead label="03 / Research" title={['Papers']} more={{ href: '/research', text: 'All research' }} />
        <ul>
          {publications.map((p, i) => (
            <Fade key={p.id} delay={i * 60}>
              <li className="grid grid-cols-12 gap-4 border-b border-rule py-7">
                <span className="col-span-12 font-mono text-xs uppercase tracking-widest text-dim md:col-span-3">
                  {[p.status, p.year].filter(Boolean).join(', ')}
                </span>
                <div className="col-span-12 md:col-span-9">
                  <h3 className="max-w-3xl font-serif text-2xl leading-snug md:text-3xl">
                    {p.doi ? (
                      <a href={p.doi} target="_blank" rel="noopener noreferrer" className="u-link">{p.title}</a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p className="mt-2 text-sm text-dim">{p.venue}</p>
                </div>
              </li>
            </Fade>
          ))}
        </ul>
      </Container>

      {/* Motto */}
      <Stroke />
      <Container className="pb-28 md:pb-40">
        <figure className="pt-10 md:pt-16">
          <Lines
            as="blockquote"
            lines={['“People only dream', <>in <span className="text-accent">colors</span> they have</>, 'already seen.”']}
            className="font-serif text-5xl italic leading-[1.02] md:text-[7vw]"
          />
          <Fade>
            <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-dim">
              <span>A line I keep coming back to</span>
              <Link href="/about" className="u-link hover:text-paper">More about me</Link>
            </figcaption>
          </Fade>
        </figure>
      </Container>
    </>
  )
}

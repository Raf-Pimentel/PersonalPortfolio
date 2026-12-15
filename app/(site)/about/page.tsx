import type { Metadata } from 'next'
import Image from 'next/image'
import { Fade, Lines } from '@/components/Reveal'
import { Container, Label, PageHero, SectionHead } from '@/components/Section'
import { gallery, places, reading, story, threeWords, traits, travelled } from '@/content/about'
import { languages } from '@/content/profile'
import { beforeEngineering } from '@/content/work'

export const metadata: Metadata = {
  title: 'About',
  description: 'Who Rafael Melo is outside the CV: martial arts, Brazilian music, chess, books, places and photos.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageHero label="About" title={['Off the', 'record']} />

      {/* Story with portrait */}
      <Container className="grid grid-cols-12 gap-6 pb-28 md:gap-10">
        <Fade className="col-span-12 md:col-span-5">
          <div className="relative aspect-[2/3] overflow-hidden bg-card">
            <Image src="/photos/behring-portrait.jpg" alt="Rafael Melo, seated, looking to the side" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover grayscale" />
          </div>
        </Fade>
        <div className="col-span-12 space-y-8 md:col-span-6 md:col-start-7 md:pt-10">
          {story.map((s, i) => (
            <Fade key={i} delay={i * 80}>
              <p className={i === 0 ? 'font-serif text-3xl leading-snug md:text-4xl' : 'text-[16px] leading-relaxed text-paper/80'}>{s}</p>
            </Fade>
          ))}
          <Fade>
            <div className="border-t border-rule pt-6">
              <Label>My team would say</Label>
              <p className="mt-4 font-display text-[7.5vw] font-bold uppercase leading-none tracking-tightest md:text-5xl">
                {threeWords.join(', ')}.
              </p>
            </div>
          </Fade>
        </div>
      </Container>

      {/* Traits */}
      <Container className="pb-28">
        <SectionHead label="Outside the lab" title={['When I am', 'not working']} />
        <div className="grid gap-px bg-rule md:grid-cols-2">
          {traits.map((t, i) => (
            <Fade key={t.title} delay={(i % 2) * 80} className="bg-ink">
              <div className="h-full p-8 md:p-12">
                <p className="font-mono text-xs uppercase tracking-widest text-dim">{String(i + 1).padStart(2, '0')} / {t.label}</p>
                <h3 className="mt-6 font-display text-4xl font-bold uppercase tracking-tightest md:text-5xl">{t.title}</h3>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper/75">{t.detail}</p>
              </div>
            </Fade>
          ))}
        </div>
      </Container>

      {/* Gallery */}
      <Container className="pb-28">
        <SectionHead label="Gallery" title={['In the', 'field']} />
        <p className="-mt-6 mb-10 font-mono text-xs uppercase tracking-widest text-faint">Hover to bring a photo into focus</p>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((g) => (
            <figure key={g.src} tabIndex={0} className="photo group relative mb-4 break-inside-avoid overflow-hidden bg-card outline-none">
              <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/90 to-transparent p-4 font-mono text-[11px] uppercase tracking-widest opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>

      {/* Reading and ideas */}
      <Container className="pb-28">
        <SectionHead label="Reading" title={['Ideas that', 'stuck']} />
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 space-y-10 md:col-span-7">
            {reading.ideas.map((idea) => (
              <Lines key={idea} as="p" lines={[idea]} className="font-serif text-3xl italic leading-snug md:text-4xl" />
            ))}
          </div>
          <div className="col-span-12 space-y-10 md:col-span-4 md:col-start-9">
            <div>
              <Label>Changed how I think</Label>
              <ul className="mt-4 space-y-3">
                {reading.shaped.map((b) => (
                  <li key={b.title}>
                    <span className="font-serif text-2xl">{b.title}</span>
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-dim">{b.author}{b.note ? `, ${b.note.toLowerCase()}` : ''}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label>On my desk now</Label>
              <ul className="mt-4 space-y-3">
                {reading.now.map((b) => (
                  <li key={b.title}>
                    <span className="font-serif text-2xl">{b.title}</span>
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-dim">{b.author}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>

      {/* Places, languages, before engineering */}
      <Container className="pb-28">
        <div className="grid gap-px bg-rule md:grid-cols-3">
          <div className="bg-ink p-8">
            <Label>Places that shaped me</Label>
            <ul className="mt-5 space-y-1 font-display text-3xl font-bold uppercase tracking-tightest">
              {places.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-dim">Been to: {travelled.join(', ')}. The plan is the whole map.</p>
          </div>
          <div className="bg-ink p-8">
            <Label>Languages</Label>
            <ul className="mt-5 space-y-3">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between border-b border-rule pb-2">
                  <span className="font-serif text-2xl">{l.name}</span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-dim">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-ink p-8">
            <Label>Before engineering</Label>
            <ul className="mt-5 space-y-6">
              {beforeEngineering.map((b) => (
                <li key={b.title}>
                  <p className="font-serif text-2xl">{b.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/70">{b.detail}</p>
                  {b.names && <p className="mt-2 font-serif text-lg italic text-dim">{b.names.join(', ')}</p>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Ambition */}
      <Container className="pb-32">
        <div className="border-t border-rule pt-16">
          <Label>The long game</Label>
          <Lines
            lines={['Positively impact', 'a billion lives.']}
            className="mt-6 font-display text-[9vw] font-extrabold uppercase leading-[0.85] tracking-tightest md:text-[7.5vw]"
          />
          <Fade>
            <p className="mt-8 max-w-xl font-serif text-2xl italic text-dim">Engineering, research and venture are the tools. That is the goal for the next ten years.</p>
          </Fade>
        </div>
      </Container>
    </>
  )
}

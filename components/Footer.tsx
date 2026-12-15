import { profile } from '@/content/profile'
import { Lines } from './Reveal'
import { PillLink } from './Magnetic'

export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 pb-10 pt-24 md:px-10 md:pt-36">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest text-dim">Contact</p>
        <Lines
          lines={["Let's build", 'something.']}
          className="font-display text-[11.5vw] font-bold uppercase leading-[0.85] tracking-tightest md:text-[9vw]"
        />
        <p className="mt-10 max-w-md font-serif text-2xl italic leading-snug text-dim">
          Open to research collaborations, founders building in deep tech, and good conversations.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <PillLink href={`mailto:${profile.email}`} solid>{profile.email}</PillLink>
          <PillLink href={profile.links.linkedin} external>LinkedIn</PillLink>
          <PillLink href={profile.links.github} external>GitHub</PillLink>
          <PillLink href="/cv.pdf">CV (PDF)</PillLink>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-rule pt-6 font-mono text-[11px] uppercase tracking-widest text-faint md:flex-row md:items-center md:justify-between">
          <span>{profile.name}, {profile.location}</span>
          <span className="flex flex-wrap gap-5">
            <a href="/llms.txt" className="u-link hover:text-paper">For AI agents: llms.txt</a>
            <a href="/resume.json" className="u-link hover:text-paper">resume.json</a>
            <span>Updated Dec 2026</span>
          </span>
        </div>
      </div>
    </footer>
  )
}

import Link from 'next/link'
import { ReactNode } from 'react'
import { Lines } from './Reveal'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1400px] px-6 md:px-10 ${className}`}>{children}</div>
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-dim">
      <span aria-hidden className="inline-block h-2.5 w-2.5 bg-accent [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      {children}
    </p>
  )
}

/** Section opener: small mono label, giant display title, optional link on the right. */
export function SectionHead({ label, title, more }: { label: string; title: string[]; more?: { href: string; text: string } }) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="mb-6 flex items-center justify-between border-t border-rule pt-5">
        <Label>{label}</Label>
        {more && (
          <Link href={more.href} className="u-link font-mono text-xs uppercase tracking-widest text-dim hover:text-paper">
            {more.text}
          </Link>
        )}
      </div>
      <Lines lines={title} className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-tightest md:text-8xl" />
    </div>
  )
}

/** Top of an inner page. */
export function PageHero({ label, title, intro }: { label: string; title: string[]; intro?: string }) {
  return (
    <Container className="pb-16 pt-36 md:pb-24 md:pt-48">
      <Label>{label}</Label>
      <Lines
        as="h1"
        auto
        lines={title}
        className="mt-6 font-display text-[13vw] font-bold uppercase leading-[0.85] tracking-tightest md:text-[10vw]"
      />
      {intro && <p className="mt-10 max-w-2xl font-serif text-2xl italic leading-snug text-dim md:text-3xl">{intro}</p>}
    </Container>
  )
}

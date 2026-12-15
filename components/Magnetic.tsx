'use client'
import { ReactNode, useRef } from 'react'

/** Wraps a button or link so it leans toward the cursor. */
export default function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform"
    >
      {children}
    </span>
  )
}

export function PillLink({ href, children, solid = false, external = false, onAccent = false }: { href: string; children: ReactNode; solid?: boolean; external?: boolean; onAccent?: boolean }) {
  const look = onAccent
    ? solid ? 'border-ink bg-ink text-accent hover:bg-transparent hover:text-ink' : 'border-ink/25 text-ink hover:border-ink'
    : solid ? 'border-accent bg-accent text-ink hover:bg-transparent hover:text-accent' : 'border-rule text-paper hover:border-accent hover:text-accent'
  return (
    <Magnetic>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm transition-colors duration-300 ${look}`}
      >
        {children}
      </a>
    </Magnetic>
  )
}

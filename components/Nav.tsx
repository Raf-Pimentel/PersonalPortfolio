'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/research', label: 'Research' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
]

export default function Nav() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])

  // Over the yellow footer the bar switches to black text instead of blending
  const [onYellow, setOnYellow] = useState(false)
  useEffect(() => {
    const check = () => {
      const f = document.getElementById('contact')
      setOnYellow(!!f && f.getBoundingClientRect().top < 40)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [path])
  const tone = onYellow ? 'text-ink' : 'text-white'

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${onYellow && !open ? 'bg-accent' : 'mix-blend-difference'}`}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link href="/" className={`font-display text-sm font-bold uppercase tracking-[0.2em] ${tone}`}>
          Rafael Melo
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => {
            const on = path === l.href || path.startsWith(l.href + '/')
            return (
              <li key={l.href}>
                <Link href={l.href} aria-current={on ? 'page' : undefined} className={`u-link font-mono text-xs uppercase tracking-widest ${tone} ${on ? 'bg-[length:100%_1px]' : ''}`}>
                  {l.label}
                </Link>
              </li>
            )
          })}
          <li>
            <a href="#contact" className={`u-link font-mono text-xs uppercase tracking-widest ${tone}`}>Contact</a>
          </li>
        </ul>
        <button onClick={() => setOpen((o) => !o)} className={`font-mono text-xs uppercase tracking-widest md:hidden ${open ? 'text-white' : tone}`} aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      {open && (
        <ul className="flex flex-col gap-1 bg-black px-6 pb-8 md:hidden">
          {[...LINKS, { href: '#contact', label: 'Contact' }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl font-bold uppercase tracking-tightest text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

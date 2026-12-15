'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { Project } from '@/content/projects'

/** Index of projects. On hover, the project image floats next to the cursor. */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 })

  useEffect(() => {
    let raf = 0
    const onMove = (e: PointerEvent) => { pos.current.x = e.clientX; pos.current.y = e.clientY }
    const loop = () => {
      const p = pos.current
      p.cx += (p.x - p.cx) * 0.14
      p.cy += (p.y - p.cy) * 0.14
      if (box.current) box.current.style.transform = `translate3d(${p.cx + 28}px, ${p.cy - 120}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove) }
  }, [])

  return (
    <div className="relative">
      <ul className="border-t border-rule" onPointerLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li key={p.slug} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(p)}>
            <Link
              href={`/projects/${p.slug}`}
              className={`group grid grid-cols-12 items-baseline gap-4 border-b border-rule py-6 md:py-8 transition-colors duration-500 ${
                active && active.slug !== p.slug ? 'text-faint' : 'text-paper'
              }`}
            >
              <span className="col-span-1 font-mono text-xs text-dim">{String(i + 1).padStart(2, '0')}</span>
              <span className="col-span-11 md:col-span-6 font-display text-3xl font-bold md:text-5xl uppercase tracking-tightest leading-none transition-transform duration-500 group-hover:translate-x-3">
                {p.title}
              </span>
              <span className="col-span-11 col-start-2 md:col-span-3 md:col-start-auto text-sm text-dim">{p.tagline}</span>
              <span className="hidden md:block md:col-span-2 text-right font-mono text-xs uppercase tracking-widest text-dim">
                {p.area}, {p.year}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={box}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ width: 340 }}
      >
        <div
          className="overflow-hidden bg-card transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
          style={{ aspectRatio: '4 / 3', opacity: active ? 1 : 0, transform: active ? 'scale(1)' : 'scale(0.85)' }}
        >
          {active && (active.image || active.poster) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={active.image ?? active.poster}
              alt=""
              className={`h-full w-full grayscale ${active.fit === 'contain' ? 'object-contain p-3' : 'object-cover'}`}
            />
          )}
        </div>
      </div>
    </div>
  )
}

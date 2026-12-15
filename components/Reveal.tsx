'use client'
import { ElementType, ReactNode, useEffect, useRef, useState } from 'react'

function useInView<T extends Element>(margin = '-10% 0px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } },
      { rootMargin: margin },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [margin])
  return [ref, inView] as const
}

/** Big headings that rise into view one line at a time. Pass each visual line as an item. */
export function Lines({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 90,
  auto = false,
}: {
  lines: ReactNode[]
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  auto?: boolean
}) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag ref={ref} className={`${className} ${auto ? 'auto' : inView ? 'is-in' : ''}`}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span className="line-inner" style={{ transitionDelay: `${delay + i * stagger}ms`, animationDelay: `${delay + i * stagger}ms` }}>
            {l}
          </span>
        </span>
      ))}
    </Tag>
  )
}

export function Fade({ children, delay = 0, className = '', auto = false }: { children: ReactNode; delay?: number; className?: string; auto?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>('-6% 0px')
  return (
    <div ref={ref} className={`fade ${auto ? 'auto' : inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms`, animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>('-5% 0px')
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(value); return }
    const t0 = performance.now()
    const dur = 1700
    let raf = 0
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1)
      setN(Math.round((1 - Math.pow(1 - p, 4)) * value))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return (
    <span ref={ref} aria-label={`${prefix}${value.toLocaleString('en-US')}${suffix}`}>
      {prefix}
      {n.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

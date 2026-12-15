'use client'
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

/** Inertia scrolling, film grain and the cursor glow, mounted once in the layout. */
export default function Effects() {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    let raf = 0
    const lenis = reduce ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })

    let x = window.innerWidth / 2, y = window.innerHeight / 2, gx = x, gy = y
    const onMove = (e: PointerEvent) => { x = e.clientX; y = e.clientY }
    if (!coarse) window.addEventListener('pointermove', onMove)

    const loop = (t: number) => {
      lenis?.raf(t)
      if (!coarse && glow.current) {
        gx += (x - gx) * 0.12
        gy += (y - gy) * 0.12
        glow.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Let in-page anchors use the smooth scroller
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a || !lenis) return
      const el = document.querySelector(a.getAttribute('href')!)
      if (el) { e.preventDefault(); lenis.scrollTo(el as HTMLElement, { offset: -80 }) }
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <>
      <div ref={glow} aria-hidden className="glow hidden md:block" />
      <div aria-hidden className="grain" />
    </>
  )
}

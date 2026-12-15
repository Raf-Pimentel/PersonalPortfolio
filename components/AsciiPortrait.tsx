'use client'
import { useEffect, useRef } from 'react'
import { GeistMono } from 'geist/font/mono'
import portrait from '@/content/ascii-portrait.json'

const RAMP = ' .:-=+*#%@'
const NOISE = '01<>/\\{}[]+=*#%&?$'

/**
 * Rafael's portrait drawn with characters. It assembles itself on load and
 * scatters into noise around the cursor. Brightness data is precomputed in
 * content/ascii-portrait.json from a photo (see README).
 */
export default function AsciiPortrait({ className = '' }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = canvas.current
    if (!cv) return
    const ctx = cv.getContext('2d')!
    const { cols, rows, data } = portrait as { cols: number; rows: number; data: string }
    const lum = Array.from(data, (c) => (c.charCodeAt(0) - 48) / 74)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Per-cell reveal time (top to bottom with jitter) and scatter energy
    const revealAt = lum.map((_, i) => (Math.floor(i / cols) / rows) * 1100 + Math.random() * 700)
    const energy = new Float32Array(cols * rows)

    let cw = 0, ch = 0, dpr = 1
    const resize = () => {
      const w = cv.clientWidth
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cw = w / cols
      ch = cw * 2
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(ch * rows * dpr)
      cv.style.height = `${ch * rows}px`
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(cv)

    let mx = -9999, my = -9999
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    const onLeave = () => { mx = my = -9999 }
    window.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerleave', onLeave)

    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(cv)

    const t0 = performance.now()
    let raf = 0
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      const t = reduce ? 1e9 : now - t0
      // Clear the whole bitmap in device pixels first. Clearing after the scale
      // missed the bottom and right edges whenever the page zoom made dpr < 1,
      // so old frames piled up there.
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, cv.width, cv.height)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `${cw * 1.62}px ${GeistMono.style.fontFamily}`
      ctx.textBaseline = 'top'
      const radius = cw * 11

      for (let i = 0; i < lum.length; i++) {
        const v = lum[i]
        if (v < 0.07) continue
        const c = i % cols
        const r = (i / cols) | 0
        const x = c * cw
        const y = r * ch

        // Cursor scatter
        const dx = x - mx, dy = y - my
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < radius) energy[i] = Math.max(energy[i], 1 - d / radius)
        else energy[i] *= 0.93

        const since = t - revealAt[i]
        if (since < 0) continue
        let glyph = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))]
        let alpha = 0.18 + v * 0.82
        if (since < 380) {
          glyph = NOISE[(Math.random() * NOISE.length) | 0]
          alpha *= since / 380
        }
        const e = energy[i]
        let ox = 0, oy = 0
        if (e > 0.02) {
          if (Math.random() < e * 0.5) glyph = NOISE[(Math.random() * NOISE.length) | 0]
          const k = (e * e * cw * 2.2) / (d || 1)
          ox = dx * k
          oy = dy * k
          alpha = Math.min(1, alpha + e * 0.4)
        }
        // A diagonal cut in the lower right and the scattered characters burn yellow
        const cut = c / cols + r / rows > 1.3
        ctx.fillStyle = cut || e > 0.35 ? `rgba(255,209,0,${alpha})` : `rgba(237,237,235,${alpha})`
        ctx.fillText(glyph, x + ox, y + oy)
      }
      if (reduce) cancelAnimationFrame(raf)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      cv.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvas} role="img" aria-label="Portrait of Rafael Melo drawn in ASCII characters" className={`block w-full ${className}`} />
}

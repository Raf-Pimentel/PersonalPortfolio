/**
 * Graphic motifs in black, greys and yellow: a field of split tiles, a rough
 * brush stroke with halftone spray, and a diagonal yellow wedge for photos.
 * All drawn in SVG or CSS, no image files.
 */

const PALETTE = ['#0a0a0a', '#2b2b2b', '#4a4a48', '#bdbdbb', '#ededeb', '#FFD100']

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

/** Squares split along a diagonal into two colors. Deterministic, so it renders the same on server and client. */
export function Tiles({ cols = 28, rows = 3, seed = 7, className = '' }: { cols?: number; rows?: number; seed?: number; className?: string }) {
  const r = rng(seed)
  const pick = () => {
    const x = r()
    return x < 0.3 ? PALETTE[0] : x < 0.45 ? PALETTE[1] : x < 0.55 ? PALETTE[2] : x < 0.66 ? PALETTE[3] : x < 0.76 ? PALETTE[4] : PALETTE[5]
  }
  const cells = []
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const a = pick()
      let b = pick()
      if (b === a) b = PALETTE[(PALETTE.indexOf(a) + 3) % PALETTE.length]
      const flip = r() < 0.5
      const [X, Y] = [x * 10, y * 10]
      const tri = flip
        ? `${X},${Y} ${X + 10},${Y} ${X},${Y + 10}`
        : `${X},${Y} ${X + 10},${Y + 10} ${X},${Y + 10}`
      cells.push(
        <g key={`${x}-${y}`}>
          <rect x={X} y={Y} width={10.2} height={10.2} fill={a} />
          <polygon points={tri} fill={b} />
        </g>,
      )
    }
  }
  return (
    <svg aria-hidden viewBox={`0 0 ${cols * 10} ${rows * 10}`} className={`block w-full ${className}`} shapeRendering="crispEdges">
      {cells}
    </svg>
  )
}

/** A yellow brush stroke across the page with grey halftone spray around it. */
export function Stroke({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative h-40 overflow-hidden md:h-64 ${className}`}>
      <div className="halftone absolute inset-0 text-faint [mask-image:linear-gradient(100deg,transparent_10%,black_45%,transparent_70%)]" />
      <div className="halftone absolute inset-0 translate-x-1 text-accent [mask-image:linear-gradient(80deg,transparent_55%,black_80%,transparent_95%)]" />
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <filter id="brush" x="-5%" y="-30%" width="110%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="34" />
          </filter>
        </defs>
        <path
          filter="url(#brush)"
          fill="#FFD100"
          d="M-40 190 C 220 120, 430 205, 690 140 S 1150 40, 1480 70 L 1480 112 C 1180 95, 980 175, 720 196 S 260 210, -40 236 Z"
        />
        <path
          filter="url(#brush)"
          fill="#ededeb"
          opacity="0.9"
          d="M380 196 C 560 168, 700 176, 860 150 L 860 156 C 700 186, 560 184, 380 204 Z"
        />
      </svg>
    </div>
  )
}

/** Yellow diagonal laid over a black and white photo, with a halftone edge. */
export function Wedge() {
  return (
    <>
      <div aria-hidden className="absolute inset-0 bg-accent mix-blend-multiply [clip-path:polygon(64%_0,100%_0,100%_62%)]" />
      <div aria-hidden className="halftone absolute inset-0 text-accent [clip-path:polygon(52%_0,64%_0,100%_62%,100%_80%)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </>
  )
}

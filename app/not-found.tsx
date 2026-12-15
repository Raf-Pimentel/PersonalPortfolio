import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-[1400px] flex-col justify-end px-6 pb-20 md:px-10">
      <p className="font-mono text-xs uppercase tracking-widest text-dim">404</p>
      <h1 className="mt-6 font-display text-[18vw] font-extrabold uppercase leading-[0.85] tracking-tightest md:text-[11vw]">Lost.</h1>
      <Link href="/" className="u-link mt-10 w-fit font-mono text-xs uppercase tracking-widest">Back home</Link>
    </div>
  )
}

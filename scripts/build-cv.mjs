// Prints the /cv page to public/cv.pdf with a headless Chromium browser.
// Usage: npm run cv   (builds the site, starts it on a spare port, prints, stops it)
import { spawn, execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'

const PORT = 3123
const out = path.resolve('public/cv.pdf')

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)
const browser = candidates.find((p) => existsSync(p))
if (!browser) throw new Error('No Chrome or Edge found. Set CHROME_PATH.')

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], { stdio: 'ignore' })

try {
  const url = `http://localhost:${PORT}/cv`
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(url)).ok) break } catch {}
    await new Promise((r) => setTimeout(r, 500))
  }
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=4000',
    `--print-to-pdf=${out}`,
    url,
  ], { stdio: 'ignore' })
  console.log(`Wrote ${out}`)
} finally {
  server.kill()
}

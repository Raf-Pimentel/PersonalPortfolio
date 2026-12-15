# Rafael Melo, personal site

Personal portfolio built with Next.js 14 (App Router), Tailwind CSS and Lenis.

## Editing content

Everything about me lives in `content/`. Edit there, never inside the pages:

| File | What it holds |
|---|---|
| `content/profile.ts` | Name, headline, current roles, numbers, education, awards, languages, site URL |
| `content/work.ts` | Experience, volunteering and pre-university projects |
| `content/research.ts` | Publications and unpublished research |
| `content/projects.ts` | Projects (each gets a page at `/projects/[slug]`) and the toolkit |
| `content/about.ts` | Story, interests, reading, places and the photo gallery |
| `content/ascii-portrait.json` | Brightness grid for the ASCII portrait in the hero |

The pages, `llms.txt`, `llms-full.txt`, `resume.json`, the sitemap and the JSON-LD are all generated from these files, so they never drift apart.

## For AI agents

- `/llms.txt`: short profile and map of the site
- `/llms-full.txt`: the complete profile in Markdown
- `/resume.json`: JSON Resume
- JSON-LD `Person` on every page and `ScholarlyArticle` on `/research`
- `robots.txt` allows every crawler; `sitemap.xml` lists every page

## Custom domain

The site lives at https://rafaelpmelo.com.br (registered at registro.br, DNS pointed to Vercel; `www` redirects to the bare domain). `NEXT_PUBLIC_SITE_URL` in Vercel and the fallback in `content/profile.ts` both hold that address, so canonical URLs, the sitemap, `llms.txt` and the CV use it.

## Running

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

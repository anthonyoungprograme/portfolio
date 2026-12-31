# Ziyang Zhang — Portfolio

Personal portfolio site. Next.js 15 (App Router, static export), TypeScript, Tailwind CSS 3, self-hosted fonts (Newsreader, IBM Plex Sans/Mono), Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site → out/
```

## Update content

All text lives in **`content/profile.ts`**. Components only handle layout.

| To change… | Edit |
|---|---|
| Headline, intro, email, links | `profile` |
| Add your photo | Put `portrait.jpg` (4:5 crop) in `public/`, set `photo: "/portrait.jpg"` |
| Show GitHub | Set `links.github` to your profile URL |
| Add a project link (e.g. Trakkr live site, repo) | Add `{ label, href }` to that project's `links` |
| Projects, experience, skills, education, about | The matching export in `content/profile.ts` |
| Résumé | Replace `public/Ziyang_Zhang_Resume.pdf` (keep the name) |

Rules: only verified facts; hide links you don't have (leave them `null` / empty) rather than adding placeholders.

## Deploy (Vercel, free)

1. Push this folder to a new GitHub repository (public or private).
2. On vercel.com → **Add New… → Project** → import the repo. Framework: Next.js (auto-detected). No settings to change.
3. Every push to `main` redeploys automatically.

Custom domain later: Vercel → Project → Settings → Domains.

## Structure

```
app/            layout.tsx (metadata, fonts), page.tsx, globals.css
components/     Header, Hero, Portrait, Section, Work, PipelineDiagram,
                Experience, Capabilities, Education, About, Contact, Reveal
content/        profile.ts — single source of truth
public/         résumé PDF (public-safe), favicon, portrait
scripts/        build_single_file.py — single-file preview for claude.ai only
```

`private/` and `preview/` are git-ignored and must never be committed.

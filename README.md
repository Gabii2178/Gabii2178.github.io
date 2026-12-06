# Nchung Gabriel — Portfolio

Personal portfolio of **Nchung Gabriel** (GitHub: [Gabii2178](https://github.com/Gabii2178)) —
Full Stack Software Engineer, Automation Engineer & Business Strategist.

**Live:** https://gabii2178.github.io

## About

A premium single-page portfolio built with Next.js: animated hero with typing
headline, about, skills, services, featured projects (with live links),
technology marquee, experience timeline, testimonials, insights, and a contact
section (mailto form). Dark/light themes included.

Selected work featured:
- **SignedChange** — signed change agreements (https://signedchange.com)
- **North Loop Coffee** — complete coffee-shop ordering system (https://north-loop-coffee.vercel.app)
- **Qwen Studio** — private AI chat dashboard on Kaggle (Qwen3.8 27B, 2× T4)
- **WatchDog Dashboard** — monitoring dashboard frontend

## Tech stack

- Next.js 16 (App Router, static export for GitHub Pages)
- React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- Framer Motion (animations), lucide-react icons, next-themes

> ⚠️ This project uses **Next.js 16** — APIs/conventions differ from earlier
> versions. See `AGENTS.md` and the bundled docs in
> `node_modules/next/dist/docs/` before changing framework-level code.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static export → out/)
npm run lint
```

## Deployment (GitHub Pages)

This repo is the user site `Gabii2178.github.io`, deployed via the
**Next.js GitHub Pages workflow** (`.github/workflows/nextjs.yml`):
push to `main` → Actions builds the static export → publishes to Pages.
`next.config.ts` sets `output: "export"` and `images.unoptimized` as
required for Pages.

## Structure

- `app/page.tsx` — page composition
- `app/components/sections/portfolio-sections.tsx` — all sections + data
  (projects, skills, timeline, socials)
- `app/components/layout/site-navbar.tsx` — sticky nav with scroll-spy
- `public/images/` — portrait + project screenshots
- `public/resume/gabriel-resume.pdf` — downloadable resume
  (regenerate: `python tools/make_resume.py`, needs `pip install reportlab`)

## Admin (owner only)

`https://gabii2178.github.io/admin/` — sign in with your Supabase Auth user to
manage **projects by category** (Web Development, Automation, Business
Strategies & Plans, Blockchain & Trading), **skill groups**, and
**contact/social settings** (email, phone, GitHub/X/LinkedIn/Facebook/
Instagram/TikTok/YouTube). Changes save to Supabase and appear on the
homepage immediately (public read; writes require your signed-in account).

Setup once: Supabase dashboard → Authentication → Users → **Add user**
(email `nchunggabriel@gmail.com` + your password, tick *Auto Confirm User*).
Data tables: `portfolio_projects`, `portfolio_skills`, `portfolio_settings`
(RLS: public read, authenticated write). Fallback defaults live in
`src/lib/portfolio-data.ts` if the database is unreachable.

SignedChange v2 documentation page: `/projects/signedchange-v2/`
(screenshots, how-it-works, features, pricing, trust, template guides).

## Contact

hello@nchunggabriel.com · https://github.com/Gabii2178 · https://x.com/gabii2178

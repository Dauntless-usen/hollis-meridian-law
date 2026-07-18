# Hollis & Meridian LLP

SEO-focused law firm website built with Next.js (App Router), TypeScript,
Tailwind CSS, shadcn/ui, and Framer Motion. See `CLAUDE.md` for the full
project spec.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and set:

```
RESEND_API_KEY=your_resend_api_key
```

Without it, the contact form still validates input but returns a 503 and
asks the visitor to call or email directly instead of silently failing.

## Content

- `content/practice-areas/*.mdx` - the five practice area pages, one shared
  dynamic template at `app/practice-areas/[slug]`.
- `content/blog/*.mdx` - blog posts, rendered via `app/blog/[slug]`.
- `lib/data/attorneys.ts` and `lib/data/case-results.ts` - structured data
  for attorney bios and case results (not MDX, since there's no long-form
  prose to author there).

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - production build
- `npm run lint` - ESLint

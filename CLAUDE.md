# Project: Hollis & Meridian LLP — SEO-Focused Law Firm Website

Portfolio project demonstrating Next.js + SEO expertise. This file is the
single source of truth for the project — read it fully before starting
work, and refer back to it instead of asking for context that's already
here.

## Operating instructions for Claude Code

- Take full control of this build. Do not stop to ask for confirmation
  before making edits, creating files, installing packages, or running
  commands — proceed autonomously through the full build order below.
- Use best practices at every step (accessibility, semantic HTML,
  performant image/font loading, clean component structure) without
  being asked to justify each choice.
- If you hit a genuine fork in the road not covered by this file (e.g. a
  package is deprecated, a library conflicts with another), make the
  sensible default choice yourself, note what you chose and why in a
  short comment or commit message, and keep going rather than pausing
  to ask.
- Work through the build order top to bottom. Don't skip ahead to
  polish/animation before the structural pages exist.
- At the end, run a self-check: build succeeds, no TypeScript errors,
  responsive at mobile/tablet/desktop, Lighthouse categories reasoned
  about even if not literally run.

## Stack

- Next.js 14+ (App Router), TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion — used deliberately: page-load reveals, scroll-triggered
  section transitions, and the signature brass hairline rule (see below).
  Not scattered/decorative effects.
- Content: Velite (or next-mdx-remote) reading MDX from `/content/blog`
  and `/content/practice-areas`, typed frontmatter: `title`, `slug`,
  `excerpt`, `publishedAt`, `ogImage`, `faqItems[]`
- Contact form: react-hook-form + zod validation, POSTs to
  `app/api/contact/route.ts`, sends via Resend (API key server-side only,
  never exposed to client)

## Design system

Earthy, grounded palette — deliberately not the generic AI cream/terracotta
look. Legal-appropriate: trustworthy, established, warm.

**Colors:**
| Token | Hex | Use |
|---|---|---|
| `--color-ink` | `#1C1A15` | primary text, warm charcoal |
| `--color-parchment` | `#E8E1D0` | background, warm stone |
| `--color-pine` | `#26362B` | dark surfaces, header/footer |
| `--color-walnut` | `#4A3826` | secondary text, borders |
| `--color-brass` | `#B8873D` | accent, CTAs, links, hairline rules |
| `--color-moss` | `#7C8B6F` | tertiary, hover states, muted UI |

**Typography:**
- Display: **Fraunces** — headlines, high-contrast serif, large sizes only
- Body: **Inter** — all paragraph/UI copy
- Utility/mono: **JetBrains Mono** — case numbers, dates, stats, citations

Load all three via `next/font`.

**Signature element:** a brass hairline rule under section headings that
animates width 0→100% when scrolled into view (Framer Motion). This is
the one memorable visual device — keep everything else quiet and
disciplined around it.

## Pages

- **Home** — hero (headline + one strong CTA, not a generic stat-row),
  practice area teasers, case results highlight, testimonial, CTA
- **Practice Areas** — index + dynamic `[slug]` pages, single data-driven
  MDX template (not six hand-built pages)
- **Attorneys** — index + dynamic `[slug]` bio pages
- **Case Results** — grid/list with outcome summaries
- **Blog** — index + dynamic `[slug]` posts from MDX
- **Contact** — form (name, email, phone, practice area dropdown,
  message) wired to Resend

## SEO requirements

- Metadata API: `generateMetadata` per page, dynamic OG images via
  `next/og`
- `app/sitemap.ts` and `app/robots.ts` (native Next.js, not static files)
- JSON-LD: `LegalService` schema (org-wide), `Attorney` schema (bio
  pages), `FAQPage` schema (practice area pages using the FAQ content
  below), `BreadcrumbList` schema wired to a real breadcrumbs component
- `next/image` for all images
- Target: 95+ Lighthouse across Performance/SEO/Accessibility/Best
  Practices

## Build order

1. Scaffold + Tailwind/shadcn config with the token system above
2. Shared layout (header, mobile nav, footer) — nail responsiveness early
3. Home page
4. Practice Areas (index + dynamic template)
5. Attorneys (index + dynamic template)
6. Case Results
7. Blog (MDX pipeline + dynamic template)
8. Contact page + working Resend integration
9. SEO layer: metadata, sitemap, robots, JSON-LD, breadcrumbs
10. Lighthouse pass + accessibility pass (visible keyboard focus,
    reduced-motion respected)

## Content

Fictional firm — use this exact content so every dynamic route has
real-feeling data instead of lorem ipsum.

### Firm identity

- **Name:** Hollis & Meridian LLP
- **Tagline:** Counsel with roots.
- **Positioning:** A mid-sized firm built on the idea that good legal
  work is patient work — three generations of practice in business,
  property, and family law.
- **Location:** Asheville, North Carolina

### Practice areas

**1. Business & Commercial Law** — `business-commercial-law`
Contracts, formation, disputes, and counsel for owners who'd rather run
their business than read fine print. From founding documents to
breach-of-contract litigation, we sit on the same side of the table as
the people who built the thing.
FAQ:
- Do I need a lawyer to draft a partnership agreement?
- What's the difference between an LLC and an S-corp for a small business?
- How long does a commercial dispute typically take to resolve?

**2. Real Estate & Property Law** — `real-estate-property-law`
Title disputes, boundary lines, easements, and closings — the
unglamorous work that determines who actually owns what. Particularly
deep experience in rural and mountain-property title history.
FAQ:
- What is a title defect and how serious is it?
- Can a neighbor claim my land through adverse possession?
- What should I check before buying rural property?

**3. Family Law** — `family-law`
Divorce, custody, and estate transitions handled with the understanding
that the paperwork is never really the hard part. We aim to resolve, not
escalate, wherever resolution is possible.
FAQ:
- How is child custody decided in North Carolina?
- Do I need a lawyer for an uncontested divorce?
- What happens to jointly-owned property in a divorce?

**4. Estate Planning & Probate** — `estate-planning-probate`
Wills, trusts, and the administration that follows. We plan estates so
they don't become disputes, and handle probate when planning wasn't done
in time.
FAQ:
- What's the difference between a will and a living trust?
- How long does probate take in North Carolina?
- Do I need an estate plan if I don't have significant assets?

**5. Civil Litigation** — `civil-litigation`
Representation in disputes that couldn't be resolved at the table —
contract breaches, property conflicts, and personal injury claims, taken
through mediation, arbitration, or trial as the case demands.
FAQ:
- What's the difference between mediation and litigation?
- How much does civil litigation typically cost?
- What is the statute of limitations for a civil claim in NC?

### Attorneys

**Margaret Hollis** — Founding Partner — `margaret-hollis`
Practicing since 1994, Margaret founded the firm on a simple premise:
clients remember how they were treated more than how a case was won. She
leads the firm's business and commercial practice and has argued before
the NC Court of Appeals.
J.D., Wake Forest University School of Law · Bar admitted 1994

**David Meridian** — Founding Partner — `david-meridian`
David built the firm's real estate and property practice from a single
title dispute in 1996 into one of the region's most trusted resources
for rural land law. He still walks property lines himself before taking
a case.
J.D., UNC School of Law · Bar admitted 1993

**Priya Anand** — Partner, Family Law — `priya-anand`
Priya joined the firm in 2011 and now leads family law. Trained as a
mediator before she was a litigator, she brings a resolution-first
approach to custody and divorce work.
J.D., Duke University School of Law · Bar admitted 2010 · Certified
Family Financial Mediator

**Thomas Okafor** — Associate, Estate Planning & Litigation — `thomas-okafor`
Thomas joined in 2019 and splits his practice between estate planning
and civil litigation, giving clients continuity from the planning stage
through any dispute that follows.
J.D., Wake Forest University School of Law · Bar admitted 2019

### Case results

- **Business dispute, resolved 2024** — Secured summary judgment for a
  family-owned manufacturing client in a $2.1M breach-of-contract claim,
  avoiding trial entirely.
- **Property title dispute, resolved 2023** — Cleared a 40-year boundary
  dispute for a multi-generational farm property through negotiated
  settlement, preserving the client's full acreage.
- **Custody case, resolved 2023** — Reached a mediated custody agreement
  in a high-conflict case within 90 days, avoiding a contested trial.
- **Estate litigation, resolved 2022** — Successfully defended a
  contested will, upholding the decedent's original estate plan against
  a challenge from extended family.

### Blog posts

1. "What Actually Happens During Probate in North Carolina" —
   `estate-planning-probate`
2. "Buying Rural Property? Check These Three Things Before You Close" —
   `real-estate-property-law`
3. "LLC vs. S-Corp: What Small Business Owners Get Wrong" —
   `business-commercial-law`
4. "Mediation Isn't Weakness — It's Strategy" — `family-law`
5. "How Long Do You Really Have to File a Civil Claim?" —
   `civil-litigation`

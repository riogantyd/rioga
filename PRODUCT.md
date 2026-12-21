# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally (confirmed 2026-11-11):

- Recruiters and hiring managers filling product management, business analysis, or ERP implementation roles. They scan the first screen, then open one or two case studies to judge how Rioga thinks.
- Owners and managers of small and mid-size organisations running operations on paper, Word or Excel, looking for someone to turn that into a system their non-technical staff will use.

## Product Purpose

Personal portfolio of Rioga Natayudha, Product Manager and IT Business Analyst in Jakarta. It exists to get him hired (full-time) or engaged (freelance). Success: a visitor reads at least one case study and sends a message, emails, or messages on WhatsApp.

## Positioning

He reads the process before writing code, and he measures success by adoption, not delivery. The case studies prove this with decisions most portfolios hide: requests he turned down, scope he didn't finish, what he can't claim.

## Operating Context

Visitors arrive from LinkedIn, a CV, or a direct link, on desktop and on phones. Case studies are long-form reading.

## Capabilities and Constraints

- Next.js 14 App Router, Tailwind, static export (`output: 'export'`), deployed on Vercel.
- All copy lives in `data/site.ts` and `data/caseStudies.ts`; components read from there.
- Contact form writes to Firestore from the browser (`lib/firebase.ts`, `firestore.rules`).
- Language: English only. The testimonial and quotes show an English translation first and the Indonesian original below it.

## Brand Commitments

- Profile photo `public/images/rioga.jpg` is used.
- Real screenshots live in `public/images/work/<slug>/`. Sensitive data is masked (Adiwarna customer and staff names, client logos in the accounting system).
- Tone: plain, specific, candid. Visual rules: `DESIGN.md`. Facts: section 3 of `PORTFOLIO_BRIEF.md`.

## Evidence on Hand

- Four case studies with full write-ups: PT Adiwarna Pratama operations system, SISTER BKD dashboard and CAT (ministry), APPIKS safeguarding platform, accounting worksheet system.
- Stats: 5 systems built across 4 projects, 12 people in the largest team led, 120 users in field validation.
- One testimonial: Agung Pramudya, Technical Manager, PT Adiwarna Pratama.
- CV at `public/CV-Rioga-Natayudha.pdf`.
- Diagrams are drawn as inline SVG from the case-study text (to be added).
- No client logos, awards or press. Do not invent any.

## Product Principles

1. Show the reasoning, not just the output: decisions, trade-offs, and what was left out.
2. Every claim is one he can defend in an interview.
3. Case studies are the product; everything else routes to them or to contact.
4. Recruiters and clients both find their path within one screen.

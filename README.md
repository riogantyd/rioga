# Rioga Natayudha — Portfolio

Next.js 14 (App Router) + Tailwind, static export, deployed on Vercel.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint
```

## Where things live

| What | File |
|---|---|
| Facts the site may state | `PORTFOLIO_BRIEF.md`, section 3 |
| Visual rules and tokens | `DESIGN.md` (tokens implemented in `app/globals.css` and `tailwind.config.ts`) |
| Homepage copy, contact details, stats, services, testimonial | `data/site.ts` |
| Case studies, one file each (also feed the home cards; `shortName` is the name on the phone tile) | `data/case-studies/<slug>.ts`, listed in `data/caseStudies.ts` |
| Case-study template and block types | `data/caseStudyTypes.ts` |
| Screenshots, sensitive data masked, WebP | `public/images/work/<slug>/` |
| Social cards (Open Graph, 1200×630 PNG) | `public/images/og/<slug>.png`, `home.png` |
| Site URL for canonical, sitemap, robots | `profile.siteUrl` in `data/site.ts` |
| CV | `public/CV-Rioga-Natayudha.pdf` |

Copy lives in the data files, not in components.

### Adding a new project

Copy one file in `data/case-studies/`, rename it to the new slug, fill it in
(the shape is in `data/caseStudyTypes.ts`), and add it to the array in
`data/caseStudies.ts`. The card, the page, the route `/work/your-slug`, and
the next-case link are all generated. Screenshots go in
`public/images/work/<slug>/` as WebP, and an `image` block needs the
file's real `width` and `height`; until one exists, use a `placeholder` block.
The sitemap picks the page up on its own. The social card does not: add
`public/images/og/<slug>.png` (1200×630, same layout as the others). It is a
static file because Next 14's build-time image renderer fails on Windows.

## Contact form

The form writes to Firestore from the browser. Setup: `FIREBASE.md`,
rules: `firestore.rules`, config: `.env.local` (see `.env.local.example`).

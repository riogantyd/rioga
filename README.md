# Rioga Natayudha — Portfolio

Next.js 14 (App Router) + Tailwind, static export, deployed on Vercel.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Where things live

| What | File |
|---|---|
| Facts the site may state | `PORTFOLIO_BRIEF.md`, section 3 |
| Visual rules and tokens | `DESIGN.md` (tokens implemented in `app/globals.css` and `tailwind.config.ts`) |
| Homepage copy, contact details, stats, services, testimonial | `data/site.ts` |
| Case studies, one file each (also feed the home cards) | `data/case-studies/<slug>.ts`, listed in `data/caseStudies.ts` |
| Case-study template and block types | `data/caseStudyTypes.ts` |
| Screenshots, sensitive data masked | `public/images/work/<slug>/` |
| CV | `public/CV-Rioga-Natayudha.pdf` |

Copy lives in the data files, not in components.

### Adding a new project

Copy one file in `data/case-studies/`, rename it to the new slug, fill it in
(the shape is in `data/caseStudyTypes.ts`), and add it to the array in
`data/caseStudies.ts`. The card, the page, the route `/work/your-slug`, and
the next-case link are all generated. Screenshots go in
`public/images/work/<slug>/`; until one exists, use a `placeholder` block.

## Contact form

The form writes to Firestore from the browser. Setup: `FIREBASE.md`,
rules: `firestore.rules`, config: `.env.local` (see `.env.local.example`).

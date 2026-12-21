import Link from 'next/link';
import { caseStudies } from '@/data/caseStudies';
import { portfolioIntro } from '@/data/site';
import { Section } from './Section';

// Numbered project rows. Phone: number and text, then the screenshot full width.
// From 768px: number, text and screenshot side by side.
export function CaseStudyGrid() {
  return (
    <Section id="work" title={portfolioIntro.heading} intro={portfolioIntro.subtext}>
      <ol className="mt-xxl border-b border-ink">
        {caseStudies.map((c, i) => (
          <li
            key={c.slug}
            className="group relative grid grid-cols-[36px_minmax(0,1fr)] gap-x-sm gap-y-lg border-t border-ink py-xl md:grid-cols-[56px_minmax(0,1fr)_240px] md:gap-x-xl md:py-xxl lg:grid-cols-[64px_minmax(0,1fr)_300px]"
          >
            <span aria-hidden className="font-display text-h4 font-bold text-accent-text md:text-h3">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="label-upper">{c.category}</p>
              <h3 className="mt-xs text-h3 text-ink">
                {/* The link's ::after covers the row, so the whole row is clickable. */}
                <Link href={`/work/${c.slug}`} className="after:absolute after:inset-0 group-hover:text-accent-text">
                  {c.cardTitle}
                </Link>
              </h3>
              <p className="mt-sm max-w-[38rem] text-md text-charcoal">{c.card.outcome}</p>
              <p className="mt-sm text-sm font-medium text-ink">
                {c.card.role} · {c.card.timeline}
              </p>
            </div>
            <img
              src={c.thumbnail}
              alt={c.thumbnailAlt}
              width={1600}
              height={1000}
              loading="lazy"
              className="col-span-2 aspect-[16/10] w-full border border-ink bg-surface object-cover object-left-top md:col-span-1 md:col-start-3 md:row-start-1"
            />
          </li>
        ))}
      </ol>
    </Section>
  );
}

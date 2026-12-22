import Link from 'next/link';
import type { CaseStudy } from '@/data/caseStudyTypes';
import { Arrow } from './Icons';

// The whole card is the link.
// Phone: a compact tile for a two-column grid: framed screenshot, short name, role. No box, no button.
// From 640px: a bordered card with the full name, one result line and a "View project" cue.
export function ProjectCard({ c }: { c: CaseStudy }) {
  return (
    <li className="group relative flex flex-col transition-opacity duration-150 active:opacity-70 sm:border-2 sm:border-hairline-soft sm:bg-canvas sm:transition-colors sm:focus-within:border-ink sm:hover:border-ink sm:active:opacity-100">
      <img
        src={c.thumbnail}
        alt={c.thumbnailAlt}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full border-2 border-ink bg-surface object-cover object-left-top sm:aspect-[16/10] sm:border-0 sm:border-b-2 sm:border-hairline-soft"
      />
      <div className="flex flex-1 flex-col pt-xs sm:p-xl">
        <h3 className="text-[16px] leading-[1.2] tracking-[-0.01em] text-ink sm:text-h3">
          <Link href={`/work/${c.slug}`} className="after:absolute after:inset-0">
            <span className="sm:hidden">{c.shortName}</span>
            <span className="hidden sm:inline">{c.cardTitle}</span>
          </Link>
        </h3>
        <p className="mt-xxs text-meta text-steel sm:mt-xs sm:text-sm">
          {c.card.role}
          <span className="hidden sm:inline"> · {c.card.timeline}</span>
        </p>
        <p className="mt-sm hidden text-md text-charcoal sm:block">{c.card.outcome}</p>
        <p aria-hidden className="mt-auto hidden pt-lg sm:block">
          <span className="inline-flex min-h-[44px] items-center gap-xs border-2 border-ink px-md text-button uppercase text-ink transition-colors duration-150 group-hover:bg-ink group-hover:text-on-primary">
            View project <Arrow />
          </span>
        </p>
      </div>
    </li>
  );
}

import Link from 'next/link';
import type { CaseStudy } from '@/data/caseStudyTypes';
import { Arrow } from './Icons';

// Product-style card: screenshot, name, one result line, one action. The whole card is the link.
export function ProjectCard({ c }: { c: CaseStudy }) {
  return (
    <li className="group relative flex flex-col border-2 border-hairline-soft bg-canvas transition-colors duration-150 focus-within:border-ink hover:border-ink">
      <img
        src={c.thumbnail}
        alt={c.thumbnailAlt}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full border-b-2 border-hairline-soft bg-surface object-cover object-left-top"
      />
      <div className="flex flex-1 flex-col p-lg md:p-xl">
        <h3 className="text-h3 text-ink">
          <Link href={`/work/${c.slug}`} className="after:absolute after:inset-0">
            {c.cardTitle}
          </Link>
        </h3>
        <p className="mt-xs text-sm text-steel">
          {c.card.role} · {c.card.timeline}
        </p>
        <p className="mt-sm text-md text-charcoal">{c.card.outcome}</p>
        <p aria-hidden className="mt-auto pt-lg">
          <span className="inline-flex min-h-[44px] items-center gap-xs border-2 border-ink px-md text-button uppercase text-ink transition-colors duration-150 group-hover:bg-ink group-hover:text-on-primary">
            View project <Arrow />
          </span>
        </p>
      </div>
    </li>
  );
}

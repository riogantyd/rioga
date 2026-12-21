import Link from 'next/link';
import { caseStudies } from '@/data/caseStudies';
import { portfolioIntro } from '@/data/site';
import { Section } from './Section';

export function CaseStudyGrid() {
  return (
    <Section id="work" title={portfolioIntro.heading} intro={portfolioIntro.subtext}>
      <ul className="mt-xxl grid gap-xl md:grid-cols-2">
        {caseStudies.map((c) => (
          <li key={c.slug} className="relative flex flex-col overflow-hidden rounded-lg border border-hairline bg-canvas">
            <img
              src={c.thumbnail}
              alt={c.thumbnailAlt}
              width={1600}
              height={1000}
              loading="lazy"
              className="aspect-[16/10] w-full border-b border-hairline-soft bg-surface object-cover object-left-top"
            />
            <div className="flex flex-1 flex-col p-xl">
              <h3 className="text-h3 text-ink">{c.cardTitle}</h3>
              <p className="mt-xs text-sm text-steel">
                {c.card.role} · {c.card.timeline}
              </p>
              <p className="mt-md text-md text-charcoal">{c.card.problem}</p>
              <p className="mt-sm text-md font-medium text-ink">{c.card.outcome}</p>
              {/* The link's ::after covers the card, so the whole card is clickable. */}
              <Link href={`/work/${c.slug}`} className="text-link mt-auto self-start pt-lg after:absolute after:inset-0">
                Read case study<span className="sr-only">: {c.cardTitle}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy } from '@/data/caseStudies';
import { profile } from '@/data/site';
import { Blocks } from '@/components/Blocks';
import { Arrow, Plus } from '@/components/Icons';
import { ProjectCard } from '@/components/ProjectCard';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) return {};
  const url = `/work/${c.slug}/`;
  return {
    title: c.cardTitle,
    description: c.description,
    alternates: { canonical: url },
    // Social cards are static PNGs in public/images/og/, one per case study (see README).
    openGraph: {
      type: 'article',
      url,
      siteName: profile.name,
      locale: 'en_US',
      title: c.cardTitle,
      description: c.description,
      images: [{ url: `/images/og/${c.slug}.png`, width: 1200, height: 630, alt: c.title }],
    },
    twitter: { card: 'summary_large_image', images: [`/images/og/${c.slug}.png`] },
  };
}

// Laid out like a product page so the top answers "what is it and did it work" before any reading:
// screenshot, name, status, three numbers, a spec list. The long story sits in sections that open on tap.
export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();
  const s = c.summary;
  const specs = [
    { label: 'Role', value: c.card.role },
    { label: 'Timeline', value: s.timeline },
    { label: 'Team', value: s.team },
    ...(s.tools.length ? [{ label: 'Tools', value: s.tools.join(', ') }] : []),
  ];
  const glance = [
    { label: 'Problem', value: s.problem },
    { label: 'What I did', value: s.whatIDid },
    { label: 'Outcome', value: s.outcome },
  ];
  const summary =
    'flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-md py-sm [&::-webkit-details-marker]:hidden';
  const marker = 'h-5 w-5 shrink-0 text-ink transition-transform duration-150 group-open/sec:rotate-45';

  return (
    <article>
      <div className="container-page pt-md md:pt-xxl">
        <Link href="/#work" className="inline-flex min-h-[44px] items-center gap-xs text-sm font-semibold text-ink hover:text-accent-text">
          <Arrow className="h-4 w-4 rotate-180" /> All projects
        </Link>

        <div className="grid gap-lg lg:mt-md lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-x-xxxl lg:gap-y-xxl">
          <img
            src={c.thumbnail}
            alt={c.thumbnailAlt}
            width={1600}
            height={1000}
            className="-mx-lg aspect-[16/10] w-[calc(100%+40px)] max-w-none border-y-2 border-ink bg-surface object-cover object-left-top md:mx-0 md:w-full md:border-2"
          />

          {/* From 1024px the facts stay in view on the right while the story scrolls on the left. */}
          <div className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h1 className="text-h1 text-ink [text-wrap:balance]">{c.cardTitle}</h1>
            <p className="mt-sm text-lead text-charcoal">{c.title}</p>
            <p className="mt-xs text-sm text-steel lg:hidden">
              {c.card.role} · {c.card.timeline}
            </p>
            <p className="mt-md">
              <span className="status-chip">{s.status}</span>
            </p>

            <ul aria-label="Key numbers" className="mt-lg border-y-2 border-ink">
              {c.metrics.map((m) => (
                <li key={m.label} className="grid grid-cols-[9.5rem_minmax(0,1fr)] items-center gap-md border-t border-hairline-soft py-sm first:border-t-0">
                  <span className="font-display text-[26px] leading-none tracking-[-0.02em] text-ink">{m.value}</span>
                  <span className="text-sm text-steel">{m.label}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-md hidden lg:block">
              {specs.map((d) => (
                <div key={d.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-md py-xs">
                  <dt className="label-upper pt-[3px]">{d.label}</dt>
                  <dd className="text-sm text-ink">{d.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-lg hidden gap-sm md:flex">
              <Link href="/#contact" className="btn-primary">
                Get in touch
              </Link>
              <a href={profile.cvPath} download={profile.cvFileName} className="btn-secondary">
                Download CV
              </a>
            </div>
          </div>

        <div className="mt-xs border-t-2 border-ink lg:col-start-1 lg:mt-0">
          <details open className="group/sec border-b-2 border-ink">
            <summary className={summary}>
              <h2 className="text-h3 text-ink">At a glance</h2>
              <Plus className={marker} />
            </summary>
            <div className="pb-xl">
              <dl className="space-y-md">
                {glance.map((d) => (
                  <div key={d.label}>
                    <dt className="text-h4 text-ink">{d.label}</dt>
                    <dd className="mt-xxs text-md text-charcoal">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </details>

          {c.sections.map((sec, i) => (
            <details key={i} className="group/sec border-b-2 border-ink">
              <summary className={summary}>
                <h2 className="text-h3 text-ink">{sec.heading}</h2>
                <Plus className={marker} />
              </summary>
              <div className="pb-xl">
                <Blocks blocks={sec.blocks} />
              </div>
            </details>
          ))}
        </div>
        </div>
      </div>

      <section aria-labelledby="more-title" className="container-page py-section-sm md:py-section lg:py-section-lg">
        <h2 id="more-title" className="text-h2 text-ink">
          More projects
        </h2>
        <ul className="mt-lg grid grid-cols-2 gap-x-md gap-y-xl sm:gap-lg lg:grid-cols-3">
          {caseStudies
            .filter((o) => o.slug !== c.slug)
            .map((o) => (
              <ProjectCard key={o.slug} c={o} />
            ))}
          {/* Fills the fourth cell of the two-column grid; the three-column grid from 1024px has no gap to fill. */}
          <li className="lg:hidden">
            <Link
              href="/#work"
              className="flex aspect-[4/3] w-full items-center justify-center gap-xs border-2 border-ink bg-ink text-button uppercase text-on-primary transition-colors duration-150 hover:bg-canvas hover:text-ink sm:aspect-auto sm:h-full"
            >
              All projects <Arrow />
            </Link>
          </li>
        </ul>
      </section>

      {/* Phone action bar. Sticky, not fixed, so it lets go at the end of the article and never covers the footer. */}
      <div className="sticky bottom-0 z-40 flex gap-xs border-t-2 border-ink bg-canvas px-lg pb-[max(8px,env(safe-area-inset-bottom))] pt-xs md:hidden">
        <Link href="/#contact" className="btn-primary flex-1">
          Get in touch
        </Link>
        <a href={profile.cvPath} download={profile.cvFileName} className="btn-secondary">
          CV
        </a>
      </div>
    </article>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy, getNeighbours } from '@/data/caseStudies';
import { profile } from '@/data/site';
import { Blocks } from '@/components/Blocks';
import { Toc } from '@/components/Toc';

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

const tap = 'inline-flex min-h-[44px] items-center md:min-h-0';

// Same template for every case study: header, summary box, three metrics,
// then the prose column (max 720px) with a sticky contents list on the right from 1024px.
export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();
  const { next } = getNeighbours(params.slug);
  const toc = c.sections.map((s, i) => ({ id: `s-${i}`, heading: s.heading }));
  const s = c.summary;
  const lead = [
    { label: 'Problem', value: s.problem },
    { label: 'My role', value: s.role },
    { label: 'What I did', value: s.whatIDid },
    { label: 'Outcome', value: s.outcome },
  ];

  return (
    <article>
      <header className="container-page pt-section-sm">
        <Link href="/#work" className={`${tap} text-sm font-medium text-steel transition-colors duration-150 hover:text-ink`}>
          <span aria-hidden className="mr-xxs">←</span> All case studies
        </Link>
        <div className="mt-xl max-w-prose">
          <p className="label-upper">{c.category}</p>
          <h1 className="mt-sm text-h1 text-ink [text-wrap:balance]">{c.title}</h1>
          <p className="mt-md text-lead text-slate">{c.standfirst}</p>
        </div>

        <nav aria-label="On this page" className="mt-xl max-w-prose lg:hidden">
          <details className="group rounded-md border border-hairline-soft px-lg py-xs">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
              On this page
              <span aria-hidden className="ml-auto pl-md text-stone transition-transform duration-150 group-open:rotate-45">+</span>
            </summary>
            <ol className="pb-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="flex min-h-[44px] items-center text-sm text-steel hover:text-ink">
                    {t.heading}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        </nav>

        {/* case-summary: readable on its own without the rest of the page */}
        <section aria-label="Summary" className="mt-xxl border-t-2 border-ink bg-surface p-xl md:p-xxl">
          <dl className="grid gap-lg md:grid-cols-2">
            {lead.map((d) => (
              <div key={d.label}>
                <dt className="text-h4 text-ink">{d.label}</dt>
                <dd className="mt-xxs text-md text-charcoal">{d.value}</dd>
              </div>
            ))}
          </dl>
          <dl className="mt-xl grid gap-lg border-t border-hairline pt-lg sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="label-upper">Team</dt>
              <dd className="mt-xxs text-sm text-charcoal">{s.team}</dd>
            </div>
            <div>
              <dt className="label-upper">Timeline</dt>
              <dd className="mt-xxs text-sm text-charcoal">{s.timeline}</dd>
            </div>
            {s.tools.length > 0 && (
              <div>
                <dt className="label-upper">Tools</dt>
                <dd className="mt-xs flex flex-wrap gap-xxs">
                  {s.tools.map((t) => (
                    <span key={t} className="tag-chip">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            <div>
              <dt className="label-upper">Status</dt>
              <dd className="mt-xs">
                <span className="status-chip">{s.status}</span>
              </dd>
            </div>
          </dl>
        </section>

        <ul aria-label="Key numbers" className="mt-xxl grid gap-lg md:grid-cols-3">
          {c.metrics.map((m) => (
            <li key={m.label} className="border-l-2 border-accent py-md pl-lg">
              <p className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[56px]">{m.value}</p>
              <p className="mt-xs text-sm text-steel">{m.label}</p>
            </li>
          ))}
        </ul>
      </header>

      <div className="container-page py-section lg:grid lg:grid-cols-[minmax(0,720px)_220px] lg:gap-section lg:py-section-lg">
        <div className="min-w-0">

          {c.sections.map((sec, i) => (
            <section key={i} id={`s-${i}`} aria-labelledby={`s-${i}-title`} className={i > 0 ? 'mt-section-sm' : undefined}>
              <h2 id={`s-${i}-title`} className="text-h2 text-ink">
                {sec.heading}
              </h2>
              <Blocks blocks={sec.blocks} />
            </section>
          ))}
        </div>

        <aside className="hidden lg:block">
          <Toc items={toc} />
        </aside>
      </div>

      <footer className="container-page pb-section lg:pb-section-lg">
        <Link href={`/work/${next.slug}`} className="block border-2 border-ink p-xl transition-colors duration-150 hover:bg-surface-soft md:p-xxl">
          <p className="label-upper">Next case study</p>
          <p className="mt-sm text-h3 text-ink">{next.cardTitle}</p>
          <p className="mt-xs text-md text-slate">{next.card.problem}</p>
          <span className="text-link mt-lg inline-block">Read case study</span>
        </Link>

        <div className="mt-section-sm">
          <h2 className="text-h2 text-ink">Hiring, or have a process to digitize?</h2>
          <p className="mt-sm max-w-prose text-md text-slate">
            Download my CV if you are hiring for a product or analyst role, or get in touch if you have a manual process that needs to become a system.
          </p>
          <div className="mt-xl flex flex-wrap gap-sm">
            <a href={profile.cvPath} download={profile.cvFileName} className="btn-primary">
              Download CV
            </a>
            <Link href="/#contact" className="btn-secondary">
              Get in touch
            </Link>
          </div>
        </div>
      </footer>
    </article>
  );
}

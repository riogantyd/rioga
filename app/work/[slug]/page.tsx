import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy, getNeighbours } from '@/data/caseStudies';
import { profile } from '@/data/site';
import { Blocks } from '@/components/Blocks';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  return c ? { title: `${c.cardTitle} | Rioga Natayudha`, description: c.cardDescription } : {};
}

// Documentation layout: prose column (max 720px) with a sticky contents list on the right from 1024px.
// shortcut: the contents list has no active-item state yet; Stage 3 adds it with the full template.
export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();
  const { next } = getNeighbours(params.slug);
  const toc = c.sections.map((s, i) => ({ id: `s-${i}`, heading: s.heading }));

  return (
    <article>
      <header className="container-page pt-section-sm">
        <Link href="/#work" className="text-sm font-medium text-steel transition-colors duration-150 hover:text-ink">
          <span aria-hidden>←</span> All case studies
        </Link>
        <div className="mt-xxl max-w-prose">
          <p className="label-upper">{c.tag}</p>
          <h1 className="mt-sm text-h1 text-ink [text-wrap:balance]">{c.title}</h1>
          <p className="mt-md text-lead text-slate">{c.subtitle}</p>
        </div>

        <dl className="mt-xxl grid gap-lg rounded-lg bg-surface p-xl sm:grid-cols-2 lg:grid-cols-3">
          {c.meta.map((m) => (
            <div key={m.label}>
              <dt className="label-upper">{m.label}</dt>
              <dd className="mt-xxs text-md text-charcoal">
                {m.label === 'Status' ? <span className="status-chip">{m.value}</span> : m.value}
              </dd>
            </div>
          ))}
        </dl>

        <figure className="mt-xxl">
          <div className="overflow-hidden rounded-lg border border-hairline-soft shadow-figure">
            <img src={c.thumbnail} alt={c.thumbnailAlt} width={1600} height={1000} className="block h-auto w-full" />
          </div>
        </figure>
      </header>

      <div className="container-page py-section lg:grid lg:grid-cols-[minmax(0,720px)_220px] lg:gap-section lg:py-section-lg">
        <div className="min-w-0">
          <details className="mb-xxl rounded-md border border-hairline-soft p-lg lg:hidden">
            <summary className="cursor-pointer text-sm font-medium text-ink">On this page</summary>
            <ol className="mt-sm space-y-xxs">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="block py-xxs text-sm text-steel hover:text-ink">
                    {t.heading}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {c.sections.map((s, i) => (
            <section key={i} id={`s-${i}`} aria-labelledby={`s-${i}-title`} className={i > 0 ? 'mt-section-sm' : ''}>
              <h2 id={`s-${i}-title`} className="text-h2 text-ink">
                {s.heading}
              </h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
        </div>

        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="label-upper">On this page</p>
            <ol className="mt-sm space-y-xxs border-l border-hairline-soft">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="-ml-px block border-l-2 border-transparent py-xxs pl-md text-sm text-steel transition-colors duration-150 hover:text-ink">
                    {t.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
      </div>

      <footer className="container-page pb-section lg:pb-section-lg">
        <Link href={`/work/${next.slug}`} className="group block rounded-lg border border-hairline p-xl transition-colors duration-150 hover:bg-surface-soft md:p-xxl">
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

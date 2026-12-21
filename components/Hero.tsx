import Link from 'next/link';
import { hero, profile, stats } from '@/data/site';

// Hero plus the three proof numbers, so the first screen answers who, what, and how much.
// Phone: small portrait beside the role line, full-width buttons, numbers as rows.
// From 768px: portrait in its own column, numbers as three ruled columns.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-page pt-xxl md:pt-section lg:pt-section-lg">
      <div className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-md gap-y-xl md:grid-cols-[minmax(0,1fr)_200px] md:items-start md:gap-x-xxxl lg:grid-cols-[minmax(0,1fr)_260px]">
        <img
          src={profile.heroPhoto}
          alt={`Portrait of ${profile.name}`}
          width={520}
          height={520}
          className="col-start-1 row-start-1 aspect-square w-full border border-ink object-cover object-top md:col-start-2 md:row-span-4 md:mt-xs"
        />
        <p className="label-upper col-start-2 row-start-1 !text-accent-text md:col-start-1">{profile.role} · Jakarta</p>
        <h1 id="hero-title" className="col-span-2 text-display text-ink [text-wrap:balance] md:col-span-1">
          {hero.headline}
        </h1>
        <p className="col-span-2 max-w-[36rem] text-lead text-slate md:col-span-1">{hero.subtitle}</p>
        <div className="col-span-2 flex flex-col gap-sm sm:flex-row md:col-span-1">
          <Link href="#work" className="btn-accent">
            See my work
          </Link>
          <a href={profile.cvPath} download={profile.cvFileName} className="btn-secondary">
            Download CV
          </a>
        </div>
      </div>

      <ul aria-label="Proof in numbers" className="mt-section-sm grid border-y-2 border-ink md:grid-cols-3 lg:mt-section">
        {stats.map((s, i) => (
          <li
            key={s.label}
            className="flex items-center gap-lg border-t border-hairline py-lg first:border-t-0 md:block md:border-l md:border-t-0 md:border-ink md:px-xl md:py-xxl md:first:border-l-0 md:first:pl-0"
          >
            <p className={`min-w-[3ch] font-display text-stat ${i === stats.length - 1 ? 'text-accent-text' : 'text-ink'}`}>{s.value}</p>
            <div className="md:mt-sm">
              <p className="text-md font-medium text-ink">{s.label}</p>
              {s.note && <p className="mt-xxs text-sm text-steel">{s.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

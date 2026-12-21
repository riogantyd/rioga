import Link from 'next/link';
import { hero, profile, stats } from '@/data/site';

// Hero plus the three proof numbers, so the first screen answers who, what, and how much.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-page pt-section-sm lg:pt-section">
      <div className="grid items-center gap-xxl md:grid-cols-[minmax(0,1fr)_240px] lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-xxxl">
        <img
          src={profile.heroPhoto}
          alt={`Portrait of ${profile.name}`}
          width={800}
          height={800}
          className="aspect-square w-32 rounded-lg object-cover object-top md:order-last md:w-full"
        />
        <div>
          <h1 id="hero-title" className="text-display text-ink [text-wrap:balance]">
            {hero.headline}
          </h1>
          <p className="mt-lg max-w-[42rem] text-lead text-slate">{hero.subtitle}</p>
          <div className="mt-xxl flex flex-wrap gap-sm">
            <a href={profile.cvPath} download={profile.cvFileName} className="btn-primary">
              Download CV
            </a>
            <Link href="#work" className="btn-secondary">
              See my work
            </Link>
          </div>
        </div>
      </div>

      <ul aria-label="Proof in numbers" className="mt-section-sm grid gap-md md:grid-cols-3 lg:mt-section">
        {stats.map((s) => (
          <li key={s.label} className="rounded-lg border border-hairline bg-canvas p-xl">
            <p className="text-stat text-ink">{s.value}</p>
            <p className="mt-xs text-sm text-steel">{s.label}</p>
            {s.note && <p className="label-upper mt-sm">{s.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

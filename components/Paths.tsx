import Link from 'next/link';
import { paths, profile } from '@/data/site';

// Two readers, two paths: recruiters to the CV and LinkedIn, clients to services and contact.
export function Paths() {
  return (
    <section aria-label="Two ways to work with me" className="container-page pt-section lg:pt-section-lg">
      <div className="grid gap-xl md:grid-cols-2">
        <div className="flex flex-col rounded-lg bg-surface p-xxl">
          <h2 className="text-h3 text-ink">{paths.hiring.heading}</h2>
          <p className="mt-sm text-md text-slate">{paths.hiring.body}</p>
          <div className="mt-auto flex flex-wrap items-center gap-lg pt-xl">
            <a href={profile.cvPath} download={profile.cvFileName} className="btn-secondary hover:bg-canvas">
              Download CV
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-link inline-flex min-h-[44px] items-center md:min-h-0">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="flex flex-col rounded-lg bg-surface p-xxl">
          <h2 className="text-h3 text-ink">{paths.client.heading}</h2>
          <p className="mt-sm text-md text-slate">{paths.client.body}</p>
          <div className="mt-auto flex flex-wrap items-center gap-lg pt-xl">
            <Link href="#contact" className="btn-secondary hover:bg-canvas">
              Get in touch
            </Link>
            <Link href="#services" className="text-link inline-flex min-h-[44px] items-center md:min-h-0">
              See services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { services } from '@/data/site';
import { Section } from './Section';

export function Services() {
  return (
    <Section id="services" title={services.heading} intro={services.subtext}>
      <ul className="mt-xxl grid gap-xl md:grid-cols-3">
        {services.items.map((s) => (
          <li key={s.title} className="border-t border-hairline pt-lg">
            <h3 className="text-h4 text-ink">{s.title}</h3>
            <p className="mt-xs text-md text-slate">{s.body}</p>
          </li>
        ))}
      </ul>
      <p className="mt-xxl">
        <Link href="#contact" className="text-link inline-flex min-h-[44px] items-center md:min-h-0">
          Talk to me about a project
        </Link>
      </p>
    </Section>
  );
}

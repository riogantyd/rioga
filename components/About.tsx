import { about } from '@/data/site';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" title={about.heading}>
      <div className="mt-xl grid gap-xxl lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-section">
        <div className="max-w-prose space-y-md text-prose text-charcoal">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="space-y-lg border-t border-hairline pt-xl lg:border-l lg:border-t-0 lg:pl-xxl lg:pt-0">
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt className="label-upper">{f.label}</dt>
              <dd className="mt-xxs text-sm text-charcoal">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

import { approach } from '@/data/site';
import { Section } from './Section';

export function Approach() {
  return (
    <Section id="approach" title={approach.heading} intro={approach.subtext} soft>
      <ol className="mt-xxl grid gap-xl sm:grid-cols-2 lg:grid-cols-4">
        {approach.steps.map((step, i) => (
          <li key={step.title} className="border-t-2 border-ink pt-lg">
            <p aria-hidden className="font-display text-h3 text-accent-text">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-xs text-h4 text-ink"><span className="sr-only">Step {i + 1}: </span>{step.title}</h3>
            <p className="mt-xs text-md text-slate">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

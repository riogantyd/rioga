import { approach } from '@/data/site';
import { Section } from './Section';

export function Approach() {
  return (
    <Section id="approach" title={approach.heading} intro={approach.subtext} soft>
      <ol className="mt-xxl grid gap-xl sm:grid-cols-2 lg:grid-cols-4">
        {approach.steps.map((step, i) => (
          <li key={step.title} className="rounded-lg border border-hairline bg-canvas p-xl">
            <p className="text-sm text-steel">Step {i + 1}</p>
            <h3 className="mt-xxs text-h4 text-ink">{step.title}</h3>
            <p className="mt-xs text-md text-slate">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

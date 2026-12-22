import { caseStudies } from '@/data/caseStudies';
import { portfolioIntro } from '@/data/site';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

// One column on phones, two from 640px.
export function CaseStudyGrid() {
  return (
    <Section id="work" title={portfolioIntro.heading} intro={portfolioIntro.subtext}>
      <ul className="mt-xl grid gap-lg sm:grid-cols-2 md:mt-xxl md:gap-xl">
        {caseStudies.map((c) => (
          <ProjectCard key={c.slug} c={c} />
        ))}
      </ul>
    </Section>
  );
}

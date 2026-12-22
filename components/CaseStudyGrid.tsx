import { caseStudies } from '@/data/caseStudies';
import { portfolioIntro } from '@/data/site';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

// Two columns at every size: compact tiles on phones, full cards from 640px.
export function CaseStudyGrid() {
  return (
    <Section id="work" title={portfolioIntro.heading} intro={portfolioIntro.subtext}>
      <ul className="mt-lg grid grid-cols-2 gap-x-md gap-y-xl sm:gap-lg md:mt-xxl md:gap-xl">
        {caseStudies.map((c) => (
          <ProjectCard key={c.slug} c={c} />
        ))}
      </ul>
    </Section>
  );
}

import { Hero } from '@/components/Hero';
import { CaseStudyGrid } from '@/components/CaseStudyGrid';
import { Paths } from '@/components/Paths';
import { About } from '@/components/About';
import { Approach } from '@/components/Approach';
import { Services } from '@/components/Services';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';

// Order from PORTFOLIO_BRIEF.md section 6; About sits after the two paths so the nav's About link has a target.
export default function Home() {
  return (
    <>
      <Hero />
      <CaseStudyGrid />
      <Paths />
      <About />
      <Approach />
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
}

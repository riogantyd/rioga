import { Hero } from '@/components/Hero';
import { CaseStudyGrid } from '@/components/CaseStudyGrid';
import { Paths } from '@/components/Paths';
import { About } from '@/components/About';
import { Approach } from '@/components/Approach';
import { Services } from '@/components/Services';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { about, hero, profile } from '@/data/site';

// openGraph here replaces the layout's whole object, so it repeats type, site name and locale.
export const metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: profile.name,
    locale: 'en_US',
    title: `${profile.name}, ${profile.role}`,
    description: hero.headline + ' ' + hero.subtitle,
    images: [{ url: '/images/og/home.png', width: 1200, height: 630, alt: hero.headline }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/home.png'] },
};

// Structured data for search engines (schema.org Person), built only from facts already on the page.
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  image: new URL(profile.heroPhoto, profile.siteUrl).href,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin],
  address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universitas Gadjah Mada' },
  description: about.paragraphs[0],
};

// Order from PORTFOLIO_BRIEF.md section 6; About sits after the two paths so the nav's About link has a target.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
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

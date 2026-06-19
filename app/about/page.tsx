import type { Metadata } from 'next';
import { getBreadcrumbSchema } from '@/lib/schema';
import AboutHero from '@/components/about/AboutHero';
import VisionMission from '@/components/about/VisionMission';
import CoreValues from '@/components/about/CoreValues';
import Certifications from '@/components/about/Certifications';
import AboutCTA from '@/components/about/AboutCTA';

export const metadata: Metadata = {
  title: 'About Us | Sound Safari Academy — Online Kids Language Academy',
  description:
    'Learn about Sound Safari Academy — our vision, mission, and core values. Guided by the tiger mascot, serving Coimbatore and global families live online.',
  alternates: { canonical: 'https://soundsafariacademy.com/about' },
};

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'About Us', item: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <AboutHero />
      <VisionMission />
      <CoreValues />
      <Certifications />
      <AboutCTA />
    </>
  );
}

import type { Metadata } from 'next';
import HeroBanner from '@/components/home/HeroBanner';
import TrustStrip from '@/components/home/TrustStrip';
import ProgramsGrid from '@/components/home/ProgramsGrid';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import OurMethod from '@/components/home/OurMethod';
import Testimonials from '@/components/home/Testimonials';
import RecentBlogs from '@/components/home/RecentBlogs';
import FAQSection from '@/components/home/FAQSection';
import BottomCTA from '@/components/home/BottomCTA';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getFAQPageSchema } from '@/lib/schema';

export const revalidate = 3600; // ISR: Revalidate every hour

export const metadata: Metadata = {
  title: 'Online Phonics, Spelling & Public Speaking Classes for Kids',
  description:
    'Transform your child into a fluent reader and confident speaker. Live online classes via Google Meet for ages 5–15. Book your FREE 1-on-1 placement session today!',
  alternates: { canonical: 'https://soundsafariacademy.com' },
  openGraph: { url: 'https://soundsafariacademy.com' },
};

export default function Home() {
  const faqData = [
    {
      question: "What age group is Sound Safari Academy for?",
      answer: "Sound Safari Academy is carefully designed for children aged 5 to 15. We assess each child's current development level and assign them to the most suitable class level so they can grow at their own comfortable pace.",
    },
    {
      question: "How does the free placement session work?",
      answer: "It is a live, 1-on-1 Google Meet session lasting 15 minutes. Our expert safari coach plays light language games, shows reading cards, or asks speaking prompts to assess your child's phonics, spelling, and public speaking foundations. It's completely stress-free!",
    },
    {
      question: "What platform are the classes conducted on?",
      answer: "All our sessions are conducted live online via Google Meet. You will receive a calendar link and email reminders before each session. No complex software downloads are necessary.",
    },
    {
      question: "How long are the sessions?",
      answer: "Each daily Google Meet session is 45 minutes to 1 hour long. This duration is scientifically designed to match the maximum focused attention span for children aged 5 to 15 while maintaining high engagement.",
    },
    {
      question: "Can my child switch between courses?",
      answer: "Yes! If your child starts with Phonics Reading and masters the level, they can easily transition to Spelling Rules or Public Speaking. Our coaches will advise you during standard check-ins.",
    },
    {
      question: "What if my child misses a session?",
      answer: "We offer flexible scheduling. If you notify us at least 24 hours in advance of a conflict, we will gladly reschedule the class for another time at no extra charge.",
    },
    {
      question: "How are levels determined?",
      answer: "Levels are assigned by our coaches immediately following the free placement evaluation. We measure their phoneme decoding speed, letter recognition, vocabulary, and narrative public speaking comfort.",
    },
    {
      question: "Is there a trial period?",
      answer: "The initial evaluation and introduction meeting are 100% free with no commitment. Once you decide to proceed, you can select one of our class packages.",
    },
  ];

  const faqSchema = getFAQPageSchema(faqData);

  return (
    <>
      {/* FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Banner Section */}
      <HeroBanner />

      {/* Trust Strip */}
      <TrustStrip />

      {/* Programs Grid Section */}
      <SectionWrapper id="programs-section" ariaLabelledby="programs-heading">
        <ProgramsGrid />
      </SectionWrapper>

      {/* Why Choose Us Section */}
      <SectionWrapper id="why-choose-us-section" ariaLabelledby="why-choose-us-heading">
        <WhyChooseUs />
      </SectionWrapper>

      {/* Our Method Section */}
      <SectionWrapper id="our-method-section" ariaLabelledby="our-method-heading">
        <OurMethod />
      </SectionWrapper>

      {/* Testimonials Section */}
      <SectionWrapper id="testimonials-section" ariaLabelledby="testimonials-heading">
        <Testimonials />
      </SectionWrapper>

      {/* Recent Blogs Section */}
      <SectionWrapper id="blog-section" ariaLabelledby="blog-heading">
        <RecentBlogs />
      </SectionWrapper>

      {/* FAQ Section */}
      <SectionWrapper id="faq-section" ariaLabelledby="faq-heading">
        <FAQSection />
      </SectionWrapper>

      {/* Bottom CTA Form */}
      <BottomCTA />
    </>
  );
}

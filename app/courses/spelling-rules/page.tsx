import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import MascotImage from '@/components/common/MascotImage';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getBreadcrumbSchema, getCourseSchemaFull } from '@/lib/schema';
import { Calendar, Clock, Monitor, UserCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Level 2 – Spelling Rules | Sound Safari Academy',
  description:
    'Master 20 essential spelling rules with Level 2: Spelling Rules. Live daily Google Meet classes for small groups (5-10 kids) aged 5–15. 8-month program.',
  alternates: { canonical: 'https://soundsafariacademy.com/courses/spelling-rules' },
};

export default function SpellingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Courses', item: '/courses' },
    { name: 'Spelling Rules', item: '/courses/spelling-rules' },
  ]);

  const courseSchema = getCourseSchemaFull(
    'Level 2 – Spelling Rules | Sound Safari Academy',
    'An 8-month daily spelling rules course for kids aged 5–15 covering 20 spelling rules, syllable patterns, and spelling confidence.',
    ['Master 20 Spelling Rules', 'Spelling Accuracy', 'Word Formation & Reading'],
    'Intermediate',
    'Children aged 5–15'
  );

  const keyPillars = [
    {
      title: 'Master 20 Essential Spelling Rules',
      description: 'Systematically learn the core rules of spelling (such as silent e, doubling consonants, and prefix combinations) so kids spell correctly by logic rather than memorization.',
      icon: '✍️',
      color: 'border-brand-green/20 hover:border-brand-green',
      href: '/courses/spelling-rules/rules-mastery',
    },
    {
      title: 'Improve Spelling Accuracy',
      description: 'Strengthen written language skills, eliminate common errors (like b/d reversals or double vowel confusion), and build accurate writing habits.',
      icon: '🎯',
      color: 'border-brand-navy/20 hover:border-brand-navy',
      href: '/courses/spelling-rules/spelling-accuracy',
    },
    {
      title: 'Build Reading & Word Formation Confidence',
      description: 'Connect spelling rules to vocabulary. Help kids break down long words into syllables, write multi-syllable terms, and improve overall reading confidence.',
      icon: '🧠',
      color: 'border-brand-orange/20 hover:border-brand-orange',
      href: '/courses/spelling-rules/word-formation',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-b from-brand-green/15 to-brand-bg py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left pr-0 lg:pr-8">
              <div className="flex justify-center lg:justify-start gap-2 text-xs text-gray-500 font-semibold font-inter">
                <Link href="/" className="hover:text-brand-orange">Home</Link>
                <span>/</span>
                <Link href="/courses" className="hover:text-brand-orange">Courses</Link>
                <span>/</span>
                <span className="text-brand-green font-semibold">Spelling Rules</span>
              </div>
              <h1 className="font-sniglet font-bold text-4xl sm:text-5xl text-brand-green leading-tight">
                Level 2: <span className="text-highlight-green">Spelling Rules</span> Classes for Kids 🦒
              </h1>
              <p className="font-inter text-gray-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Unlock spelling success without memorizing lists! Guided by **Gracie the Giraffe**, our Spelling Rules course teaches kids the logic and spelling patterns of English.
              </p>
            </div>

            {/* Right (inline for mobile/tablet only) */}
            <div className="lg:hidden col-span-1 flex justify-center mt-6">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-green/10 rounded-full blur-2xl" />
                <Image
                  src="/mascots/girafee_hero.png"
                  alt="Gracie the giraffe with spelling blocks — Sound Safari Academy Level 2 Spelling Rules mascot"
                  width={320}
                  height={320}
                  priority
                  className="relative z-10 filter drop-shadow-lg object-contain w-[280px] h-auto"
                />
              </div>
            </div>

            {/* Spacer for desktop grid */}
            <div className="hidden lg:block lg:col-span-5" />
          </div>
        </div>

        {/* Desktop Absolute Gracie mascot - coming from the right screen edge */}
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-green/5 rounded-full blur-3xl" />
            <Image
              src="/mascots/girafee_hero.png"
              alt="Gracie the giraffe with spelling blocks — Sound Safari Academy Level 2 Spelling Rules mascot"
              width={540}
              height={540}
              priority
              className="relative z-10 filter drop-shadow-md object-contain translate-x-12 translate-y-2"
            />
          </div>
        </div>
      </section>

      {/* Program Details Strip */}
      <SectionWrapper className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3 p-4 bg-brand-bg/50 hover:bg-white rounded-2xl border border-gray-100 hover:border-transparent shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-default">
              <Clock className="w-6 h-6 text-brand-navy shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400 font-inter uppercase font-semibold">Duration</p>
                <p className="font-sniglet font-bold text-brand-navy text-sm sm:text-base">8-Month Course</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-brand-bg/50 hover:bg-white rounded-2xl border border-gray-100 hover:border-transparent shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-default">
              <Calendar className="w-6 h-6 text-brand-green shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400 font-inter uppercase font-semibold">Schedule</p>
                <p className="font-sniglet font-bold text-brand-green text-sm sm:text-base">Daily Live Classes</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-brand-bg/50 hover:bg-white rounded-2xl border border-gray-100 hover:border-transparent shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-default">
              <Monitor className="w-6 h-6 text-brand-orange shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400 font-inter uppercase font-semibold">Format</p>
                <p className="font-sniglet font-bold text-brand-orange text-sm sm:text-base">GMeet (45m–1hr)</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-brand-bg/50 hover:bg-white rounded-2xl border border-gray-100 hover:border-transparent shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-default">
              <UserCheck className="w-6 h-6 text-brand-gold shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400 font-inter uppercase font-semibold">Target Age</p>
                <p className="font-sniglet font-bold text-brand-gold text-sm sm:text-base">Ages 5 – 15 Years</p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* What is & Why Needed Section */}
      <SectionWrapper className="py-16 bg-brand-green border-b border-brand-green/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Left Box: What is */}
            <div className="bg-brand-orange border border-transparent rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-default">
              <div>
                <h2 className="font-sniglet font-bold text-2xl text-white flex items-center gap-2 mb-3">
                  ❓ What are Spelling Rules?
                </h2>
                <p className="font-inter text-white/90 text-sm sm:text-base leading-relaxed">
                  Spelling Rules teach children the underlying structures and logic of the English language. Rather than memorizing long lists of random words by rote, children learn the &quot;why&quot; behind spelling, such as when to double a consonant, drop a silent letter, or add prefixes/suffixes correctly.
                </p>
              </div>
            </div>

            {/* Right Box: Why is it Needed */}
            <div className="bg-[#FF2D2D] border border-transparent rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-default">
              <div>
                <h2 className="font-sniglet font-bold text-2xl text-white flex items-center gap-2 mb-3">
                  🚀 Why are Spelling Rules Needed?
                </h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 font-inter text-sm text-white/90 leading-relaxed">
                    <span className="text-brand-gold font-bold mt-0.5">•</span>
                    <span><strong>Decodes 85% of English:</strong> Most English words follow predictable spelling rules. Learning these rules gives children a universal key to writing.</span>
                  </li>
                  <li className="flex items-start gap-2 font-inter text-sm text-white/90 leading-relaxed">
                    <span className="text-brand-gold font-bold mt-0.5">•</span>
                    <span><strong>Eliminates reversals:</strong> Helps fix common issues like b/d and p/q confusion, double vowel mix-ups, and missing letters.</span>
                  </li>
                  <li className="flex items-start gap-2 font-inter text-sm text-white/90 leading-relaxed">
                    <span className="text-brand-gold font-bold mt-0.5">•</span>
                    <span><strong>Boosts Writing Speed:</strong> When children know spelling structures, they write freely without getting frustrated by spelling doubts.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Pillars Section */}
      <SectionWrapper className="relative py-20 bg-white overflow-hidden">
        {/* Peeking Giraffe Mascot - coming from the left outer screen */}
        <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-10">
          <MascotImage
            src="/mascots/Giraffe Nodding.lottie"
            alt="Gracie the Giraffe nodding"
            width={180}
            height={260}
            animation="none"
            className="-translate-x-[20%] transform-gpu"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-sniglet font-bold text-3xl text-brand-green mb-3">
              What we learn in this course
            </h2>
            <p className="font-inter text-gray-600 text-sm sm:text-base">
              A comprehensive 8-month course focusing on rules and structures rather than visual rote lists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {keyPillars.map((pillar, index) => (
              <div
                key={index}
                className={`bg-[#FDFBF5] border-2 ${pillar.color} rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]`}
              >
                <div>
                  <div className="text-4xl mb-4">{pillar.icon}</div>
                  <h3 className="font-sniglet font-bold text-xl text-brand-navy mb-3">
                    {pillar.title}
                  </h3>
                  <p className="font-inter text-gray-600 text-sm leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-200/60 mt-auto flex items-center justify-between gap-4">
                  <Link
                    href={pillar.href}
                    className="font-inter font-semibold text-xs text-brand-green hover:text-brand-orange hover:underline transition"
                  >
                    View More →
                  </Link>

                  <Link
                    href={`/contact?course=spelling-rules`}
                    className="bg-brand-green text-white font-inter font-semibold text-xs py-2 px-4 rounded-xl hover:bg-brand-green/95 hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 shadow-sm inline-block"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Assessment Callout */}
          <div className="mt-16 bg-brand-gold/15 border-2 border-brand-gold/40 rounded-3xl p-6 md:p-8 text-center max-w-3xl mx-auto space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] cursor-default">
            <h3 className="font-sniglet font-bold text-xl text-brand-navy">Ready to start Level 2?</h3>
            <p className="font-inter text-gray-650 text-sm max-w-xl mx-auto leading-relaxed">
              Book our free 1-on-1 spelling assessment. Our certified coaches will spend 15 minutes evaluating your child and suggest the best customization options.
            </p>
            <div>
              <Link
                href="/contact?course=spelling-rules"
                className="inline-block bg-brand-navy text-white font-inter font-semibold text-sm px-6 py-3 rounded-xl hover:bg-brand-navy/90 hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 shadow-md"
              >
                Book a Free Evaluation Session 🦒
              </Link>
            </div>
          </div>

        </div>
      </SectionWrapper>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import MascotImage from '@/components/common/MascotImage';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getBreadcrumbSchema, getCourseSchemaFull } from '@/lib/schema';
import { Calendar, Clock, Monitor, UserCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Level 3 – Public Speaking | Sound Safari Academy',
  description:
    'Develop confident speaking, grammar, and advanced reading with Level 3: Public Speaking. Live daily Google Meet classes for small groups (5-10 kids) aged 5–15. 8-month program.',
  alternates: { canonical: 'https://soundsafariacademy.com/courses/public-speaking' },
};

export default function PublicSpeakingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Courses', item: '/courses' },
    { name: 'Public Speaking', item: '/courses/public-speaking' },
  ]);

  const courseSchema = getCourseSchemaFull(
    'Level 3 – Public Speaking | Sound Safari Academy',
    'An 8-month daily public speaking course for kids aged 5–15 covering confident communication, vocal delivery, grammar, and comprehension.',
    ['Confident Speaking Skills', 'Grammar & Communication', 'Advanced Reading & Comprehension'],
    'Advanced',
    'Children aged 5–15'
  );

  const keyPillars = [
    {
      title: 'Develop Confident Speaking Skills',
      description: 'Conquer stage fear, master voice projection, practice steady eye contact, and learn expressive hand gestures and posture for public presentations.',
      icon: '🎤',
      color: 'border-brand-orange/20 hover:border-brand-orange',
      href: '/courses/public-speaking/speaking-confidence',
    },
    {
      title: 'Improve Grammar & Communication',
      description: 'Strengthen verbal grammar, master sentence structures, and build coherent narratives with hooks, body points, and conclusions for clear communication.',
      icon: '🗣️',
      color: 'border-brand-navy/20 hover:border-brand-navy',
      href: '/courses/public-speaking/grammar-communication',
    },
    {
      title: 'Enhance Advanced Reading & Comprehension',
      description: 'Learn to read advanced texts with emotional expression, comprehend complex themes rapidly, and speak impromptu (extempore) on various topics.',
      icon: '📖',
      color: 'border-brand-green/20 hover:border-brand-green',
      href: '/courses/public-speaking/reading-comprehension',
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
      <section className="relative bg-gradient-to-b from-brand-orange/15 to-brand-bg py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left pr-0 lg:pr-8">
              <div className="flex justify-center lg:justify-start gap-2 text-xs text-gray-500 font-semibold font-inter">
                <Link href="/" className="hover:text-brand-orange">Home</Link>
                <span>/</span>
                <Link href="/courses" className="hover:text-brand-orange">Courses</Link>
                <span>/</span>
                <span className="text-brand-orange font-semibold">Public Speaking</span>
              </div>
              <h1 className="font-sniglet font-bold text-4xl sm:text-5xl text-brand-orange leading-tight">
                Level 3: <span className="text-highlight-orange">Public Speaking</span> Classes for Kids 🎤
              </h1>
              <p className="font-inter text-gray-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Unlock your child&apos;s inner leader! Guided by **Milo the Monkey**, our Public Speaking course uses fun storytelling quests to help kids speak up, project their voice, and lead conversations with poise.
              </p>
            </div>

            {/* Right (inline for mobile/tablet only) */}
            <div className="lg:hidden col-span-1 flex justify-center mt-6">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-orange/10 rounded-full blur-2xl" />
                <Image
                  src="/mascots/monkey_hero.png"
                  alt="Milo the monkey hanging from a tree branch — Sound Safari Academy Level 3 Public Speaking mascot"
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

        {/* Desktop Absolute Milo mascot - coming from the right screen edge */}
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-orange/5 rounded-full blur-3xl" />
            <Image
              src="/mascots/monkey_hero.png"
              alt="Milo the monkey hanging from a tree branch — Sound Safari Academy Level 3 Public Speaking mascot"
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
      <SectionWrapper className="py-16 bg-brand-orange border-b border-brand-orange/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Left Box: What is */}
            <div className="bg-brand-navy border border-transparent rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-default">
              <div>
                <h2 className="font-sniglet font-bold text-2xl text-white flex items-center gap-2 mb-3">
                  ❓ What is Public Speaking?
                </h2>
                <p className="font-inter text-white/90 text-sm sm:text-base leading-relaxed">
                  Public Speaking is the practice and skill of organizing thoughts and presenting them verbally with clarity, correct posture, voice modulation, and expressiveness to an audience. It empowers children to communicate ideas with confidence and influence.
                </p>
              </div>
            </div>

            {/* Right Box: Why is it Needed */}
            <div className="bg-[#FF2D2D] border border-transparent rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-default">
              <div>
                <h2 className="font-sniglet font-bold text-2xl text-white flex items-center gap-2 mb-3">
                  🚀 Why is Public Speaking Needed?
                </h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 font-inter text-sm text-white/90 leading-relaxed">
                    <span className="text-brand-gold font-bold mt-0.5">•</span>
                    <span><strong>Conquers Stage Fright:</strong> 75% of people experience anxiety when speaking. Overcoming this early prevents lifetime speaking fears and freezes.</span>
                  </li>
                  <li className="flex items-start gap-2 font-inter text-sm text-white/90 leading-relaxed">
                    <span className="text-brand-gold font-bold mt-0.5">•</span>
                    <span><strong>Improves Class Communication:</strong> Helps kids express ideas clearly in school presentations, group projects, and social circles.</span>
                  </li>
                  <li className="flex items-start gap-2 font-inter text-sm text-white/90 leading-relaxed">
                    <span className="text-brand-gold font-bold mt-0.5">•</span>
                    <span><strong>Develops Leadership Skills:</strong> Teaches children how to persuade, narrate engaging stories, and think on their feet under pressure.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Pillars Section */}
      <SectionWrapper className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Hanging Monkey Animation */}
          <div className="absolute -top-24 right-4 lg:right-8 z-10 pointer-events-none hidden md:block">
            <MascotImage
              src="/mascots/Hanging Monkey.lottie"
              alt="Milo the Monkey hanging from a branch"
              width={160}
              height={260}
            />
          </div>

          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-sniglet font-bold text-3xl text-brand-orange mb-3">
              What we learn in this course
            </h2>
            <p className="font-inter text-gray-600 text-sm sm:text-base">
              A comprehensive 8-month course focusing on stage confidence, grammar, and eloquent spoken structures.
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
                    className="font-inter font-semibold text-xs text-brand-orange hover:text-brand-navy hover:underline transition"
                  >
                    View More →
                  </Link>

                  <Link
                    href={`/contact?course=public-speaking`}
                    className="bg-brand-orange text-white font-inter font-semibold text-xs py-2 px-4 rounded-xl hover:bg-brand-orange/95 hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 shadow-sm inline-block"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Assessment Callout */}
          <div className="mt-16 bg-brand-gold/15 border-2 border-brand-gold/40 rounded-3xl p-6 md:p-8 text-center max-w-3xl mx-auto space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] cursor-default">
            <h3 className="font-sniglet font-bold text-xl text-brand-navy">Ready to start Level 3?</h3>
            <p className="font-inter text-gray-650 text-sm max-w-xl mx-auto leading-relaxed">
              Book our free 1-on-1 speech assessment. Our certified coaches will spend 15 minutes evaluating your child and suggest the best customization options.
            </p>
            <div>
              <Link
                href="/contact?course=public-speaking"
                className="inline-block bg-brand-navy text-white font-inter font-semibold text-sm px-6 py-3 rounded-xl hover:bg-brand-navy/90 hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 shadow-md"
              >
                Book a Free Evaluation Session 🎤
              </Link>
            </div>
          </div>

        </div>
      </SectionWrapper>
    </>
  );
}

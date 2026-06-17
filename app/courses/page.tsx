import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import MascotImage from '@/components/common/MascotImage';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Our Levels | Phonics Foundation, Spelling Rules & Public Speaking',
  description:
    'Three expert-designed live coaching levels for kids aged 5–15: Phonics Foundation, Spelling Rules, and Public Speaking. Daily classes via Google Meet.',
  alternates: { canonical: 'https://soundsafariacademy.com/courses' },
};

export default function CoursesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Courses', item: '/courses' },
  ]);

  const courses = [
    {
      title: 'Phonics Foundation',
      badge: 'Level 1',
      description: 'Learn letter sounds and blending. Read words and sentences with growing fluency. Improve pronunciation and build absolute reading confidence through live small-group coaching (5-10 kids).',
      bullets: [
        'Learn letter sounds and blending',
        'Read words and sentences',
        'Improve pronunciation and reading fluency',
      ],
      icon: '/mascots/elephant_live.mp4',
      alt: 'Ellie the Elephant — Phonics Foundation mascot',
      href: '/courses/phonics-reading',
      color: 'text-brand-navy',
      badgeBg: 'bg-brand-navy/15 text-brand-navy',
      borderHover: 'hover:border-brand-navy',
      iconClass: 'scale-[1.1] transform-gpu',
    },
    {
      title: 'Spelling Rules',
      badge: 'Level 2',
      description: 'Master 20 essential spelling rules without boring rote memorisation. Build confidence in reading, word formation, and writing accuracy through structured safari adventures.',
      bullets: [
        'Master 20 essential spelling rules',
        'Improve spelling accuracy',
        'Build confidence in reading and word formation',
      ],
      icon: '/mascots/Giraffe Nodding.lottie',
      alt: 'Gracie the Giraffe — Spelling Rules mascot',
      href: '/courses/spelling-rules',
      color: 'text-brand-green',
      badgeBg: 'bg-brand-green/15 text-brand-green',
      borderHover: 'hover:border-brand-green',
      iconClass: 'scale-[1.65] -translate-x-[36px] translate-y-[32px] transform-gpu',
    },
    {
      title: 'Public Speaking',
      badge: 'Level 3',
      description: 'Develop confident speaking skills and overcome stage fright. Improve grammar, communication, and enhance advanced reading and comprehension abilities.',
      bullets: [
        'Develop confident speaking skills',
        'Improve grammar and communication',
        'Enhance advanced reading and comprehension',
      ],
      icon: '/mascots/Hanging Monkey.lottie',
      alt: 'Milo the Monkey — Public Speaking mascot',
      href: '/courses/public-speaking',
      color: 'text-brand-orange',
      badgeBg: 'bg-brand-orange/15 text-brand-orange',
      borderHover: 'hover:border-brand-orange',
      iconClass: 'scale-[1.1] translate-x-[15px] -translate-y-[15px] transform-gpu',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-b from-brand-navy/10 to-brand-bg py-16 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          {/* Tiger Certification Lottie on the left */}
          <div className="absolute left-0 bottom-[-10px] lg:-left-4 xl:left-4 lg:bottom-[-30px] pointer-events-none select-none z-0 opacity-40 lg:opacity-100 transform scale-[0.6] lg:scale-100 origin-bottom-left">
            <MascotImage
              src="/mascots/tiger cub certification.lottie"
              alt="Tiger Certification Mascot"
              width={220}
              height={220}
              animation="none"
            />
          </div>

          {/* Branch coming from the right outer screen */}
          <div className="absolute right-0 lg:-right-8 xl:-right-16 top-[-40px] lg:top-[-80px] pointer-events-none select-none z-0 opacity-40 lg:opacity-100">
            <Image
              src="/mascots/branch.png"
              alt="Jungle branch"
              width={450}
              height={300}
              priority
              className="object-contain w-[200px] lg:w-[400px] xl:w-[480px] h-auto translate-x-[15%] -translate-y-[15%]"
            />
          </div>

          <div className="relative z-10">
            <div className="flex justify-center gap-2 text-xs text-gray-500 font-semibold font-inter">
              <Link href="/" className="hover:text-brand-orange">Home</Link>
              <span>/</span>
              <span className="text-brand-navy">Courses</span>
            </div>
            <h1 className="font-sniglet font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-navy mt-4 px-2">
              Our Learning Levels
            </h1>
            <p className="font-inter text-gray-600 text-sm sm:text-base lg:text-lg max-w-xl mx-auto leading-relaxed mt-3 px-4">
              Sound Safari Academy features 3 progressive levels. All programs are designed for children aged 5–15 and structured as 8-month expeditions with daily live classes.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Cards List */}
      <SectionWrapper className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`bg-[#FDFBF5] border-2 border-gray-100 rounded-3xl p-6 md:p-10 shadow-lg flex flex-col lg:flex-row items-center gap-10 transition-all duration-300 transform hover:shadow-2xl ${course.borderHover}`}
            >
              {/* Mascot visual left */}
              <div className="lg:w-1/4 shrink-0 flex justify-center">
                <div className="relative p-6 bg-white rounded-2xl border border-gray-100 shadow-inner overflow-hidden w-[228px] h-[228px] flex items-center justify-center">
                  <MascotImage
                    src={course.icon}
                    alt={course.alt}
                    width={180}
                    height={180}
                    animation="bounce"
                    className={course.iconClass}
                  />
                </div>
              </div>

              {/* Course details right */}
              <div className="flex-grow space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className={`font-sniglet font-bold text-2xl md:text-3xl ${course.color}`}>
                    {course.title}
                  </h2>
                  <span className={`font-inter font-semibold text-xs px-3 py-1 rounded-full ${course.badgeBg}`}>
                    {course.badge}
                  </span>
                </div>

                {/* Specs strip */}
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-gray-500 font-inter">
                  <span className="bg-gray-100 px-3 py-1.5 rounded-lg">👦 Ages 5 – 15</span>
                  <span className="bg-gray-100 px-3 py-1.5 rounded-lg">📅 8 Months</span>
                  <span className="bg-gray-100 px-3 py-1.5 rounded-lg">💻 Daily GMeet (45m – 1hr)</span>
                </div>

                <p className="font-inter text-gray-600 text-sm md:text-base leading-relaxed">
                  {course.description}
                </p>

                {/* Bullet list */}
                <ul className="space-y-2">
                  {course.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-2 font-inter text-sm text-gray-700">
                      <span className="text-brand-orange font-bold text-base leading-none">✓</span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Action CTA */}
                <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-4 items-center justify-between">
                  <Link
                    href={course.href}
                    className={`font-inter font-semibold text-base hover:underline ${course.color} flex items-center gap-1`}
                  >
                    Explore Level Details <span className="text-sm">→</span>
                  </Link>

                  <Link
                    href={`/contact?course=${course.href.split('/').pop()}`}
                    className="bg-brand-navy text-white font-inter font-semibold text-sm px-6 py-2.5 rounded-xl hover:bg-brand-navy/95 transition shadow-sm"
                  >
                    Book Free Assessment
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}

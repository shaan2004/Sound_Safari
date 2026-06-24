import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import MascotImage from '@/components/common/MascotImage';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getBreadcrumbSchema, getCourseSchemaFull } from '@/lib/schema';
import { Calendar, Clock, Monitor, UserCheck, BookOpen, HelpCircle, TrendingUp, ArrowLeft } from 'lucide-react';
import { coursesData } from '@/lib/data/coursesData';
import { subCoursesData } from '@/lib/data/subCoursesData';

export async function generateStaticParams() {
  const paths: { slug: string[] }[] = [];

  // Parent course paths
  Object.keys(coursesData).forEach((parentSlug) => {
    paths.push({ slug: [parentSlug] });
  });

  // Sub-course (module) paths
  Object.keys(subCoursesData).forEach((parentSlug) => {
    Object.keys(subCoursesData[parentSlug]).forEach((subSlug) => {
      paths.push({ slug: [parentSlug, subSlug] });
    });
  });

  return paths;
}

export async function generateMetadata({ params }: { params: { slug: string[] } }): Promise<Metadata> {
  const slugArray = params.slug;
  if (!slugArray || slugArray.length === 0) return {};

  const parentSlug = slugArray[0];

  if (slugArray.length === 1) {
    const course = coursesData[parentSlug];
    if (!course) return {};

    return {
      title: course.metadata.title,
      description: course.metadata.description,
      alternates: { canonical: `https://soundsafariacademy.com/courses/${parentSlug}` },
    };
  } else if (slugArray.length === 2) {
    const subSlug = slugArray[1];
    const subCourse = subCoursesData[parentSlug]?.[subSlug];
    if (!subCourse) return {};

    return {
      title: subCourse.metadata.title,
      description: subCourse.metadata.description,
      alternates: { canonical: `https://soundsafariacademy.com/courses/${parentSlug}/${subSlug}` },
    };
  }

  return {};
}

export default function CoursePage({ params }: { params: { slug: string[] } }) {
  const slugArray = params.slug;
  if (!slugArray || slugArray.length === 0) {
    notFound();
  }

  const parentSlug = slugArray[0];

  // 1. Parent Course Route (/courses/[slug])
  if (slugArray.length === 1) {
    const course = coursesData[parentSlug];
    if (!course) {
      notFound();
    }

    const breadcrumbSchema = getBreadcrumbSchema([
      { name: 'Home', item: '/' },
      { name: 'Courses', item: '/courses' },
      { name: course.hero.highlightText, item: `/courses/${parentSlug}` },
    ]);

    const courseSchema = getCourseSchemaFull(
      course.schema.name,
      course.schema.description,
      course.schema.topics,
      course.schema.level,
      course.schema.audience
    );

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
        <section className={`relative bg-gradient-to-b ${course.hero.bgGradientFrom} to-brand-bg py-16 overflow-hidden`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left pr-0 lg:pr-8">
                <div className="flex justify-center lg:justify-start gap-2 text-xs text-gray-500 font-semibold font-inter">
                  <Link href="/" className="hover:text-brand-orange">Home</Link>
                  <span>/</span>
                  <Link href="/courses" className="hover:text-brand-orange">Courses</Link>
                  <span>/</span>
                  <span className={`${course.hero.themeColor} font-semibold`}>{course.hero.highlightText}</span>
                </div>
                <h1 className={`font-sniglet font-bold text-4xl sm:text-5xl ${course.hero.themeColor} leading-tight`}>
                  {course.hero.levelText} <span className={course.hero.highlightColor}>{course.hero.highlightText}</span> {course.hero.suffixText}
                </h1>
                <p className="font-inter text-gray-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                   dangerouslySetInnerHTML={{ __html: course.hero.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
                />
              </div>

              {/* Right (inline for mobile/tablet only) */}
              <div className="lg:hidden col-span-1 flex justify-center mt-6">
                <div className="relative">
                  <div className={`absolute inset-0 ${course.hero.bgGradientFrom.replace('from-', 'bg-').replace('/15', '/10')} rounded-full blur-2xl`} />
                  <Image
                    src={course.hero.mascotSrc}
                    alt={course.hero.mascotAlt}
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

          {/* Desktop Absolute mascot - coming from the right screen edge */}
          <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
            <div className="relative">
              <div className={`absolute inset-0 ${course.hero.bgGradientFrom.replace('from-', 'bg-').replace('/15', '/5')} rounded-full blur-3xl`} />
              <Image
                src={course.hero.mascotSrc}
                alt={course.hero.mascotAlt}
                width={540}
                height={540}
                priority
                className={`relative z-10 filter drop-shadow-md object-contain ${course.hero.mascotStyle}`}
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
                  <p className="font-sniglet font-bold text-brand-navy text-sm sm:text-base">{course.duration || '8-Month Course'}</p>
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
        <SectionWrapper className={`py-16 ${course.hero.themeColor.replace('text-', 'bg-')} border-b border-black/5`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              {/* Left Box: What is */}
              <div className={`${course.whatIs.bgColor} border border-transparent rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-default`}>
                <div>
                  <h2 className={`font-sniglet font-bold text-2xl ${course.whatIs.titleColor} flex items-center gap-2 mb-3`}>
                    {course.whatIs.title}
                  </h2>
                  <p className={`font-inter ${course.whatIs.textColor} text-sm sm:text-base leading-relaxed`}>
                    {course.whatIs.description}
                  </p>
                </div>
              </div>

              {/* Right Box: Why is it Needed */}
              <div className={`${course.whyIsNeeded.bgColor} border border-transparent rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-default`}>
                <div>
                  <h2 className={`font-sniglet font-bold text-2xl ${course.whyIsNeeded.titleColor} flex items-center gap-2 mb-3`}>
                    {course.whyIsNeeded.title}
                  </h2>
                  <ul className="space-y-3">
                    {course.whyIsNeeded.bullets.map((bullet, idx) => (
                      <li key={idx} className={`flex items-start gap-2 font-inter text-sm ${course.whyIsNeeded.textColor} leading-relaxed`}>
                        <span className={`${course.whyIsNeeded.bulletColor} font-bold mt-0.5`}>•</span>
                        <span dangerouslySetInnerHTML={{ __html: `<strong>${bullet.bold}</strong> ${bullet.text}` }} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* Pillars Section */}
        <SectionWrapper className="relative py-20 bg-white overflow-hidden">
          {/* Optional Hanging Mascot */}
          {course.whatWeLearn.hangingMascot && (
            <div className={course.whatWeLearn.hangingMascot.containerClass}>
              <MascotImage
                src={course.whatWeLearn.hangingMascot.src}
                alt={course.whatWeLearn.hangingMascot.alt}
                width={course.whatWeLearn.hangingMascot.width}
                height={course.whatWeLearn.hangingMascot.height}
                animation={course.whatWeLearn.hangingMascot.animation as 'none' | 'bounce' | 'wiggle'}
                className={course.whatWeLearn.hangingMascot.className}
              />
            </div>
          )}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className={`font-sniglet font-bold text-3xl ${course.whatWeLearn.titleColor} mb-3`}>
                {course.whatWeLearn.title}
              </h2>
              <p className="font-inter text-gray-600 text-sm sm:text-base">
                {course.whatWeLearn.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {course.whatWeLearn.pillars.map((pillar, index) => (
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
                      className={`font-inter font-semibold text-xs ${pillar.linkColor} ${pillar.linkHoverColor} hover:underline transition`}
                    >
                      View More →
                    </Link>

                    <Link
                      href={`/contact?course=${course.slug}`}
                      className={`${course.whatWeLearn.btnColor} text-white font-inter font-semibold text-xs py-2 px-4 rounded-xl ${course.whatWeLearn.btnHoverColor} hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 shadow-sm inline-block`}
                    >
                      Enquire Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Crash Course Upsell Widget (Only show if not the crash course itself) */}
            {course.slug !== 'all-in-one-crash-course' && (
              <div className="mt-16 bg-brand-orange/10 border-2 border-brand-orange/30 rounded-3xl p-8 sm:p-10 text-center max-w-4xl mx-auto relative overflow-hidden transition-all duration-300 hover:shadow-lg">
                 <div className="absolute top-0 right-0 bg-brand-orange text-white font-bold font-inter text-[10px] sm:text-xs px-4 py-1.5 rounded-bl-xl uppercase tracking-wider shadow-sm">POPULAR</div>
                 <h3 className="font-sniglet font-bold text-2xl sm:text-3xl text-brand-navy mb-4">Want the ultimate language foundation?</h3>
                 <p className="font-inter text-gray-700 mb-8 max-w-2xl mx-auto text-base sm:text-lg">Don&apos;t just stop at one level. Combine Phonics, Spelling Rules, and Public Speaking into our intensive 8-month Crash Course!</p>
                 <Link href="/courses/all-in-one-crash-course" className="inline-block bg-brand-navy text-white font-inter font-bold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-brand-navy/90 transition-all hover:-translate-y-1">
                   Get all three in one course 🚀
                 </Link>
              </div>
            )}

            {/* Assessment Callout */}
            <div className="mt-12 bg-brand-gold/15 border-2 border-brand-gold/40 rounded-3xl p-6 md:p-8 text-center max-w-3xl mx-auto space-y-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] cursor-default">
              <h3 className="font-sniglet font-bold text-xl text-brand-navy">{course.assessment.title}</h3>
              <p className="font-inter text-gray-650 text-sm max-w-xl mx-auto leading-relaxed">
                {course.assessment.description}
              </p>
              <div>
                <Link
                  href={`/contact?course=${course.slug}`}
                  className="inline-block bg-brand-navy text-white font-inter font-semibold text-sm px-6 py-3 rounded-xl hover:bg-brand-navy/90 hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 shadow-md"
                >
                  {course.assessment.btnText}
                </Link>
              </div>
            </div>

          </div>
        </SectionWrapper>
      </>
    );
  }

  // 2. Sub-course/Module Detail Route (/courses/[slug]/[subslug])
  if (slugArray.length === 2) {
    const subSlug = slugArray[1];
    const parentCourse = coursesData[parentSlug];
    const subCourse = subCoursesData[parentSlug]?.[subSlug];

    if (!parentCourse || !subCourse) {
      notFound();
    }

    const breadcrumbSchema = getBreadcrumbSchema([
      { name: 'Home', item: '/' },
      { name: 'Courses', item: '/courses' },
      { name: parentCourse.hero.highlightText, item: `/courses/${parentSlug}` },
      { name: subCourse.title, item: `/courses/${parentSlug}/${subSlug}` },
    ]);

    const cardBorderColor = parentCourse.whatWeLearn.pillars[0]?.color.split(' ')[0] || 'border-brand-navy/10';
    const iconBgColor = parentCourse.hero.bgGradientFrom.replace('from-', 'bg-').replace('/15', '/10');

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        {/* Hero Section */}
        <section className={`bg-gradient-to-b ${parentCourse.hero.bgGradientFrom} to-brand-bg py-16 overflow-hidden`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col items-center text-center space-y-4">
              <Link
                href={subCourse.parentPath}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${parentCourse.hero.themeColor} hover:text-brand-orange font-inter self-start mb-4 transition-colors`}
              >
                <ArrowLeft className="w-4 h-4" /> Back to {subCourse.level}
              </Link>
              <div className={`w-16 h-16 ${iconBgColor} rounded-2xl flex items-center justify-center text-3xl mb-2 shadow-inner`}>
                {subCourse.icon}
              </div>
              <h1 className={`font-sniglet font-bold text-3xl sm:text-4xl lg:text-5xl ${parentCourse.hero.themeColor} leading-tight`}>
                {subCourse.title}
              </h1>
              <p className="font-inter text-gray-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                {subCourse.level}
              </p>
            </div>
          </div>
        </section>

        {/* Main Details */}
        <SectionWrapper className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`border-2 ${cardBorderColor} rounded-[2rem] p-6 md:p-10 bg-[#FDFBF5] space-y-8 shadow-sm hover:shadow-md transition-all duration-300`}>
              {/* What We Learn */}
              <div className="space-y-3">
                <div className={`flex items-center gap-2 ${parentCourse.hero.themeColor} font-sniglet font-bold text-lg`}>
                  <BookOpen className="w-5 h-5 shrink-0" />
                  <h3>What We Actually Learn:</h3>
                </div>
                <ul className="space-y-2.5 pl-2">
                  {subCourse.whatWeLearn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 font-inter text-sm md:text-base text-gray-600 leading-relaxed">
                      <span className="text-brand-orange font-bold mt-0.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How it helps */}
              <div className="space-y-3">
                <div className={`flex items-center gap-2 ${parentCourse.hero.themeColor} font-sniglet font-bold text-lg`}>
                  <HelpCircle className="w-5 h-5 shrink-0 text-brand-green" />
                  <h3>How it Helps the Kids:</h3>
                </div>
                <p className="font-inter text-sm md:text-base text-gray-650 leading-relaxed pl-2">
                  {subCourse.howItHelps}
                </p>
              </div>

              {/* What it Improves */}
              <div className="space-y-3">
                <div className={`flex items-center gap-2 ${parentCourse.hero.themeColor} font-sniglet font-bold text-lg`}>
                  <TrendingUp className="w-5 h-5 shrink-0 text-brand-orange" />
                  <h3>What it Improves in Your Child:</h3>
                </div>
                <ul className="space-y-2.5 pl-2">
                  {subCourse.improvements.map((imp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 font-inter text-sm md:text-base text-gray-650 leading-relaxed">
                      <span className="text-brand-green font-bold mt-0.5 shrink-0">✓</span>
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-12 text-center">
              <Link
                href={`/contact?course=${parentSlug}`}
                className={`inline-block ${parentCourse.whatWeLearn.btnColor} text-white font-inter font-semibold text-sm px-8 py-4 rounded-xl ${parentCourse.whatWeLearn.btnHoverColor} hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 shadow-md`}
              >
                Book Free Placement Evaluation
              </Link>
            </div>
          </div>
        </SectionWrapper>
      </>
    );
  }

  // Any other slug length gets not found
  notFound();
}

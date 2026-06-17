import type { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/common/SectionWrapper';
import { BookOpen, HelpCircle, TrendingUp, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Spelling Accuracy Details | Sound Safari Academy',
  description: 'Explore the details of Spelling Accuracy in Spelling Rules: what we learn, how it helps your child, and what spelling skills it improves.',
};

export default function SpellingAccuracyPage() {
  const details = {
    title: 'Improve Spelling Accuracy',
    icon: '🎯',
    level: 'Level 2 – Spelling Rules',
    parentPath: '/courses/spelling-rules',
    whatWeLearn: [
      'Fixing letter reversal issues (b/d, p/q confusions) using tactile and visual exercises.',
      'Vowel sound differentiation: short vowels vs. long vowels and how they trigger spelling changes.',
      'Silent letter combinations (e.g., -mb in climb, wr- in write, kn- in knee).',
      'Homophones and near-homophones (there/their/they’re, its/it’s, wear/where) and when to use which.'
    ],
    howItHelps: 'It eliminates repetitive writing errors that lower marks in school tests and exams. Kids build strong self-editing habits and catch their own spelling mistakes.',
    improvements: [
      'Classwork and exam spelling marks.',
      'Correction of common spelling confusions and visual letter mix-ups.',
      'Self-editing speed and mindfulness in school dictations.'
    ]
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-brand-green/15 to-brand-bg py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <Link
              href={details.parentPath}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:text-brand-orange font-inter self-start mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Back to {details.level}
            </Link>
            <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center text-3xl mb-2">
              {details.icon}
            </div>
            <h1 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-green leading-tight">
              {details.title}
            </h1>
            <p className="font-inter text-gray-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
              {details.level} • Module 2
            </p>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <SectionWrapper className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-2 border-brand-green/5 rounded-3xl p-6 md:p-10 bg-[#FDFBF5] space-y-8">
            {/* What We Learn */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-brand-navy font-sniglet font-bold text-lg">
                <BookOpen className="w-5 h-5 text-brand-green" />
                <h3>What We Actually Learn:</h3>
              </div>
              <ul className="space-y-2 pl-2">
                {details.whatWeLearn.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 font-inter text-sm text-gray-600 leading-relaxed">
                    <span className="text-brand-orange font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How it helps */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-brand-navy font-sniglet font-bold text-lg">
                <HelpCircle className="w-5 h-5 text-brand-navy" />
                <h3>How it Helps the Kids:</h3>
              </div>
              <p className="font-inter text-sm text-gray-600 leading-relaxed pl-2">
                {details.howItHelps}
              </p>
            </div>

            {/* What it Improves */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-brand-navy font-sniglet font-bold text-lg">
                <TrendingUp className="w-5 h-5 text-brand-orange" />
                <h3>What it Improves in Your Child:</h3>
              </div>
              <ul className="space-y-2 pl-2">
                {details.improvements.map((imp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 font-inter text-sm text-gray-600 leading-relaxed">
                    <span className="text-brand-green font-bold mt-0.5">✓</span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12 text-center">
            <Link
              href="/contact?course=spelling-rules"
              className="inline-block bg-brand-green text-white font-inter font-semibold text-sm px-8 py-3 rounded-full hover:bg-brand-green/90 transition shadow-md"
            >
              Book Free Placement Evaluation
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}

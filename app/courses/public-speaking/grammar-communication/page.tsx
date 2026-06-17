import type { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/common/SectionWrapper';
import { BookOpen, HelpCircle, TrendingUp, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Grammar & Communication Details | Sound Safari Academy',
  description: 'Explore the details of Grammar & Communication in Public Speaking: what we learn, how it helps your child, and what communication skills it improves.',
};

export default function GrammarCommunicationPage() {
  const details = {
    title: 'Improve Grammar & Communication',
    icon: '🗣️',
    level: 'Level 3 – Public Speaking',
    parentPath: '/courses/public-speaking',
    whatWeLearn: [
      'The "Hook-Body-Conclusion" speech framework: organizing spoken thoughts systematically.',
      'Active verbal grammar: correcting tense mistakes, subject-verb agreement, and building clear sentences.',
      'Speech script outline: writing and structuring main talking points.',
      'Narrative storytelling: practicing tone changes, pauses, and expression to keep the audience hooked.'
    ],
    howItHelps: 'It teaches kids to organize their thoughts logically before speaking. Instead of stammering or losing their train of thought, they communicate ideas cleanly and with focus.',
    improvements: [
      'Verbal grammar correctness in speech.',
      'Logical message structuring and presentation flow.',
      'Audience engagement and message clarity.'
    ]
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-brand-orange/15 to-brand-bg py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <Link
              href={details.parentPath}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:text-brand-navy font-inter self-start mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Back to {details.level}
            </Link>
            <div className="w-16 h-16 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-3xl mb-2">
              {details.icon}
            </div>
            <h1 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-orange leading-tight">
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
          <div className="border-2 border-brand-orange/5 rounded-3xl p-6 md:p-10 bg-[#FDFBF5] space-y-8">
            {/* What We Learn */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-brand-navy font-sniglet font-bold text-lg">
                <BookOpen className="w-5 h-5 text-brand-orange" />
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
                <HelpCircle className="w-5 h-5 text-brand-green" />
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
              href="/contact?course=public-speaking"
              className="inline-block bg-brand-orange text-white font-inter font-semibold text-sm px-8 py-3 rounded-full hover:bg-brand-orange/90 transition shadow-md"
            >
              Book Free Placement Evaluation
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}

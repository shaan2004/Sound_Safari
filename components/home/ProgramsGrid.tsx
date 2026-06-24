'use client';

import React from 'react';
import Link from 'next/link';
import MascotImage from '../common/MascotImage';

export default function ProgramsGrid() {
  const programs = [
    {
      title: 'Phonics Foundation',
      age: 'Level 1',
      duration: '6 Months',
      description: 'Learn letter sounds and blending. Read words and sentences fluently. Improve pronunciation and reading confidence with guided live online coaching.',
      icon: '/mascots/elephant_live.mp4',
      alt: 'Ellie the Elephant — Phonics Foundation course mascot',
      href: '/courses/phonics-reading',
      borderClass: 'border-brand-navy/20 hover:border-brand-navy',
      bgClass: 'bg-blue-50/50',
      textClass: 'text-brand-navy',
      buttonBg: 'bg-brand-navy hover:bg-brand-navy/95',
      accentColor: '#1B3B8B',
    },
    {
      title: 'Spelling Rules',
      age: 'Level 2',
      duration: '4 Months',
      description: 'Master 20 essential spelling rules. Improve spelling accuracy and build confidence in reading and word formation without boring memorisation.',
      icon: '/mascots/Giraffe Nodding.lottie',
      alt: 'Gracie the Giraffe — Spelling Rules course mascot',
      href: '/courses/spelling-rules',
      borderClass: 'border-brand-green/20 hover:border-brand-green',
      bgClass: 'bg-green-50/50',
      textClass: 'text-brand-green',
      buttonBg: 'bg-brand-green hover:bg-brand-green/95',
      accentColor: '#1B6B2E',
    },
    {
      title: 'Public Speaking',
      age: 'Level 3',
      duration: '3 Months',
      description: 'Develop confident speaking skills. Improve grammar, communication, and enhance advanced reading and comprehension abilities through live coaching.',
      icon: '/mascots/Hanging Monkey.lottie',
      alt: 'Milo the Monkey — Public Speaking course mascot',
      href: '/courses/public-speaking',
      borderClass: 'border-brand-orange/20 hover:border-brand-orange',
      bgClass: 'bg-orange-50/50',
      textClass: 'text-brand-orange',
      buttonBg: 'bg-brand-orange hover:bg-brand-orange/95',
      accentColor: '#F7941D',
    },
  ];

  return (
    <section id="programs" className="py-20 bg-brand-bg relative overflow-hidden">
      {/* Decorative leaf backgrounds */}
      <div className="absolute -left-12 top-1/3 text-brand-green/5 pointer-events-none select-none">
        <svg className="w-48 h-48 fill-current" viewBox="0 0 100 100">
          <path d="M0,50 Q25,25 50,50 T100,50 Q75,75 50,50 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy mb-4">
            Interactive Online <span className="text-highlight">Phonics Classes</span>, Spelling Programs &amp; Public Speaking Coaching for Kids
          </h2>
          <p className="font-inter text-gray-600 text-base sm:text-lg">
            Choose the perfect level for your child&apos;s language adventure. Every track is guided in live online classes by our certified safari coaches.
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, index) => (
            <div
              key={index}
              className={`flex flex-col h-full rounded-3xl border-2 p-6 md:p-8 transition-all duration-300 transform hover:scale-[1.03] hover:shadow-2xl bg-white ${prog.borderClass} flex flex-col justify-between`}
            >
              <div>
                {/* Mascot Image Header */}
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 ${prog.bgClass}`}>
                  <MascotImage
                    src={prog.icon}
                    alt={prog.alt}
                    width={70}
                    height={70}
                    animation="wiggle"
                  />
                </div>

                {/* Badges row */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`inline-block font-inter font-semibold text-xs px-2.5 py-1 rounded-full bg-brand-gold/20 text-brand-navy`}>
                    {prog.age}
                  </span>
                  <span className="inline-block font-inter font-semibold text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                    👦 Ages 5–15
                  </span>
                  <span className="inline-block font-inter font-semibold text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                    📅 {prog.duration}
                  </span>
                </div>

                {/* Title */}
                <h3 className={`font-sniglet font-bold text-2xl mb-4 ${prog.textClass}`}>
                  {prog.title}
                </h3>

                {/* Description */}
                <p className="font-inter text-gray-600 text-sm leading-relaxed mb-6">
                  {prog.description}
                </p>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                <Link
                  href={prog.href}
                  className={`font-inter font-semibold text-sm hover:underline ${prog.textClass} flex items-center gap-1.5`}
                >
                  Learn More <span className="text-xs">→</span>
                </Link>
                
                <Link
                  href={`/contact?course=${prog.href.split('/').pop()}`}
                  className={`${prog.buttonBg} text-white font-inter font-semibold text-xs py-2.5 px-4 rounded-xl shadow-md transition`}
                >
                  Book Assessment
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* All-in-One Crash Course CTA */}
        <div className="mt-16 text-center bg-brand-gold/10 border-2 border-brand-gold/30 p-8 sm:p-12 rounded-[2rem] max-w-4xl mx-auto shadow-sm transition-all hover:shadow-lg">
          <h3 className="font-sniglet font-bold text-2xl sm:text-3xl text-brand-navy mb-4">Want the ultimate language foundation?</h3>
          <p className="font-inter text-gray-700 mb-8 max-w-2xl mx-auto text-base sm:text-lg">Don&apos;t just stop at one level. Combine Phonics, Spelling Rules, and Public Speaking into our intensive 8-month Crash Course!</p>
          <Link href="/courses/all-in-one-crash-course" className="inline-block bg-brand-orange text-white font-inter font-bold text-base px-8 py-4 rounded-xl shadow-md hover:shadow-lg hover:bg-[#E55A00] transition-all hover:-translate-y-1">
            Get all three in one course 🚀
          </Link>
        </div>

      </div>
    </section>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import MascotImage from '../common/MascotImage';
import EnquiryForm from '../common/EnquiryForm';
import SectionWrapper from '../common/SectionWrapper';
import { Check, ArrowRight } from 'lucide-react';

interface LifeImpact {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

interface CourseDetailSectionsProps {
  courseName: string;
  courseHref: string;
  levelNumber: 1 | 2 | 3;
  levelTitle: string;
  mascotSrc: string;
  mascotAlt: string;
  whatIsDesc: string;
  whyItMattersDesc: string;
  whatWillLearn: string[];
  lifeImpacts: LifeImpact[];
  courseInterestValue: 'phonics-reading' | 'spelling-rules' | 'public-speaking';
}

export default function CourseDetailSections({
  courseName,
  courseHref,
  levelNumber,
  levelTitle,
  mascotSrc,
  mascotAlt,
  whatIsDesc,
  whyItMattersDesc,
  whatWillLearn,
  lifeImpacts,
  courseInterestValue,
}: CourseDetailSectionsProps) {
  const roadmaps = [
    { num: 1, title: 'Level 1: Fundamentals' },
    { num: 2, title: 'Level 2: Intermediate' },
    { num: 3, title: 'Level 3: Advanced' },
  ];

  return (
    <div className="bg-brand-bg">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-brand-navy/15 to-brand-bg py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              {/* Breadcrumb Links */}
              <div className="flex justify-center lg:justify-start gap-2 text-xs text-gray-500 font-semibold font-inter">
                <Link href="/" className="hover:text-brand-orange">Home</Link>
                <span>/</span>
                <Link href="/courses" className="hover:text-brand-orange">Courses</Link>
                <span>/</span>
                <Link href={courseHref} className="hover:text-brand-orange">{courseName}</Link>
                <span>/</span>
                <span className="text-brand-navy">Level {levelNumber}</span>
              </div>
              
              <span className="inline-block font-inter font-semibold text-xs px-3.5 py-1 rounded-full bg-brand-gold text-brand-navy shadow-sm">
                Level {levelNumber} Curriculum 🌿
              </span>

              <h1 className="font-sniglet font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-navy">
                {courseName} — {levelTitle}
              </h1>
              
              <p className="font-inter text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                A live small-group language adventure program tailored specifically to build your child&apos;s speaking confidence and word foundations.
              </p>
            </div>

            {/* Right Mascot */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-navy/10 rounded-full blur-2xl" />
                <MascotImage
                  src={mascotSrc}
                  alt={mascotAlt}
                  width={220}
                  height={220}
                  animation="bounce"
                  className="relative z-10 filter drop-shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Curriculum Detail Grid */}
      <SectionWrapper className="py-20 bg-white border-t border-b border-brand-brown/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Content: What is this / Why it matters */}
            <div className="lg:col-span-6 space-y-10">
              {/* What is this */}
              <div className="space-y-4">
                <h2 className="font-sniglet font-bold text-2xl text-brand-navy border-b-2 border-brand-gold pb-2 w-fit">
                  What Is This Course?
                </h2>
                <p className="font-inter text-gray-600 text-base leading-relaxed">
                  {whatIsDesc}
                </p>
              </div>

              {/* Why it matters */}
              <div className="bg-brand-gold/10 p-6 rounded-2xl border-2 border-brand-gold/30 space-y-3">
                <h3 className="font-sniglet font-bold text-xl text-brand-navy flex items-center gap-2">
                  💡 Parents: Why It Matters
                </h3>
                <p className="font-inter text-gray-700 text-sm sm:text-base leading-relaxed">
                  {whyItMattersDesc}
                </p>
              </div>
            </div>

            {/* Right Content: What your child will learn checklist */}
            <div className="lg:col-span-6 bg-brand-bg/40 p-8 rounded-3xl border border-gray-150 shadow-inner flex flex-col justify-between">
              <div className="space-y-6">
                <h2 className="font-sniglet font-bold text-2xl text-brand-navy border-b-2 border-brand-green pb-2 w-fit">
                  What Your Child Will Learn
                </h2>
                <ul className="space-y-4">
                  {whatWillLearn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base">
                      <span className="p-1 rounded-full bg-brand-green/20 text-brand-green shrink-0 mt-0.5">
                        <Check className="w-4.5 h-4.5 font-bold" />
                      </span>
                      <span className="font-inter text-gray-750 leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mini trust element */}
              <div className="mt-8 pt-6 border-t border-gray-200 text-xs text-gray-500 font-semibold font-inter text-center">
                ✨ Includes downloadable PDF workbooks & parent tracker sheets.
              </div>
            </div>

          </div>
        </div>
      </SectionWrapper>

      {/* 3. Life Impact & Future Benefits */}
      <SectionWrapper className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-sniglet font-bold text-3xl text-brand-navy mb-3">Life Impact & Future Benefits</h2>
            <p className="font-inter text-gray-600 text-sm sm:text-base">How this program creates positive outcomes inside and outside the classroom.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lifeImpacts.map((impact, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-md hover:shadow-lg transition flex flex-col items-center text-center space-y-4"
              >
                <div className="p-4 bg-brand-bg rounded-full border border-gray-100">
                  {impact.icon}
                </div>
                <h3 className="font-sniglet font-bold text-lg text-brand-navy">{impact.title}</h3>
                <p className="font-inter text-gray-600 text-sm leading-relaxed">{impact.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* 4. Level Roadmap */}
      <SectionWrapper className="py-20 bg-white border-t border-b border-brand-brown/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sniglet font-bold text-3xl text-brand-navy mb-4">Level Roadmap</h2>
          <p className="font-inter text-gray-600 text-sm max-w-xl mx-auto mb-12">
            Tracks are carefully designed to build upon each other. Check out the path your child takes.
          </p>

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-1 border-t-2 border-dashed border-brand-brown/40 z-0" />

            {roadmaps.map((road) => {
              const isActive = road.num === levelNumber;
              const isPassed = road.num < levelNumber;
              
              let circleClass = 'bg-gray-100 text-gray-400 border-gray-200';
              if (isActive) circleClass = 'bg-brand-orange text-white border-brand-orange ring-4 ring-brand-orange/20';
              if (isPassed) circleClass = 'bg-brand-navy text-white border-brand-navy';

              return (
                <div key={road.num} className="relative z-10 flex flex-col items-center w-full md:w-1/3">
                  <div className={`w-22 h-22 rounded-full border-4 flex items-center justify-center font-inter font-bold text-lg shadow-md mb-4 ${circleClass}`}>
                    L{road.num}
                  </div>
                  <div className={`font-inter font-semibold text-sm ${isActive ? 'text-brand-orange' : 'text-brand-navy/70'}`}>
                    {road.title}
                  </div>
                  {isActive && (
                    <span className="text-[10px] bg-brand-gold text-brand-navy font-semibold px-2 py-0.5 rounded-full mt-2 font-inter animate-pulse">
                      You Are Here 📍
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* 5. Level Enquiry Form */}
      <section className="bg-brand-navy py-20 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-gold">
              Ready to Enroll in Level {levelNumber}? 🦁
            </h2>
            <p className="font-inter text-white/90 text-sm sm:text-base">
              Submit your enquiry below, and we will schedule your child&apos;s free live evaluation session over WhatsApp immediately!
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <EnquiryForm coursePreselect={courseInterestValue} darkBg={true} />
          </div>
        </div>
      </section>
    </div>
  );
}

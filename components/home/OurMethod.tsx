'use client';

import React from 'react';
import Link from 'next/link';

export default function OurMethod() {
  const steps = [
    {
      num: '1',
      emoji: '📞',
      title: 'Book a Free Live Evaluation',
      description: 'Schedule a 15-minute 1-on-1 Google Meet session with an expert coach to evaluate your child\'s reading, spelling, or speaking style.',
    },
    {
      num: '2',
      emoji: '🗺️',
      title: 'Get Your Custom Learning Path',
      description: 'Based on the evaluation, we design a customized lesson track and assign the perfect Level (1, 2, or 3) for your child.',
    },
    {
      num: '3',
      emoji: '🚀',
      title: 'Start Your Adventure!',
      description: 'Log in for exciting weekly live small-group sessions packed with word quests, interactive games, and confidence building!',
    },
  ];

  return (
    <section className="py-20 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy mb-4">
            How the Safari Journey Works
          </h2>
          <p className="font-inter text-gray-600 text-base sm:text-lg">
            Three simple steps to unlock your child&apos;s linguistic confidence and school success.
          </p>
        </div>

        {/* Stepper Grid */}
        <div className="relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-16 left-[15%] right-[15%] h-1 border-t-4 border-dashed border-brand-brown/40 z-0 pointer-events-none" />
          
          {/* Paw Prints on Connecting Line */}
          <div className="hidden lg:flex absolute top-12 left-[15%] right-[15%] justify-between px-24 z-0 pointer-events-none text-xl text-brand-brown/40">
            <span>🐾</span>
            <span>🐾</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                
                {/* Step Circle */}
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-brown flex items-center justify-center text-4xl shadow-lg relative mb-6 group-hover:scale-110 group-hover:bg-brand-gold/10 transition duration-300">
                  <span>{step.emoji}</span>
                  
                  {/* Step Number Tag */}
                  <span className="absolute -top-2 -right-2 bg-brand-orange text-white font-inter font-semibold text-sm w-7 h-7 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                    {step.num}
                  </span>
                </div>

                {/* Step Content */}
                <h3 className="font-sniglet font-bold text-xl text-brand-navy mb-3">
                  {step.title}
                </h3>
                <p className="font-inter text-gray-600 text-sm leading-relaxed max-w-sm">
                  {step.description}
                </p>

                {/* Connecting dots for mobile */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden text-2xl text-brand-brown/40 my-6">
                    🐾<br />🐾
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Link to About page */}
        <div className="text-center mt-16">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 font-inter font-semibold text-brand-navy hover:text-brand-orange text-lg group transition-colors"
          >
            Learn More About Us <span className="group-hover:translate-x-1.5 transition-transform">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

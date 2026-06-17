'use client';

import React from 'react';
import MascotImage from '../common/MascotImage';
import { Target, Users, Video, Award } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: 'Personalised Placement',
      description: 'We assess your child through a live 1-on-1 placement session. This ensures they start at the perfect level for their abilities.',
      icon: <Target className="w-8 h-8 text-white" />,
      bg: 'bg-brand-navy',
    },
    {
      title: 'Expert Safari Coaches',
      description: 'Our certified educators are specialists in child linguistics and interactive teaching, ensuring high engagement throughout the lesson.',
      icon: <Users className="w-8 h-8 text-white" />,
      bg: 'bg-brand-green',
    },
    {
      title: 'Live Small-Group Google Meet',
      description: 'Classes are conducted live with no pre-recorded videos. Your child receives the full attention they need to speak and learn confidently.',
      icon: <Video className="w-8 h-8 text-white" />,
      bg: 'bg-brand-orange',
    },
    {
      title: 'Proven Progress & Results',
      description: 'We track every milestone. Over 92% of parents report visible improvements in school reading and public speaking within 12 weeks.',
      icon: <Award className="w-8 h-8 text-white" />,
      bg: 'bg-brand-gold',
    },
  ];

  return (
    <section className="py-20 bg-[#FDFBF5] relative overflow-hidden border-t-2 border-b-2 border-brand-brown/10">
      {/* Decorative leaf SVGs at edges */}
      <div className="absolute right-0 top-10 text-brand-green/5 pointer-events-none select-none">
        <svg className="w-64 h-64 fill-current rotate-90" viewBox="0 0 100 100">
          <path d="M0,50 Q25,25 50,50 T100,50 Q75,75 50,50 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy mb-4">
            Why Parents Choose <span className="text-highlight-green">Sound Safari Academy</span> for Their Child&apos;s Reading, Writing &amp; Speaking Journey
          </h2>
          <p className="font-inter text-gray-600 text-base sm:text-lg">
            We merge standard language curricula with jungle exploration games to make reading, writing, and public speaking a fun-filled safari.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Mascot Illustration */}
          <div className="lg:col-span-5 flex flex-col items-center text-center bg-brand-gold/10 p-8 rounded-3xl border-2 border-brand-gold/30 relative">
            <MascotImage
              src="/mascots/Cute Tiger.lottie"
              alt="Cute Tiger mascot"
              width={260}
              height={260}
              animation="bounce"
              className="mb-6 filter drop-shadow-md"
            />
            <h3 className="font-sniglet font-bold text-xl text-brand-navy mb-2">
              Ready to meet Leo?
            </h3>
            <p className="font-inter text-gray-600 text-sm leading-relaxed max-w-xs">
              Leo is ready to guide your child through interactive word quests! Book a free placement session to start.
            </p>
            {/* Hanging ivy effect */}
            <div className="absolute -top-3 left-10 right-10 flex justify-between text-brand-green/20 pointer-events-none select-none">
              <span>🍃</span>
              <span>🍃</span>
              <span>🍃</span>
            </div>
          </div>

          {/* Right Column: 4-feature grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-6">
            {features.map((feat, index) => (
              <div
                key={index}
                className={`${feat.bg} p-3 sm:p-6 rounded-2xl border border-white/10 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300`}
              >
                <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-5 bg-white/20 backdrop-blur-sm [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-8 sm:[&>svg]:h-8">
                  {feat.icon}
                </div>
                <h3 className="font-sniglet font-bold text-xs sm:text-lg text-white mb-1 sm:mb-3">
                  {feat.title}
                </h3>
                <p className="font-inter text-white/85 text-[10px] sm:text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

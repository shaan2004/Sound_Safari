'use client';

import React from 'react';
import MascotImage from '../common/MascotImage';
import EnquiryForm from '../common/EnquiryForm';

export default function BottomCTA() {
  return (
    <section className="relative bg-brand-navy py-16 md:py-24 overflow-x-clip">
      {/* Wave SVG separator pointing upwards */}
      <div className="absolute top-0 left-0 w-full leading-none -translate-y-[99%] z-0">
        <svg
          className="block w-full h-[40px] sm:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#1B3B8B"
            d="M0,160L48,160C96,160,192,160,288,144C384,128,480,96,576,90.7C672,85,768,107,864,138.7C960,171,1056,213,1152,208C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
      
      {/* Background shapes / leaf SVGs */}
      <div className="absolute top-0 left-0 w-24 h-24 text-white/5 pointer-events-none select-none">
        <svg className="fill-current rotate-45" viewBox="0 0 100 100">
          <path d="M0,50 Q25,25 50,50 T100,50 Q75,75 50,50 Z" />
        </svg>
      </div>

      {/* Gracie Mascot on the Left Corner (coming out from the outer screen) */}
      <div className="hidden xl:block absolute left-[-40px] bottom-12 z-10">
        <MascotImage
          src="/mascots/Giraffe Nodding.lottie"
          alt="Gracie the Giraffe mascot"
          width={180}
          height={180}
          animation="wiggle"
          className="filter drop-shadow-lg"
        />
      </div>

      {/* Leo Mascot on the Right Corner */}
      <div className="hidden xl:block absolute right-8 bottom-10 z-10">
        <MascotImage
          src="/mascots/Cute Tiger.lottie"
          alt="Cute Tiger explorer mascot"
          width={180}
          height={180}
          animation="bounce"
          className="filter drop-shadow-lg"
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-8">
        
        {/* Title */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <h2 className="font-sniglet font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-gold">
            Ready to Start Your Child&apos;s Safari? 🦁
          </h2>
          <p className="font-inter text-white/90 text-sm sm:text-base">
            Claim your free 1-on-1 language evaluation session. Fill out this quick form and we will connect with you immediately over WhatsApp!
          </p>
        </div>

        {/* Compact Form Container */}
        <div className="max-w-4xl mx-auto">
          <EnquiryForm compact={true} darkBg={true} />
        </div>

      </div>
    </section>
  );
}

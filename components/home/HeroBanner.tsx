import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroBanner() {
  return (
    <>
      <style>{`
        .hero-section {
          position: relative;
          display: grid;
          grid-template-columns: 1fr;
          grid-template-rows: 1fr;
          min-height: 100svh;
          background: linear-gradient(160deg, #e8f5d0 0%, #f5f0d8 50%, #fdf8e8 100%);
          overflow: hidden;
        }

        .hero-giraffe, .hero-elephant {
          display: block;
          position: absolute;
          bottom: 0;
          opacity: 0.4;
          z-index: 5;
          pointer-events: none;
        }

        .hero-giraffe {
          left: -10px;
          width: 120px;
        }

        .hero-elephant {
          right: -10px;
          width: 140px;
        }

        .hero-vine-top {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 10;
          pointer-events: none;
        }

        .hero-vine-top img {
          max-height: none;
        }

        @media (max-width: 639px) {
          .hero-vine-top img {
            max-height: 120px;
          }
        }

        .hero-center-content-wrapper {
          grid-column: 1;
          grid-row: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (min-width: 640px) {
          .hero-section {
            grid-template-columns: 150px 1fr 150px;
          }
          .hero-giraffe, .hero-elephant {
            display: block;
            position: relative;
            width: auto;
            opacity: 1;
            left: auto;
            right: auto;
          }
          .hero-giraffe {
            grid-column: 1;
            grid-row: 1;
          }
          .hero-elephant {
            grid-column: 3;
            grid-row: 1;
          }
          .hero-center-content-wrapper {
            grid-column: 2;
            grid-row: 1;
          }
        }

        @media (min-width: 1024px) {
          .hero-section {
            grid-template-columns: 280px 1fr 280px;
          }
        }

        @media (prefers-reduced-motion: no-preference) {
          @keyframes slideFromTop {
            from { transform: translateY(-100%); opacity: 0; }
            to   { transform: translateY(0);     opacity: 1; }
          }
          .hero-vine-top {
            animation: slideFromTop 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
          }

          @keyframes slideFromLeft {
            from { transform: translateX(-110%); opacity: 0; }
            to   { transform: translateX(0);     opacity: 1; }
          }
          .hero-giraffe {
            animation: slideFromLeft 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both;
          }

          @keyframes slideFromRight {
            from { transform: translateX(110%); opacity: 0; }
            to   { transform: translateX(0);    opacity: 1; }
          }
          .hero-elephant {
            animation: slideFromRight 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both;
          }

          @keyframes fadeInCenter {
            from { transform: scale(0.92) translateY(12px); opacity: 0; }
            to   { transform: scale(1)    translateY(0);    opacity: 1; }
          }
          .hero-center-content {
            animation: fadeInCenter 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
          }
        }
      `}</style>

      <section className="hero-section">
        {/* hero1 — vine canopy top bar */}
        <div className="hero-vine-top">
          <Image
            src="/hero/hero1.2.png"
            alt="Jungle vine canopy"
            width={1920}
            height={610}
            priority={true}
            quality={60}
            sizes="100vw"
            style={{ width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'top', mixBlendMode: 'multiply' }}
          />
        </div>

        {/* hero2 — giraffe left */}
        <div className="hero-giraffe self-end" style={{ gridColumn: '1', gridRow: '1' }}>
          <Image
            src="/hero/hero2.png"
            alt="Friendly giraffe with jungle leaves"
            width={280}
            height={420}
            priority={true}
            quality={60}
            sizes="(max-width: 640px) 120px, (max-width: 1024px) 150px, 280px"
            style={{ width: '100%', height: 'auto', objectFit: 'contain', objectPosition: 'bottom', mixBlendMode: 'multiply' }}
          />
        </div>

        {/* Center content wrapper */}
        <div className="hero-center-content-wrapper">
          <div className="hero-center-content flex flex-col items-center justify-center text-center px-6 gap-5 -mt-20 sm:mt-0">

            {/* Trust badge row */}
            <div className="flex flex-wrap justify-center gap-2">
              {['⭐ 500+ Happy Kids', '🎓 Expert Coaches', '📹 Live Google Meet Sessions']
                .map(text => (
                  <span key={text} className="text-[13px] font-semibold font-inter bg-[#FFD700]/20 border border-[#FFD700] rounded-full px-4 py-1 text-[#8B4513]">
                    {text}
                  </span>
                ))}
            </div>

            {/* Main headline */}
            <h1 className="font-sniglet font-bold text-[#1B3B8B] text-[clamp(32px,4vw,54px)] leading-[1.15]">
              Where Every Child Discovers<br />
              the Joy of{' '}
              <span className="text-[#F7941D] bg-[#F7941D]/10 px-2 rounded-xl inline-block">
                Language
              </span>
              {' '}🦁
            </h1>

            {/* Sub-headline */}
            <p className="font-inter text-gray-600 text-[16px] leading-relaxed max-w-[420px]">
              Live online coaching in Phonics, Spelling & Public Speaking —
              custom-tailored just for your child&apos;s unique adventure.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="inline-block">
                <button className="font-sniglet font-bold text-[16px] text-white bg-[#1B3B8B] rounded-full px-8 py-3 hover:-translate-y-[2px] hover:shadow-[0_8px_24px_rgba(27,59,139,0.3)] transition-all duration-150">
                  Book FREE Trial Session
                </button>
              </Link>
              <Link href="/courses" className="inline-block">
                <button className="font-sniglet font-bold text-[16px] text-[#1B3B8B] border-[2.5px] border-[#1B3B8B] bg-transparent rounded-full px-7 py-3 hover:bg-[#1B3B8B]/06 transition-all duration-150">
                  Explore Courses
                </button>
              </Link>
            </div>

          </div>
        </div>

        {/* hero3 — elephant right */}
        <div className="hero-elephant self-end" style={{ gridColumn: '3', gridRow: '1' }}>
          <Image
            src="/hero/hero3.png"
            alt="Playful elephant with tropical foliage"
            width={280}
            height={360}
            priority={true}
            quality={70}
            sizes="(max-width: 640px) 120px, (max-width: 1024px) 150px, 280px"
            style={{ width: '100%', height: 'auto', objectFit: 'contain', objectPosition: 'bottom', mixBlendMode: 'multiply' }}
          />
        </div>
      </section>
    </>
  );
}

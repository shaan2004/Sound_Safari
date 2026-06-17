'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "My daughter Kiara looked forward to Ellie's word quests every week! Her phonics reading score improved dramatically in just 2 months.",
    parentName: "Priya",
    childInfo: "Kiara's Mom, Age 6",
    rating: 5,
    initial: "P",
    color: "bg-brand-navy",
  },
  {
    quote: "The spelling safari was a game changer. Gracie the giraffe helped Rohan remember complex spelling rules easily without dry, boring lists.",
    parentName: "Vikram",
    childInfo: "Rohan's Dad, Age 8",
    rating: 5,
    initial: "V",
    color: "bg-brand-green",
  },
  {
    quote: "Milo the monkey gave Aarav the courage to speak in front of his class. The live small-group coaching is incredibly interactive and helpful.",
    parentName: "Anjali",
    childInfo: "Aarav's Mom, Age 10",
    rating: 5,
    initial: "A",
    color: "bg-brand-orange",
  },
  {
    quote: "Outstanding progress! The coaches are patient, and the Google Meet format is highly convenient. My son is finally reading books on his own.",
    parentName: "Rajesh",
    childInfo: "Dev's Dad, Age 7",
    rating: 5,
    initial: "R",
    color: "bg-brand-gold",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1: left, 1: right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      handleNext();
    }, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-brand-bg relative overflow-hidden">
      {/* Wave divider - Top */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-10 rotate-180">
        <svg
          className="relative block w-full h-[25px] text-white fill-current"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M0,0V46.29c47.79-22.2,103.59-32.17,158-29.45,70.36,3.53,136.46,28.75,200.75,50.77C429.12,91,501,115,573,115c71.49,0,143.39-23.75,214.25-47.39,63.37-21.13,128.53-45.34,197.25-48.41,56.2-2.51,113.3,7.61,160.5,30V0Z" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
        
        {/* Title */}
        <div className="mb-12">
          <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy mb-4">
            What Parents Say About Our <span className="text-highlight-orange">Online Classes</span> 💬
          </h2>
          <p className="font-inter text-gray-600 text-sm sm:text-base">
            Real stories from our safari families about reading growth and speaker confidence.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-xl flex flex-col items-center max-w-2xl"
            >
              {/* Star Ratings */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-inter italic text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
                &ldquo;{testimonials[currentIndex].quote}&rdquo;
              </blockquote>

              {/* Avatar & Parent Details */}
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${testimonials[currentIndex].color} text-white font-inter font-semibold text-lg flex items-center justify-center shadow-inner`}>
                  {testimonials[currentIndex].initial}
                </div>
                <div className="text-left">
                  <cite className="not-italic font-inter font-bold text-base text-brand-navy block">
                    {testimonials[currentIndex].parentName}
                  </cite>
                  <span className="text-xs text-gray-500 font-inter">
                    {testimonials[currentIndex].childInfo}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="absolute left-0 lg:-left-12 p-3 bg-white border border-gray-200 text-brand-navy rounded-full shadow-md hover:bg-brand-bg transition duration-200 focus:outline-none focus:ring-2 focus:ring-brand-navy"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="absolute right-0 lg:-right-12 p-3 bg-white border border-gray-200 text-brand-navy rounded-full shadow-md hover:bg-brand-bg transition duration-200 focus:outline-none focus:ring-2 focus:ring-brand-navy"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2.5 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              aria-label={`Go to testimonial slide ${idx + 1}`}
              className={`w-3.5 h-3.5 rounded-full transition-all duration-200 ${
                idx === currentIndex ? 'bg-brand-orange w-7' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

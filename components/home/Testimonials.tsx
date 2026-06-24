'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "We were worried about Kavin's English pronunciation, but the teachers at Sound Safari are incredibly patient and friendly. In just a few weeks of live Phonics classes, he went from guessing words to reading full sentences on his own. Excellent teaching!",
    parentName: "Sundar",
    childInfo: "Kavin's Dad, Age 6",
    rating: 5,
    initial: "S",
    color: "bg-brand-navy",
  },
  {
    quote: "Yazhini used to struggle with spelling reversals and rote memorization. The Spelling Rules course makes learning so logical and fun. The coaches are extremely supportive, and she can now write long words accurately without any fear.",
    parentName: "Revathi",
    childInfo: "Yazhini's Mom, Age 8",
    rating: 5,
    initial: "R",
    color: "bg-brand-green",
  },
  {
    quote: "Tharun was very shy and hesitated to speak in public. The coaching he received in the Public Speaking level was outstanding. The trainers encourage kids to express themselves freely. Today, he speaks with great confidence and clear grammar.",
    parentName: "Karthik",
    childInfo: "Tharun's Dad, Age 10",
    rating: 5,
    initial: "K",
    color: "bg-brand-orange",
  },
  {
    quote: "Enrolling Adhithya in the 8-month All-in-One Crash Course is the best decision we made. Combining Phonics, Spelling, and Speaking into a structured program is highly effective. The coaches are professional and the progress has been amazing!",
    parentName: "Meenakshi",
    childInfo: "Adhithya's Mom, Age 7",
    rating: 5,
    initial: "M",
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

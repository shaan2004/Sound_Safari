'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import MascotImage from '../common/MascotImage';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What age group is Sound Safari Academy for?",
    answer: "Sound Safari Academy is carefully designed for children aged 5 to 15. We assess each child's current development level and assign them to the most suitable class level so they can grow at their own comfortable pace.",
  },
  {
    question: "How does the free placement session work?",
    answer: "It is a live, 1-on-1 Google Meet session lasting 15 minutes. Our expert safari coach plays light language games, shows reading cards, or asks speaking prompts to assess your child's phonics, spelling, and public speaking foundations. It's completely stress-free!",
  },
  {
    question: "What platform are the classes conducted on?",
    answer: "All our sessions are conducted live online via Google Meet. You will receive a calendar link and email reminders before each session. No complex software downloads are necessary.",
  },
  {
    question: "How long are the sessions?",
    answer: "Each daily Google Meet session is 45 minutes to 1 hour long. This duration is scientifically designed to match the maximum focused attention span for children aged 5 to 15 while maintaining high engagement.",
  },
  {
    question: "Can my child switch between courses?",
    answer: "Yes! If your child starts with Phonics Reading and masters the level, they can easily transition to Spelling Rules or Public Speaking. Our coaches will advise you during standard check-ins.",
  },
  {
    question: "What if my child misses a session?",
    answer: "⁠if child misses the session, notes and voice msg will be sent to parents from teacher , if it’s long leave more than a week then extra classes will be given to compensate.",
  },
  {
    question: "How are levels determined?",
    answer: "Levels are assigned by our coaches immediately following the free placement evaluation. We measure their phoneme decoding speed, letter recognition, vocabulary, and narrative public speaking comfort.",
  },
  {
    question: "Is there a trial period?",
    answer: "The initial evaluation and introduction meeting are 100% free with no commitment. Once you decide to proceed, you can select one of our class packages.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white relative border-b-2 border-brand-brown/10">

      {/* Monkey mascot bridging from the Blog section above */}
      <div className="absolute top-[21.7px] lg:top-[21.7px] right-4 md:right-12 lg:right-32 z-30 pointer-events-none">
        {/* Mobile Monkey */}
        <MascotImage
          src="/mascots/Monkey.lottie"
          alt="Milo the Monkey mascot"
          width={120}
          height={120}
          animation="none"
          className="lg:hidden filter drop-shadow-md"
        />
        {/* Desktop Monkey */}
        <MascotImage
          src="/mascots/Monkey.lottie"
          alt="Milo the Monkey mascot"
          width={200}
          height={200}
          animation="none"
          className="hidden lg:block filter drop-shadow-md"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-8">

        {/* H2 Title */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
          <div className="text-left max-w-2xl">
            <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy mb-4">
              Frequently Asked Questions About Our <span className="text-highlight-purple">Online Kids Language Classes</span>
            </h2>
            <p className="font-inter text-gray-600 text-sm sm:text-base">
              Learn more about how Sound Safari Academy sets children up for reading and speaking excellence.
            </p>
          </div>
        </div>

        {/* 8 Accordion Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border-2 border-brand-navy/10 hover:border-brand-navy/25 rounded-2xl overflow-hidden transition bg-[#FDFBF5]/50 shadow-sm"
              >
                {/* Accordion Trigger */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-inter font-semibold text-base sm:text-lg text-brand-navy hover:text-brand-orange transition-colors focus:outline-none focus:ring-2 focus:ring-brand-navy focus:ring-offset-2 bg-white"
                >
                  <span>{faq.question}</span>
                  <span className="shrink-0 ml-4 p-1 rounded-full bg-brand-bg border border-brand-navy/10">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-brand-navy" />
                    ) : (
                      <Plus className="w-5 h-5 text-brand-navy" />
                    )}
                  </span>
                </button>

                {/* Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      role="region"
                      aria-labelledby={`faq-btn-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="p-5 font-inter text-gray-600 text-sm sm:text-base border-t border-brand-navy/10 leading-relaxed bg-[#FDFBF5]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

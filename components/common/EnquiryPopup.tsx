'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { usePathname } from 'next/navigation';
import { enquirySchema, EnquiryInput } from '@/lib/validations';
import MascotImage from './MascotImage';

export default function EnquiryPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      courseInterest: 'not-sure',
      parentName: '',
      childName: '',
      childAge: undefined,
      phone: '',
      email: '',
      message: '',
      bestTimeToCall: '',
    },
  });

  // Delay trigger after 2500ms
  useEffect(() => {
    const timer = setTimeout(() => {
      previousFocusRef.current = document.activeElement as HTMLElement;
      setIsOpen(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Trap focus inside modal + Close on escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Autofocus the close button or first field
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 100);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  const onSubmit = async (data: EnquiryInput) => {
    try {
      // 1. Post to backup API
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('API submission failed');
      }

      // 2. Success message
      toast.success("✅ We'll contact you within 24 hours!");
      
      // 3. Format and open WhatsApp chat
      const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918122988890';
      const messageText = `🦁 *New FREE Trial Claim!* 🦁\n\n` +
        `👤 *Parent Name:* ${data.parentName}\n` +
        `🧒 *Child Name:* ${data.childName}\n` +
        `🎂 *Child Age:* ${data.childAge} years old\n` +
        `📞 *Phone:* ${data.phone}\n` +
        `📧 *Email:* ${data.email}\n` +
        `🕐 *Best Time to Call:* ${data.bestTimeToCall || 'N/A'}`;

      const encodedText = encodeURIComponent(messageText);
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

      window.open(waUrl, '_blank');

      // Reset & close
      reset();
      setIsOpen(false);
    } catch (err) {
      console.error(err);
      toast.error('❌ Failed to register enquiry. Please try again!');
    }
  };

  if (pathname.startsWith('/admin-sudsfi')) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-brand-gold/20 flex flex-col"
          >
            {/* Header Banner */}
            <div className="bg-brand-navy p-6 flex flex-col items-center relative text-center text-white border-b-4 border-brand-gold">
              {/* Close Button */}
              <button
                ref={closeButtonRef}
                onClick={() => setIsOpen(false)}
                aria-label="Close dialog"
                className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
              >
                <X className="w-6 h-6" />
              </button>

              <MascotImage
                src="/mascots/Cute Tiger.lottie"
                alt="Cute Tiger in a safari hat"
                width={80}
                height={80}
                animation="bounce"
                className="mb-2"
              />

              <h2 id="modal-title" className="font-sniglet text-2xl text-brand-gold font-bold">
                🦁 Claim Your FREE Trial!
              </h2>
              <p id="modal-description" className="text-white/90 text-sm mt-1">
                Book a 1-on-1 Google Meet evaluation with our expert safari coaches today!
              </p>
            </div>

            {/* Scrollable Form Area */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 overflow-y-auto max-h-[70svh] space-y-4 text-left"
            >
              <div>
                <label htmlFor="pop-parentName" className="block text-xs font-bold text-brand-navy font-inter mb-1">
                  Parent&apos;s Full Name
                </label>
                <input
                  id="pop-parentName"
                  type="text"
                  placeholder="Parent Name"
                  {...register('parentName')}
                  aria-invalid={errors.parentName ? 'true' : 'false'}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-navy bg-brand-bg transition"
                />
                {errors.parentName && (
                  <p className="text-xs text-brand-red mt-1" role="alert">{errors.parentName.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pop-childName" className="block text-xs font-bold text-brand-navy font-inter mb-1">
                    Child&apos;s Full Name
                  </label>
                  <input
                    id="pop-childName"
                    type="text"
                    placeholder="Child Name"
                    {...register('childName')}
                    aria-invalid={errors.childName ? 'true' : 'false'}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-navy bg-brand-bg transition"
                  />
                  {errors.childName && (
                    <p className="text-xs text-brand-red mt-1" role="alert">{errors.childName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="pop-childAge" className="block text-xs font-bold text-brand-navy font-inter mb-1">
                    Child&apos;s Age (4-15)
                  </label>
                  <input
                    id="pop-childAge"
                    type="number"
                    placeholder="6"
                    {...register('childAge')}
                    aria-invalid={errors.childAge ? 'true' : 'false'}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-navy bg-brand-bg transition"
                  />
                  {errors.childAge && (
                    <p className="text-xs text-brand-red mt-1" role="alert">{errors.childAge.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="pop-phone" className="block text-xs font-bold text-brand-navy font-inter mb-1">
                  WhatsApp Number
                </label>
                <input
                  id="pop-phone"
                  type="tel"
                  placeholder="9876543210"
                  {...register('phone')}
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-navy bg-brand-bg transition"
                />
                {errors.phone && (
                  <p className="text-xs text-brand-red mt-1" role="alert">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="pop-email" className="block text-xs font-bold text-brand-navy font-inter mb-1">
                  Email Address
                </label>
                <input
                  id="pop-email"
                  type="email"
                  placeholder="email@example.com"
                  {...register('email')}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-navy bg-brand-bg transition"
                />
                {errors.email && (
                  <p className="text-xs text-brand-red mt-1" role="alert">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="pop-bestTime" className="block text-xs font-bold text-brand-navy font-inter mb-1">
                  Best Time to Call
                </label>
                <input
                  id="pop-bestTime"
                  type="text"
                  placeholder="e.g. Weekdays, 5 PM - 7 PM"
                  {...register('bestTimeToCall')}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-navy bg-brand-bg transition"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-orange text-white font-inter font-semibold py-3 px-4 rounded-xl hover:bg-brand-orange/95 focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-md text-sm mt-2 font-bold"
              >
                {isSubmitting ? 'Claiming...' : '🦁 Claim My Free Session via WhatsApp'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

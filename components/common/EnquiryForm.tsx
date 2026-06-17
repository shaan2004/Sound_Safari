'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { enquirySchema, EnquiryInput } from '@/lib/validations';

interface EnquiryFormProps {
  coursePreselect?: 'phonics-reading' | 'spelling-rules' | 'public-speaking' | 'not-sure';
  compact?: boolean;
  darkBg?: boolean;
  onSuccess?: () => void;
}

export default function EnquiryForm({
  coursePreselect = 'not-sure',
  compact = false,
  darkBg = false,
  onSuccess,
}: EnquiryFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      courseInterest: coursePreselect,
      parentName: '',
      childName: '',
      childAge: undefined,
      phone: '',
      email: '',
      message: '',
    },
  });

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
      const courseLabels = {
        'phonics-reading': 'Phonics & Reading Adventure',
        'spelling-rules': 'Spelling Rules Safari',
        'public-speaking': 'Public Speaking Expedition',
        'not-sure': 'Not Sure (Request Assessment)',
      };

      const messageText = `🦁 *New Sound Safari Academy Enquiry!* 🦁\n\n` +
        `👤 *Parent Name:* ${data.parentName}\n` +
        `🧒 *Child Name:* ${data.childName}\n` +
        `🎂 *Child Age:* ${data.childAge} years old\n` +
        `📞 *Phone:* ${data.phone}\n` +
        `📧 *Email:* ${data.email}\n` +
        `🗺️ *Course:* ${courseLabels[data.courseInterest]}\n` +
        `💬 *Message:* ${data.message || 'N/A'}`;

      const encodedText = encodeURIComponent(messageText);
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

      // Open in a new window/tab
      window.open(waUrl, '_blank');

      // Reset form
      reset();
      
      // Callback if needed
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error(err);
      toast.error('❌ Failed to register enquiry. Please try again!');
    }
  };

  const bgClasses = darkBg
    ? 'bg-brand-navy text-white'
    : 'bg-white text-gray-800 border border-gray-100 shadow-xl';

  const labelColorClass = darkBg ? 'text-brand-gold' : 'text-brand-navy';
  const inputBgClass = darkBg
    ? 'bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20'
    : 'bg-brand-bg border-gray-200 text-gray-800 placeholder-gray-400 focus:bg-white';

  if (compact) {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className={`p-4 rounded-2xl ${bgClasses} space-y-3`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label htmlFor="compact-parentName" className="sr-only">Parent Name</label>
            <input
              id="compact-parentName"
              type="text"
              placeholder="Your Name"
              {...register('parentName')}
              aria-invalid={errors.parentName ? 'true' : 'false'}
              className={`w-full px-4 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
            />
            {errors.parentName && (
              <p className="text-xs text-brand-red mt-1" role="alert">{errors.parentName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="compact-phone" className="sr-only">WhatsApp Number</label>
            <input
              id="compact-phone"
              type="tel"
              placeholder="WhatsApp Number (10-digit)"
              {...register('phone')}
              aria-invalid={errors.phone ? 'true' : 'false'}
              className={`w-full px-4 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
            />
            {errors.phone && (
              <p className="text-xs text-brand-red mt-1" role="alert">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label htmlFor="compact-childName" className="sr-only">Child Name</label>
            <input
              id="compact-childName"
              type="text"
              placeholder="Child Name"
              {...register('childName')}
              aria-invalid={errors.childName ? 'true' : 'false'}
              className={`w-full px-4 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
            />
            {errors.childName && (
              <p className="text-xs text-brand-red mt-1" role="alert">{errors.childName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="compact-childAge" className="sr-only">Child Age</label>
            <input
              id="compact-childAge"
              type="number"
              placeholder="Child Age (4-15)"
              {...register('childAge')}
              aria-invalid={errors.childAge ? 'true' : 'false'}
              className={`w-full px-4 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
            />
            {errors.childAge && (
              <p className="text-xs text-brand-red mt-1" role="alert">{errors.childAge.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="compact-courseInterest" className="sr-only">Course</label>
            <select
              id="compact-courseInterest"
              {...register('courseInterest')}
              aria-invalid={errors.courseInterest ? 'true' : 'false'}
              className={`w-full px-4 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
            >
              <option value="not-sure">Select Course Interest</option>
              <option value="phonics-reading">Phonics Reading</option>
              <option value="spelling-rules">Spelling Rules</option>
              <option value="public-speaking">Public Speaking</option>
              <option value="not-sure">Not Sure (Request Assessment)</option>
            </select>
            {errors.courseInterest && (
              <p className="text-xs text-brand-red mt-1" role="alert">{errors.courseInterest.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div className="md:col-span-3">
            <label htmlFor="compact-email" className="sr-only">Email Address</label>
            <input
              id="compact-email"
              type="email"
              placeholder="Email Address"
              {...register('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
              className={`w-full px-4 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
            />
            {errors.email && (
              <p className="text-xs text-brand-red mt-1" role="alert">{errors.email.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-orange text-white font-inter font-semibold py-2 px-4 rounded-xl hover:bg-brand-orange/95 focus:ring-2 focus:ring-brand-orange transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-md text-sm"
          >
            {isSubmitting ? 'Loading...' : '🦁 Connect WhatsApp'}
          </button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`p-6 md:p-8 rounded-3xl ${bgClasses} space-y-5`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="parentName" className={`block font-inter text-sm font-bold mb-2 ${labelColorClass}`}>
            Parent&apos;s Full Name
          </label>
          <input
            id="parentName"
            type="text"
            placeholder="Leo Lion"
            {...register('parentName')}
            aria-invalid={errors.parentName ? 'true' : 'false'}
            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
          />
          {errors.parentName && (
            <p className="text-xs text-brand-red mt-1 font-semibold" role="alert">{errors.parentName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="childName" className={`block font-inter text-sm font-bold mb-2 ${labelColorClass}`}>
            Child&apos;s Full Name
          </label>
          <input
            id="childName"
            type="text"
            placeholder="Ellie Elephant"
            {...register('childName')}
            aria-invalid={errors.childName ? 'true' : 'false'}
            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
          />
          {errors.childName && (
            <p className="text-xs text-brand-red mt-1 font-semibold" role="alert">{errors.childName.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label htmlFor="childAge" className={`block font-inter text-sm font-bold mb-2 ${labelColorClass}`}>
            Child&apos;s Age (4-15)
          </label>
          <input
            id="childAge"
            type="number"
            placeholder="6"
            {...register('childAge')}
            aria-invalid={errors.childAge ? 'true' : 'false'}
            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
          />
          {errors.childAge && (
            <p className="text-xs text-brand-red mt-1 font-semibold" role="alert">{errors.childAge.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={`block font-inter text-sm font-bold mb-2 ${labelColorClass}`}>
            WhatsApp Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="9876543210"
            {...register('phone')}
            aria-invalid={errors.phone ? 'true' : 'false'}
            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
          />
          {errors.phone && (
            <p className="text-xs text-brand-red mt-1 font-semibold" role="alert">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="courseInterest" className={`block font-inter text-sm font-bold mb-2 ${labelColorClass}`}>
            Course Interest
          </label>
          <select
            id="courseInterest"
            {...register('courseInterest')}
            aria-invalid={errors.courseInterest ? 'true' : 'false'}
            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
          >
            <option value="not-sure">Select Course</option>
            <option value="phonics-reading">Phonics & Reading</option>
            <option value="spelling-rules">Spelling Rules</option>
            <option value="public-speaking">Public Speaking</option>
            <option value="not-sure">Not Sure (Request Assessment)</option>
          </select>
          {errors.courseInterest && (
            <p className="text-xs text-brand-red mt-1 font-semibold" role="alert">{errors.courseInterest.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className={`block font-inter text-sm font-bold mb-2 ${labelColorClass}`}>
          Email Address
        </label>
        <input
          id="email"
          type="email"
          placeholder="parent@example.com"
          {...register('email')}
          aria-invalid={errors.email ? 'true' : 'false'}
          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
        />
        {errors.email && (
          <p className="text-xs text-brand-red mt-1 font-semibold" role="alert">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={`block font-inter text-sm font-bold mb-2 ${labelColorClass}`}>
          Special Requests / Message (Optional)
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="Tell us about your child's learning goals or any questions you have..."
          {...register('message')}
          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-navy transition ${inputBgClass}`}
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand-orange text-white font-inter font-semibold py-3.5 px-6 rounded-full hover:bg-brand-orange/90 focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-md text-base"
      >
        {isSubmitting ? 'Submitting...' : '🦁 Book FREE Trial Session via WhatsApp'}
      </button>
    </form>
  );
}

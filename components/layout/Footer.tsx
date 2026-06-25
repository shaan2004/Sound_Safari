'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918122988890';
  
  if (pathname.startsWith('/admin-sudsfi')) return null;

  return (
    <footer className="relative bg-brand-green text-white pt-16 pb-8">
      {/* Wave SVG separator pointing upwards */}
      <div className="absolute top-0 left-0 w-full leading-none -translate-y-[99%] z-0">
        <svg
          className="block w-full h-[40px] sm:h-[80px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#1B6B2E"
            d="M0,160L48,160C96,160,192,160,288,144C384,128,480,96,576,90.7C672,85,768,107,864,138.7C960,171,1056,213,1152,208C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Academy Bio */}
          <div className="space-y-4">
            <Link href="/" className="inline-block bg-white p-2.5 rounded-2xl">
              <Image
                src="/ssa_logo.png"
                alt="Sound Safari Academy"
                width={96}
                height={120}
                quality={70}
                sizes="120px"
                className="w-auto h-10 object-contain"
              />
            </Link>
            <p className="text-white/90 text-sm font-inter leading-relaxed">
              Explore Words. Speak Confidently. Shine Bright! Sound Safari Academy provides premium live online language coaching in Phonics, Spelling, and Public Speaking for children aged 5–15.
            </p>
            <p className="text-white/70 text-xs font-inter leading-relaxed mt-1">
              Empowering young readers across India — founded in Coimbatore
            </p>
          </div>

          {/* Column 2: Our Expeditions */}
          <div>
            <h3 className="font-sniglet font-bold text-lg text-brand-gold mb-5">Learning Journeys</h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li>
                <Link href="/courses/phonics-reading" className="hover:text-brand-gold hover:underline transition">
                  Phonics Reading
                </Link>
              </li>
              <li>
                <Link href="/courses/spelling-rules" className="hover:text-brand-gold hover:underline transition">
                  Spelling Rules
                </Link>
              </li>
              <li>
                <Link href="/courses/public-speaking" className="hover:text-brand-gold hover:underline transition">
                  Public Speaking
                </Link>
              </li>
              <li>
                <Link href="/courses/all-in-one-crash-course" className="hover:text-brand-gold hover:underline transition">
                  All-in-One Crash Course
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-gold hover:underline transition">
                  Free Placement Evaluation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h3 className="font-sniglet font-bold text-lg text-brand-gold mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li>
                <Link href="/" className="hover:text-brand-gold hover:underline transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-gold hover:underline transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-gold hover:underline transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-gold hover:underline transition">
                  Blog
                </Link>
              </li>
              <li>
                <a href="tel:+918122988890" className="hover:text-brand-gold hover:underline transition">
                  Phone: +91 81229 88890
                </a>
              </li>
              <li>
                <a href="mailto:soundsafariacademy@gmail.com" className="hover:text-brand-gold hover:underline transition text-xs break-all">
                  Email: soundsafariacademy@gmail.com
                </a>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-brand-gold hover:underline transition">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div className="space-y-4 text-sm text-white/90">
            <h3 className="font-sniglet font-bold text-lg text-brand-gold mb-5">Contact the Camp</h3>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-brand-gold transition">
                +91 81229 88890
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <a href="mailto:soundsafariacademy@gmail.com" className="hover:underline hover:text-brand-gold transition">
                soundsafariacademy@gmail.com
              </a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <span>Spring Field Rivera, Ondipudhur,<br />Coimbatore, Tamil Nadu</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <span>Daily: 9 AM – 9 PM</span>
            </div>
          </div>
        </div>

        {/* Local SEO crawlable text */}
        <p className="text-xs text-white/50 text-center mt-4">
          Sound Safari Academy — Online Phonics, Spelling &amp; Public Speaking Classes for Kids.
          Serving students across India via Google Meet.{' '}
          Based in Coimbatore, Tamil Nadu.{' '}
          <a href="mailto:soundsafariacademy@gmail.com" className="underline hover:text-white/80">
            soundsafariacademy@gmail.com
          </a>
          {' '}| Open Daily 9 AM – 9 PM
        </p>

        {/* Bottom footer divider */}
        <hr className="border-white/10 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-white/80 gap-4">
          <p>© {new Date().getFullYear()} Sound Safari Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

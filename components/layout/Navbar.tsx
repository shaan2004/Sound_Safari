'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';

const courseData = [
  { title: 'Phonics Foundation', href: '/courses/phonics-reading',  color: 'text-brand-navy',   dot: 'bg-brand-navy'   },
  { title: 'Spelling Rules',     href: '/courses/spelling-rules',   color: 'text-brand-green',  dot: 'bg-brand-green'  },
  { title: 'Public Speaking',    href: '/courses/public-speaking',  color: 'text-brand-orange', dot: 'bg-brand-orange' },
  { title: 'All-in-One Crash Course', href: '/courses/all-in-one-crash-course', color: 'text-brand-gold', dot: 'bg-brand-gold' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileCoursesOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  if (pathname.startsWith('/admin-sudsfi')) return null;

  return (
    <>
    <header
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-1'
          : 'bg-brand-bg/90 backdrop-blur-sm py-2'
      }`}
    >
      {/* Skip Link */}
      <a
        href="#main-content"
        className="absolute top-[-100px] left-4 bg-brand-orange text-white px-4 py-2 rounded-md z-[100] transition-all focus:top-4"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center focus:ring-2 focus:ring-brand-navy rounded-xl -ml-2">
          <Image
            src="/ssa_logo.png"
            alt="Sound Safari Academy Logo"
            width={80}
            height={100}
            priority
            quality={70}
            sizes="(max-width: 640px) 64px, 80px"
            className="w-auto h-16 sm:h-20 object-contain"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-10">
          <Link
            href="/"
            className={`font-inter font-semibold text-base transition-colors ${
              pathname === '/' ? 'text-brand-orange' : 'text-brand-navy hover:text-brand-orange'
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`font-inter font-semibold text-base transition-colors ${
              pathname === '/about' ? 'text-brand-orange' : 'text-brand-navy hover:text-brand-orange'
            }`}
          >
            About
          </Link>

          {/* Hover Dropdown for Courses */}
          <div
            className="relative"
            onMouseEnter={() => {
              if (leaveTimer.current) clearTimeout(leaveTimer.current);
              setDropdownOpen(true);
            }}
            onMouseLeave={() => {
              leaveTimer.current = setTimeout(() => setDropdownOpen(false), 150);
            }}
          >
            {/* Courses — click goes to /courses, hover opens dropdown */}
            <Link
              href="/courses"
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => {
                leaveTimer.current = setTimeout(() => setDropdownOpen(false), 150);
              }}
              className={`flex items-center gap-1 font-inter font-semibold text-base transition-colors focus:outline-none ${
                pathname.startsWith('/courses') ? 'text-brand-orange' : 'text-brand-navy hover:text-brand-orange'
              }`}
            >
              Courses <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </Link>

            {dropdownOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 w-52 z-50"
                onMouseEnter={() => {
                  if (leaveTimer.current) clearTimeout(leaveTimer.current);
                }}
                onMouseLeave={() => {
                  leaveTimer.current = setTimeout(() => setDropdownOpen(false), 150);
                }}
              >
                {courseData.map((course) => (
                  <Link
                    key={course.href}
                    href={course.href}
                    onClick={() => setDropdownOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 hover:bg-brand-bg transition-colors group`}
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 ${course.dot}`} />
                    <span className={`font-inter font-semibold text-sm text-gray-700 group-hover:${course.color} transition-colors`}>
                      {course.title}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/blog"
            className={`font-inter font-semibold text-base transition-colors ${
              pathname.startsWith('/blog') ? 'text-brand-orange' : 'text-brand-navy hover:text-brand-orange'
            }`}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className={`font-inter font-semibold text-base transition-colors ${
              pathname === '/contact' ? 'text-brand-orange' : 'text-brand-navy hover:text-brand-orange'
            }`}
          >
            Contact
          </Link>
          
          <span className="h-4 w-px bg-gray-200 hidden xl:inline-block" />

          <a
            href="tel:+918122988890"
            className="font-inter font-semibold text-sm text-brand-green hover:text-brand-orange transition-colors hidden xl:flex items-center gap-1"
          >
            📞 +91 81229 88890
          </a>

          <a
            href="mailto:soundsafariacademy@gmail.com"
            className="font-inter font-semibold text-sm text-brand-navy/80 hover:text-brand-orange transition-colors hidden xl:flex items-center gap-1"
          >
            ✉️ soundsafariacademy@gmail.com
          </a>
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block ml-2">
          <Link
            href="/contact"
            className="bg-brand-navy text-white font-inter font-semibold px-7 py-2.5 rounded-full hover:bg-brand-navy/90 transition shadow-md hover:shadow-lg focus:ring-2 focus:ring-brand-navy focus:ring-offset-2"
          >
            Book Free Trial
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="text-brand-navy hover:text-brand-orange p-2 rounded-xl focus:ring-2 focus:ring-brand-navy"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile drawer (Outside header to avoid stacking context clip) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 top-[70px] bg-[#FDFBF5] z-[999] overflow-y-auto border-t border-gray-100 flex flex-col p-6 pt-8 pb-32 space-y-6">
          <nav className="flex flex-col space-y-5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-inter font-semibold text-xl py-2 ${
                pathname === '/' ? 'text-brand-orange' : 'text-brand-navy'
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-inter font-semibold text-xl py-2 ${
                pathname === '/about' ? 'text-brand-orange' : 'text-brand-navy'
              }`}
            >
              About Us
            </Link>

            {/* Mobile Courses Accordion */}
            <div>
              <button
                onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
                className="w-full flex items-center justify-between font-inter font-semibold text-xl text-brand-navy py-2"
              >
                <span>Courses</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileCoursesOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileCoursesOpen && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 border-brand-gold/30">
                  {courseData.map((course) => (
                    <Link
                      key={course.href}
                      href={course.href}
                      onClick={() => {
                        setMobileCoursesOpen(false);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 py-2.5 font-inter font-semibold text-base ${course.color} hover:text-brand-orange transition-colors`}
                    >
                      <span className={`w-2 h-2 rounded-full shrink-0 ${course.dot}`} />
                      {course.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-inter font-semibold text-xl py-2 ${
                pathname.startsWith('/blog') ? 'text-brand-orange' : 'text-brand-navy'
              }`}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-inter font-semibold text-xl py-2 ${
                pathname === '/contact' ? 'text-brand-orange' : 'text-brand-navy'
              }`}
            >
              Contact
            </Link>

            <div className="pt-4 border-t border-gray-100/60 flex flex-col space-y-3">
              <a
                href="tel:+918122988890"
                className="font-inter font-medium text-base text-brand-green flex items-center gap-2"
              >
                📞 +91 81229 88890
              </a>
              <a
                href="mailto:soundsafariacademy@gmail.com"
                className="font-inter font-medium text-base text-brand-navy/80 flex items-center gap-2"
              >
                ✉️ soundsafariacademy@gmail.com
              </a>
            </div>
          </nav>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full bg-brand-navy text-white text-center font-inter font-semibold py-3.5 rounded-full hover:bg-brand-navy/90 block shadow-md"
          >
            Book Free Trial
          </Link>
        </div>
      )}
    </>
  );
}

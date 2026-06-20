'use client';

import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.5,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 260, damping: 20 },
  },
};

import { usePathname } from 'next/navigation';

export default function SocialFloat() {
  const pathname = usePathname();
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918122988890';

  if (pathname.startsWith('/admin-sudsfi')) {
    return null;
  }
  
  const socials = [
    {
      name: 'WhatsApp',
      href: `https://wa.me/${whatsappNumber}`,
      bgClass: 'bg-[#25D366]',
      ariaLabel: 'Chat with us on WhatsApp',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.488 1.459 5.407 1.46h.007c5.567 0 10.101-4.524 10.104-10.082.002-2.693-1.043-5.225-2.943-7.127-1.9-1.902-4.43-2.95-7.132-2.951-5.567 0-10.103 4.524-10.106 10.083-.001 1.937.499 3.829 1.451 5.432l-.955 3.486 3.572-.937zm11.306-6.491c-.26-.13-1.539-.759-1.777-.846-.239-.087-.413-.13-.587.13-.174.26-.673.846-.825 1.019-.152.174-.304.195-.564.065-.26-.13-1.097-.404-2.09-1.288-.773-.689-1.294-1.54-1.446-1.8-.152-.26-.016-.4.113-.529.117-.117.26-.304.39-.456.13-.152.174-.26.26-.434.087-.174.043-.326-.022-.456-.065-.13-.587-1.41-.804-1.93-.211-.509-.444-.439-.607-.439-.157-.001-.337-.001-.518-.001-.18 0-.477.068-.727.34-.25.272-.955.933-.955 2.274 0 1.341.977 2.637 1.113 2.82.136.184 1.922 2.936 4.657 4.114.65.28 1.157.447 1.55.573.654.207 1.25.178 1.72.108.524-.078 1.539-.628 1.756-1.235.217-.607.217-1.127.152-1.235-.064-.108-.239-.17-.499-.3z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/soundsafariacademy',
      bgClass: 'bg-gradient-to-tr from-[#833AB4] via-[#FD1D1D] to-[#F77737]',
      ariaLabel: 'Follow us on Instagram',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/soundsafariacademy',
      bgClass: 'bg-[#1877F2]',
      ariaLabel: 'Follow us on Facebook',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'Twitter / X',
      href: 'https://twitter.com/soundsafariacademy',
      bgClass: 'bg-[#000000]',
      ariaLabel: 'Follow us on Twitter X',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed bottom-6 right-4 z-50 flex flex-col gap-3.5"
    >
      {socials.map((social) => (
        <motion.a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          variants={itemVariants}
          aria-label={social.ariaLabel}
          className={`group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full text-white shadow-lg ${social.bgClass} hover:scale-110 focus:ring-2 focus:ring-brand-navy focus:ring-offset-2 transition-transform duration-200`}
        >
          {social.icon}

          {/* Label (hidden on mobile, slides in on hover for desktop) */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-brand-navy text-white text-xs font-inter font-semibold px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 shadow-md border border-brand-gold/10 whitespace-nowrap hidden sm:block">
            {social.name}
          </span>
        </motion.a>
      ))}
    </motion.div>
  );
}

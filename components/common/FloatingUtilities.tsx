'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const SocialFloat = dynamic(() => import('./SocialFloat'), { ssr: false });
const EnquiryPopup = dynamic(() => import('./EnquiryPopup'), { ssr: false });

export default function FloatingUtilities() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const handleTrigger = () => {
      setShouldRender(true);
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener('scroll', handleTrigger);
      window.removeEventListener('touchstart', handleTrigger);
      window.removeEventListener('mousemove', handleTrigger);
      window.removeEventListener('keydown', handleTrigger);
    };

    window.addEventListener('scroll', handleTrigger, { once: true, passive: true });
    window.addEventListener('touchstart', handleTrigger, { once: true, passive: true });
    window.addEventListener('mousemove', handleTrigger, { once: true, passive: true });
    window.addEventListener('keydown', handleTrigger, { once: true, passive: true });

    return cleanup;
  }, []);

  if (!shouldRender) return null;

  return (
    <>
      <SocialFloat />
      <EnquiryPopup />
    </>
  );
}

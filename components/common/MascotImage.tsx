'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';

const DotLottieReact = dynamic(
  () => import('@lottiefiles/dotlottie-react').then((mod) => mod.DotLottieReact),
  { ssr: false }
);

interface MascotImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  animation?: 'bounce' | 'wiggle' | 'none';
  className?: string;
  priority?: boolean;
}

export default function MascotImage({
  src,
  alt,
  width,
  height,
  animation = 'bounce',
  className = '',
  priority = false,
}: MascotImageProps) {
  const isLottie = src.endsWith('.lottie');
  const isVideo = src.endsWith('.mp4');
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isLottie && !isVideo) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' } // Pre-load 200px before viewport
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      observer.disconnect();
    };
  }, [isLottie, isVideo]);

  useEffect(() => {
    if (isVideo && isInView && videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log('Autoplay prevented:', error);
        });
      }
    }
  }, [isVideo, isInView, src]);

  const getAnimationClass = () => {
    if (isLottie || isVideo) return ''; // Lottie files and video files animate internally
    if (animation === 'bounce') return 'animate-bounce-slow';
    if (animation === 'wiggle') return 'animate-wiggle';
    return '';
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none pointer-events-none ${getAnimationClass()} ${className}`}
      style={{ minWidth: width, minHeight: height }}
    >
      {isLottie ? (
        <div style={{ width: width, height: height }} className="flex items-center justify-center max-w-full">
          {isInView && (
            <DotLottieReact
              src={src}
              loop
              autoplay
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </div>
      ) : isVideo ? (
        <div style={{ width: width, height: height }} className="flex items-center justify-center overflow-hidden mix-blend-multiply rounded-xl">
          {isInView && (
            <video
              ref={videoRef}
              src={src}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain scale-[1.35] transform-gpu"
            />
          )}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className="object-contain"
        />
      )}
    </div>
  );
}

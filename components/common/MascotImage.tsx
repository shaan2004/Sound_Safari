'use client';

import React, { useEffect, useRef } from 'react';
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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log('Autoplay prevented:', error);
        });
      }
    }
  }, [isVideo, src]);

  const getAnimationClass = () => {
    if (isLottie || isVideo) return ''; // Lottie files and video files animate internally, so we don't apply CSS bounces
    if (animation === 'bounce') return 'animate-bounce-slow';
    if (animation === 'wiggle') return 'animate-wiggle';
    return '';
  };

  return (
    <div className={`relative select-none pointer-events-none ${getAnimationClass()} ${className}`}>
      {isLottie ? (
        <div style={{ width: width, height: height }} className="flex items-center justify-center max-w-full">
          <DotLottieReact
            src={src}
            loop
            autoplay
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      ) : isVideo ? (
        <div style={{ width: width, height: height }} className="flex items-center justify-center overflow-hidden mix-blend-multiply rounded-xl">
          <video
            ref={videoRef}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain scale-[1.35] transform-gpu"
          />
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

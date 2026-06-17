'use client';

import React from 'react';

export default function TrustStrip() {
  const stats = [
    { label: '500+ Kids Enrolled', emoji: '🧒' },
    { label: '3 Expert Programs', emoji: '🗺️' },
    { label: 'Live Small-Group Sessions', emoji: '📹' },
    { label: 'Coimbatore-Based | Pan-India Online', emoji: '🌍' },
  ];

  return (
    <div className="bg-brand-navy border-b-4 border-brand-gold py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 items-center gap-4 overflow-x-auto md:overflow-visible py-3 pb-5 md:pb-3 md:py-3 scrollbar-none whitespace-nowrap md:whitespace-normal">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-3.5 bg-white/10 border border-white/20 rounded-2xl px-5 py-4 shadow-sm hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)] hover:border-brand-gold hover:bg-white/15 hover:-translate-y-1 transition-all duration-300 min-w-[260px] md:min-w-0 cursor-default group"
            >
              <div className="text-2xl shrink-0 p-2.5 bg-white/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                {stat.emoji}
              </div>
              <div className="flex flex-col">
                <span className="font-sniglet font-bold text-white text-sm sm:text-base leading-snug whitespace-normal">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

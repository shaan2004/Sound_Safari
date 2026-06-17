'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabelledby?: string;
}

export default function SectionWrapper({
  children,
  className = '',
  id,
  ariaLabelledby,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledby}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

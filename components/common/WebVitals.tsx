'use client';

import { useReportWebVitals } from 'next/web-vitals';

export default function WebVitals() {
  useReportWebVitals((metric) => {
    // Logs Core Web Vitals to help monitor performance
    if (process.env.NODE_ENV === 'development') {
      console.log('Web Vital Metric:', metric);
    }
  });

  return null;
}

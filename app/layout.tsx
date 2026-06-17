import type { Metadata } from 'next';
import { Inter, Playpen_Sans } from 'next/font/google';
import dynamic from 'next/dynamic';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WebVitals from '@/components/common/WebVitals';
import { getOrganizationSchema } from '@/lib/schema';

// Setup Google Fonts with variables to prevent FOUT
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const playpen = Playpen_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-playpen',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://soundsafariacademy.com'),
  title: {
    default: 'Sound Safari Academy | Online Phonics, Spelling & Public Speaking Classes for Kids',
    template: '%s | Sound Safari Academy',
  },
  description:
    'Transform your child into a fluent reader and confident speaker with live classes for small groups (5-10 kids) via Google Meet. Expert-led Phonics, Spelling, and Public Speaking programs for ages 5–15.',
  keywords: [
    'online phonics classes for kids',
    'spelling classes for children online',
    'public speaking classes for kids',
    'English reading tutor for beginners',
    'kids language classes Coimbatore',
    'online kids academy India',
    'live small-group reading class for child',
    'phonics reading program ages 5 15',
    'confident speaking classes for children',
    'elocution classes for school students',
  ],
  authors: [{ name: 'Sound Safari Academy' }],
  creator: 'Sound Safari Academy',
  publisher: 'Sound Safari Academy',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://soundsafariacademy.com',
    siteName: 'Sound Safari Academy',
    title: 'Sound Safari Academy | Online Kids Language Classes',
    description:
      'Live Phonics, Spelling & Public Speaking coaching for small groups (5-10 kids) aged 5–15. Book a FREE 1-on-1 placement session over Google Meet today!',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sound Safari Academy — Online Phonics, Spelling and Public Speaking Classes for Kids',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sound Safari Academy | Online Kids Language Classes',
    description: 'Live Phonics, Spelling & Public Speaking coaching for small groups (5-10 kids) aged 5–15.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'GOOGLE_SEARCH_CONSOLE_TOKEN', // Replace after GSC setup
  },
  alternates: {
    canonical: 'https://soundsafariacademy.com',
  },
};

// Lazy load dynamic client components
const SocialFloat = dynamic(() => import('@/components/common/SocialFloat'), { ssr: false });
const EnquiryPopup = dynamic(() => import('@/components/common/EnquiryPopup'), { ssr: false });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = getOrganizationSchema();

  return (
    <html lang="en" className={`${inter.variable} ${playpen.variable} h-full scroll-smooth`}>
      <head>
        {/* Organization JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="flex flex-col min-h-screen bg-brand-bg text-gray-800 font-inter antialiased">
        <WebVitals />
        <Toaster position="top-center" reverseOrder={false} />
        
        <Navbar />
        
        {/* Main Content Area */}
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        
        <Footer />
        
        {/* Floating Utilities */}
        <SocialFloat />
        <EnquiryPopup />
      </body>
    </html>
  );
}

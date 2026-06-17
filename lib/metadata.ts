import { Metadata } from 'next';

const defaultUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://soundsafariacademy.com';

interface MetadataParams {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  ogImage?: string;
}

export function constructMetadata({
  title,
  description,
  keywords = [],
  path = '',
  ogImage = '/og-image.jpg',
}: MetadataParams): Metadata {
  const url = `${defaultUrl}${path}`;
  const defaultKeywords = [
    'kids phonics classes',
    'children spelling tutor',
    'public speaking for kids',
    'online language classes for kids',
    'Coimbatore kids academy',
    'Sound Safari Academy',
    'phonics reading',
    'spelling rules'
  ];

  return {
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    metadataBase: new URL(defaultUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Sound Safari Academy',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

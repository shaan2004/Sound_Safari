const defaultUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://soundsafariacademy.com';
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918122988890';

// ── Organization + LocalBusiness + EducationalOrganization ───────────────────
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness', 'EducationalOrganization'],
    name: 'Sound Safari Academy',
    url: defaultUrl,
    logo: `${defaultUrl}/logo.png`,
    image: `${defaultUrl}/og-image.jpg`,
    description:
      'Sound Safari Academy is an immersive online learning platform offering live 1-on-1 coaching in Phonics Reading, Spelling Rules, and Public Speaking for children aged 5–15.',
    email: 'soundsafariacademy@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Spring Field Rivera, Ondipudhur',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
        ],
        opens: '09:00',
        closes: '21:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        description: 'Public Holidays',
        opens: '10:00',
        closes: '18:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'soundsafariacademy@gmail.com',
      contactType: 'customer service',
      availableLanguage: ['English', 'Tamil'],
    },
    sameAs: [
      'https://www.facebook.com/soundsafariacademy',
      'https://www.instagram.com/soundsafariacademy',
      'https://twitter.com/soundsafari',
      `https://wa.me/${whatsappNumber}`,
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Learning Expeditions',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Phonics Reading' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Spelling Rules' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Public Speaking' } },
      ],
    },
  };
}

// ── LocalBusiness (Contact page) ─────────────────────────────────────────────
export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Sound Safari Academy',
    email: 'soundsafariacademy@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Spring Field Rivera, Ondipudhur',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '21:00',
      },
    ],
    url: defaultUrl,
    description: 'Online language coaching for children via Google Meet',
  };
}

// ── FAQ Page ──────────────────────────────────────────────────────────────────
export function getFAQPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// ── Course (with instances) ───────────────────────────────────────────────────
export function getCourseSchema(courseName: string, description: string, providerName = 'Sound Safari Academy') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: courseName,
    description,
    provider: {
      '@type': 'Organization',
      name: providerName,
      url: defaultUrl,
    },
  };
}

export function getCourseSchemaFull(
  courseName: string,
  description: string,
  levels: string[],
  educationalLevel = 'Beginner',
  audienceType = 'Children aged 5–15'
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: courseName,
    description,
    provider: {
      '@type': 'Organization',
      name: 'Sound Safari Academy',
      url: defaultUrl,
    },
    hasCourseInstance: levels.map((l) => ({
      '@type': 'CourseInstance',
      name: l,
      courseMode: 'online',
    })),
    inLanguage: 'en',
    educationalLevel,
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'student',
      audienceType,
    },
  };
}

// ── Breadcrumb ────────────────────────────────────────────────────────────────
export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item.startsWith('http') ? item.item : `${defaultUrl}${item.item}`,
    })),
  };
}

// ── BlogPosting ───────────────────────────────────────────────────────────────
export function getBlogPostingSchema(article: {
  h1: string;
  metaDescription: string;
  publishDate: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.h1,
    description: article.metaDescription,
    datePublished: article.publishDate,
    dateModified: article.publishDate,
    author: {
      '@type': 'Organization',
      name: 'Sound Safari Academy',
      url: defaultUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Sound Safari Academy',
      logo: {
        '@type': 'ImageObject',
        url: `${defaultUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${defaultUrl}/blog/${article.slug}`,
    },
    keywords: ['phonics', 'reading', 'kids', 'children', 'language learning'],
    inLanguage: 'en-IN',
    image: `${defaultUrl}/og-image.jpg`,
  };
}

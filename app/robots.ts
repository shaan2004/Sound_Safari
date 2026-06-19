import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin-portal/', '/admin-portal/*'],
    },
    sitemap: 'https://soundsafariacademy.com/sitemap.xml',
  };
}

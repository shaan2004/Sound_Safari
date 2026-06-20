import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin-sudsfi/', '/admin-sudsfi/*'],
    },
    sitemap: 'https://soundsafariacademy.com/sitemap.xml',
  };
}

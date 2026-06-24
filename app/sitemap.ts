import type { MetadataRoute } from 'next';
import dbConnect from '@/lib/db';
import { BlogPost } from '@/models/BlogPost';
import { subCoursesData } from '@/lib/data/subCoursesData';

export const revalidate = 86400; // Cache sitemap for 24 hours

const BASE = 'https://soundsafariacademy.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const coursePages = [
    { url: `${BASE}/courses/phonics-reading`, priority: 0.85, changeFrequency: 'monthly' as const },
    { url: `${BASE}/courses/spelling-rules`, priority: 0.85, changeFrequency: 'monthly' as const },
    { url: `${BASE}/courses/public-speaking`, priority: 0.85, changeFrequency: 'monthly' as const },
  ];

  const subCoursePages: { url: string; priority: number; changeFrequency: 'monthly' }[] = [];
  Object.keys(subCoursesData).forEach((parentSlug) => {
    Object.keys(subCoursesData[parentSlug]).forEach((subSlug) => {
      subCoursePages.push({
        url: `${BASE}/courses/${parentSlug}/${subSlug}`,
        priority: 0.80,
        changeFrequency: 'monthly' as const,
      });
    });
  });

  const staticPages = [
    { url: BASE, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${BASE}/about`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${BASE}/courses`, priority: 0.9, changeFrequency: 'weekly' as const },
    { url: `${BASE}/contact`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog`, priority: 0.9, changeFrequency: 'weekly' as const },
    ...coursePages,
    ...subCoursePages,
  ];

  await dbConnect();
  const articles = await BlogPost.find({ status: 'Published' }).select('slug').lean();

  const dynamicBlogPages = articles.map((article) => ({
    url: `${BASE}/blog/${article.slug}`,
    priority: 0.75,
    changeFrequency: 'monthly' as const,
  }));

  const allPages = [...staticPages, ...dynamicBlogPages];

  return allPages.map((p) => ({
    ...p,
    lastModified: new Date().toISOString(),
  }));
}

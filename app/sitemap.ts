import type { MetadataRoute } from 'next';

const BASE = 'https://soundsafariacademy.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE,                                                                    priority: 1.0,  changeFrequency: 'weekly'  },
    { url: `${BASE}/about`,                                                         priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses`,                                                       priority: 0.9,  changeFrequency: 'weekly'  },
    { url: `${BASE}/contact`,                                                       priority: 0.7,  changeFrequency: 'monthly' },
    { url: `${BASE}/blog`,                                                          priority: 0.9,  changeFrequency: 'weekly'  },
    // Course categories
    { url: `${BASE}/courses/phonics-reading`,                                       priority: 0.85, changeFrequency: 'monthly' },
    { url: `${BASE}/courses/phonics-reading/letter-sounds`,                         priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/phonics-reading/words-sentences`,                       priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/phonics-reading/pronunciation-fluency`,                 priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/spelling-rules`,                                        priority: 0.85, changeFrequency: 'monthly' },
    { url: `${BASE}/courses/spelling-rules/spelling-accuracy`,                      priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/spelling-rules/word-formation`,                         priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/spelling-rules/rules-mastery`,                          priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/public-speaking`,                                       priority: 0.85, changeFrequency: 'monthly' },
    { url: `${BASE}/courses/public-speaking/speaking-confidence`,                   priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/public-speaking/grammar-communication`,                 priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${BASE}/courses/public-speaking/reading-comprehension`,                 priority: 0.8,  changeFrequency: 'monthly' },
    // Blog articles
    { url: `${BASE}/blog/why-is-my-child-guessing-words-when-reading`,              priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/how-to-teach-child-to-blend-sounds`,                       priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/my-kid-struggles-to-read-simple-words`,                    priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/why-does-my-child-mix-up-b-and-d`,                         priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/fun-ways-to-teach-spelling-rules`,                         priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/spelling-help-for-3rd-grader`,                             priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/how-to-help-shy-child-speak-up-in-class`,                  priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/activities-to-build-confidence-in-speaking-for-kids`,      priority: 0.75, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/why-is-my-child-scared-to-speak-in-front-of-people`,       priority: 0.75, changeFrequency: 'monthly' },
  ] as MetadataRoute.Sitemap;

  return staticPages.map((p) => ({
    ...p,
    lastModified: new Date().toISOString(),
  }));
}

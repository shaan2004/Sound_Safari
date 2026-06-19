export type ArticleCategory = 'phonics' | 'spelling' | 'speaking' | 'crash-course';

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: ArticleCategory;
  searchIntent: 'informational' | 'transactional' | 'navigational';
  publishDate: string;
  readTime: number;
  h1: string;
  intro: string;
  ctaText: string;
  ctaLink: string;
};

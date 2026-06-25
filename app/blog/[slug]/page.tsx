import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import dbConnect from '@/lib/db';
import { BlogPost } from '@/models/BlogPost';
import { getBreadcrumbSchema, getFAQPageSchema } from '@/lib/schema';

export const revalidate = 3600; // ISR: Revalidate every hour

export async function generateStaticParams() {
  try {
    await dbConnect();
    const articles = await BlogPost.find({ status: 'Published' }).select('slug').lean();
    return articles.map((a) => ({ slug: a.slug }));
  } catch (err) {
    // If DB is unreachable at build time, return empty array
    // Pages will be generated on-demand via ISR
    return [];
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  await dbConnect();
  const article = await BlogPost.findOne({ slug: params.slug, status: 'Published' }).lean();
  if (!article) return {};
  
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: { canonical: `https://soundsafariacademy.com/blog/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.metaTitle,
      description: article.metaDescription,
      publishedTime: new Date(article.publishDate).toISOString(),
      authors: ['Sound Safari Academy'],
      images: [{ url: article.featuredImage ? `/api/blog/image/${article.slug}.png` : '/og-image.jpg', width: 1200, height: 630 }],
    },
  };
}

const categoryConfig: Record<string, any> = {
  'phonics-reading': { label: 'Phonics & Reading', pill: 'category-pill category-pill-phonics', emoji: '📚' },
  'spelling-rules': { label: 'Spelling Help', pill: 'category-pill category-pill-spelling', emoji: '✏️' },
  'public-speaking': { label: 'Speaking Confidence', pill: 'category-pill category-pill-speaking', emoji: '🎤' },
  'all-in-one-crash-course': { label: 'Crash Course Mastery', pill: 'category-pill bg-brand-gold/20 text-brand-navy border border-brand-gold/30', emoji: '🚀' },
};

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  await dbConnect();
  const article = await BlogPost.findOne({ slug: params.slug, status: 'Published' }).lean();
  if (!article) notFound();

  const related = await BlogPost.find({ 
    courseCategory: article.courseCategory, 
    slug: { $ne: article.slug },
    status: 'Published' 
  }).limit(3).lean();

  const config = categoryConfig[article.courseCategory];

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Blog', item: '/blog' },
    { name: article.title, item: `/blog/${article.slug}` },
  ]);

  const articleFAQs = [
    { question: `Is it normal for children to struggle with ${article.courseCategory === 'phonics-reading' ? 'reading' : article.courseCategory === 'spelling-rules' ? 'spelling' : 'speaking in public'}?`, answer: `Yes — many children face challenges in this area. The key is identifying the specific gap early and addressing it with targeted, structured support rather than generic practice.` },
    { question: 'How quickly can my child improve with structured coaching?', answer: 'Most children show measurable improvement within 6–8 weeks of consistent live online coaching sessions. A personalised placement assessment helps identify exactly where to start for fastest progress.' },
    { question: 'What does a free placement session involve?', answer: 'A live, 15-minute 1-on-1 session over Google Meet where our coach assesses your child\'s current level through friendly, game-like activities — no tests, no pressure. You receive a personalised recommendation immediately after.' },
  ];

  const faqSchema = getFAQPageSchema(articleFAQs);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-36">
        {/* Breadcrumb */}
        <nav className="flex gap-2 text-xs text-gray-500 font-inter font-semibold mb-8">
          <Link href="/" className="hover:text-brand-orange">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-brand-orange">Blog</Link>
          <span>/</span>
          <span className="text-brand-navy truncate max-w-[200px]">{article.title}</span>
        </nav>

        {/* Category + Read time */}
        <div className="flex items-center gap-3 mb-6">
          <span className={config.pill}>{config.emoji} {config.label}</span>
          <span className="font-inter text-xs text-gray-400">{article.readTime} min read</span>
          <span className="font-inter text-xs text-gray-400">
            · {new Date(article.publishDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} at {new Date(article.publishDate).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase()}
          </span>
        </div>

        {/* H1 */}
        <h1 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy leading-tight mb-6">
          {article.h1}
        </h1>

        {article.featuredImage && (
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden mb-8 shadow-sm bg-gray-50">
            <Image
              src={`/api/blog/image/${article.slug}.png`}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>
        )}

        {/* Intro */}
        <p className="font-inter text-gray-600 text-lg leading-relaxed mb-8 border-l-4 border-brand-gold pl-5 bg-brand-gold/5 py-4 rounded-r-xl">
          {article.intro}
        </p>

        {/* Article Body */}
        <div className="article-body prose max-w-none" dangerouslySetInnerHTML={{ __html: article.content }} />

        {/* CTA Banner */}
        <div className="article-cta-banner mt-12 bg-brand-navy p-8 rounded-3xl text-white text-center border-b-4 border-brand-gold">
          <h3 className="font-sniglet font-bold text-2xl mb-4">🦁 Book a FREE Live Assessment for Your Child</h3>
          <p className="font-inter text-white/90 mb-6">Our expert coach will evaluate your child 1-on-1 via Google Meet and create a personalised learning path — at no cost to you.</p>
          <Link href={article.ctaLink} className="inline-block bg-brand-orange px-6 py-3 rounded-xl font-bold font-inter shadow-md hover:bg-[#E55A00] transition">
            {article.ctaText}
          </Link>
        </div>

        {/* FAQ Section */}
        <section className="mt-16">
          <h2 className="font-sniglet font-bold text-2xl text-brand-navy mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {articleFAQs.map((faq, i) => (
              <div key={i} className="bg-brand-bg/50 border border-brand-navy/10 rounded-2xl p-5">
                <h3 className="font-inter font-semibold text-sm text-brand-navy mb-2">{faq.question}</h3>
                <p className="font-inter text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-brand-bg py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-sniglet font-bold text-2xl text-brand-navy mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel: any) => (
                <Link key={rel._id.toString()} href={`/blog/${rel.slug}`} className="block bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition group">
                  <span className={`${categoryConfig[rel.courseCategory].pill} mb-3 inline-block`}>{categoryConfig[rel.courseCategory].emoji} {categoryConfig[rel.courseCategory].label}</span>
                  <h3 className="font-sniglet font-bold text-base text-brand-navy group-hover:text-brand-orange transition-colors">{rel.title}</h3>
                  <p className="font-inter text-xs text-gray-400 mt-2">{rel.readTime} min read →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

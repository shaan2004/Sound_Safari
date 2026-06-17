import type { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/common/SectionWrapper';
import { articles, getArticlesByCategory } from '@/lib/blogData';

export const metadata: Metadata = {
  title: 'Parent Resources — Tips on Phonics, Spelling & Speaking',
  description:
    'Free expert articles for parents covering phonics reading help, spelling struggles, and building speaking confidence in children. Written by our learning coaches.',
  alternates: { canonical: 'https://soundsafariacademy.com/blog' },
};

const categoryConfig = {
  phonics: {
    label: 'Phonics & Reading',
    color: 'bg-brand-navy/10 text-brand-navy border-brand-navy/20',
    pill: 'category-pill category-pill-phonics',
    emoji: '📚',
  },
  spelling: {
    label: 'Spelling Help',
    color: 'bg-brand-green/10 text-brand-green border-brand-green/20',
    pill: 'category-pill category-pill-spelling',
    emoji: '✏️',
  },
  speaking: {
    label: 'Speaking Confidence',
    color: 'bg-brand-orange/10 text-brand-orange border-brand-orange/20',
    pill: 'category-pill category-pill-speaking',
    emoji: '🎤',
  },
};

function CTABanner() {
  return (
    <div className="col-span-full bg-brand-navy rounded-3xl p-8 text-center border-b-4 border-brand-gold my-4">
      <p className="font-sniglet font-bold text-xl text-white mb-3">
        🦁 Is your child struggling? Book a FREE 1-on-1 live assessment →
      </p>
      <Link
        href="/contact"
        className="inline-block bg-brand-orange text-white font-inter font-semibold text-sm px-6 py-3 rounded-xl hover:bg-brand-orange/90 transition shadow-md"
      >
        Book Free Assessment
      </Link>
    </div>
  );
}

function ArticleCard({ article }: { article: (typeof articles)[number] }) {
  const config = categoryConfig[article.category];
  return (
    <article className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Coloured top bar */}
      <div className={`h-2 w-full ${article.category === 'phonics' ? 'bg-brand-navy' : article.category === 'spelling' ? 'bg-brand-green' : 'bg-brand-orange'}`} />
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <span className={`${config.pill}`}>{config.emoji} {config.label}</span>
          <span className="font-inter text-xs text-gray-400">{article.readTime} min read</span>
        </div>
        <h3 className="font-sniglet font-bold text-lg text-brand-navy mb-3 leading-snug group-hover:text-brand-orange transition-colors">
          {article.title}
        </h3>
        <p className="font-inter text-gray-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-2">
          {article.metaDescription}
        </p>
        <div className="mt-auto pt-4 border-t border-gray-100">
          <Link
            href={`/blog/${article.slug}`}
            className="font-inter font-semibold text-sm text-brand-navy hover:text-brand-orange hover:underline"
          >
            Read Article →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const phonicsArticles = getArticlesByCategory('phonics');
  const spellingArticles = getArticlesByCategory('spelling');
  const speakingArticles = getArticlesByCategory('speaking');

  // Interleave all articles for the main grid (insert CTA every 3)
  const allArticles = [...phonicsArticles, ...spellingArticles, ...speakingArticles];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-[url('/mascots/blog_hero.png')] bg-cover bg-center bg-no-repeat py-10 lg:py-14">
        {/* Radial gradient overlay: High opacity in the center for text legibility, fading out at the edges so the image is visible */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.6)_50%,rgba(255,255,255,0.1)_100%)]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="flex justify-center gap-2 text-xs text-gray-700 font-semibold font-inter mb-2">
            <Link href="/" className="hover:text-brand-orange">Home</Link>
            <span>/</span>
            <span className="text-brand-navy">Parent Resources</span>
          </div>
          <h1 className="font-sniglet font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-navy leading-tight px-2">
            Parent Resources — <span className="text-highlight">Free Expert Guides</span><br className="hidden md:block" /> for Your Child&apos;s Language Journey
          </h1>
          <p className="font-inter text-gray-800 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-medium mt-3 px-4">
            Written by our certified learning coaches. Practical answers to the questions every parent asks.
          </p>
        </div>
      </section>

      {/* Phonics Section */}
      <SectionWrapper className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-sniglet font-bold text-2xl text-brand-navy mb-2">
            📚 <span className="text-highlight">Phonics &amp; Reading</span>
          </h2>
          <p className="font-inter text-gray-500 text-sm mb-8">Help your child decode words and read with confidence.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {phonicsArticles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Banner 1 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <CTABanner />
      </div>

      {/* Spelling Section */}
      <SectionWrapper className="py-16 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-sniglet font-bold text-2xl text-brand-green mb-2">
            ✏️ <span className="text-highlight-green">Spelling Help</span>
          </h2>
          <p className="font-inter text-gray-500 text-sm mb-8">Fix common spelling struggles with rules that actually stick.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spellingArticles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Banner 2 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <CTABanner />
      </div>

      {/* Speaking Section */}
      <SectionWrapper className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-sniglet font-bold text-2xl text-brand-orange mb-2">
            🎤 <span className="text-highlight-orange">Speaking Confidence</span>
          </h2>
          <p className="font-inter text-gray-500 text-sm mb-8">Build your child&apos;s voice, one gentle step at a time.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {speakingArticles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </SectionWrapper>

      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <CTABanner />
      </div>
    </>
  );
}

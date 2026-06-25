import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SectionWrapper from '@/components/common/SectionWrapper';
import dbConnect from '@/lib/db';
import { BlogPost } from '@/models/BlogPost';

export const revalidate = 3600; // ISR: Revalidate every hour

export const metadata: Metadata = {
  title: 'Parent Resources — Tips on Phonics, Spelling & Speaking',
  description:
    'Free expert articles for parents covering phonics reading help, spelling struggles, and building speaking confidence in children. Written by our learning coaches.',
  alternates: { canonical: 'https://soundsafariacademy.com/blog' },
};

const categoryConfig: Record<string, any> = {
  'phonics-reading': {
    label: 'Phonics & Reading',
    color: 'bg-brand-navy/10 text-brand-navy border-brand-navy/20',
    pill: 'category-pill category-pill-phonics',
    emoji: '📚',
  },
  'spelling-rules': {
    label: 'Spelling Help',
    color: 'bg-brand-green/10 text-brand-green border-brand-green/20',
    pill: 'category-pill category-pill-spelling',
    emoji: '✏️',
  },
  'public-speaking': {
    label: 'Speaking Confidence',
    color: 'bg-brand-orange/10 text-brand-orange border-brand-orange/20',
    pill: 'category-pill category-pill-speaking',
    emoji: '🎤',
  },
  'all-in-one-crash-course': {
    label: 'Crash Course Mastery',
    color: 'bg-brand-gold/10 text-brand-navy border-brand-gold/20',
    pill: 'category-pill bg-brand-gold/20 text-brand-navy border border-brand-gold/30',
    emoji: '🚀',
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

function ArticleCard({ article }: { article: any }) {
  const config = categoryConfig[article.courseCategory];
  return (
    <article className="w-full bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Coloured top bar */}
      <div className={`h-1.5 sm:h-2 w-full ${article.courseCategory === 'phonics-reading' ? 'bg-brand-navy' : article.courseCategory === 'spelling-rules' ? 'bg-brand-green' : article.courseCategory === 'public-speaking' ? 'bg-brand-orange' : 'bg-brand-gold'}`} />

      {article.featuredImage && (
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:h-48 overflow-hidden bg-gray-50 shrink-0 border-b border-gray-100">
          <Image
            src={`/api/blog/image/${article.slug}.png`}
            alt={article.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div className="p-3 sm:p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2 sm:mb-3">
          <span className={`${config.pill} text-[9px] sm:text-xs px-1.5 py-0.5 sm:px-3 sm:py-1`}>{config.emoji} {config.label}</span>
          <span className="font-inter text-[9px] sm:text-xs text-gray-400 shrink-0">{article.readTime} min read</span>
        </div>
        <h3 className="font-sniglet font-bold text-xs sm:text-lg text-brand-navy mb-1.5 sm:mb-3 leading-snug group-hover:text-brand-orange transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="font-inter text-gray-600 text-[10px] sm:text-sm leading-relaxed mb-3 sm:mb-6 flex-grow line-clamp-2">
          {article.metaDescription}
        </p>
        <div className="mt-auto pt-2.5 sm:pt-4 border-t border-gray-100">
          <Link
            href={`/blog/${article.slug}`}
            className="font-inter font-semibold text-[10px] sm:text-sm text-brand-navy hover:text-brand-orange hover:underline"
          >
            Read Article →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function BlogPage() {
  await dbConnect();
  const allArticles = await BlogPost.find({ status: 'Published' }).sort({ publishDate: -1 }).lean();

  return (
    <>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Hero */}
      <section className="relative bg-[url('/mascots/blog_hero.png')] bg-cover bg-center bg-no-repeat pt-12 pb-24 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-44">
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

      {/* Main Blog Feed */}
      <SectionWrapper className="py-12 sm:py-16 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {allArticles.map((article: any) => (
              <ArticleCard key={article._id.toString()} article={article} />
            ))}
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

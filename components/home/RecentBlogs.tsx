import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dbConnect from '@/lib/db';
import { BlogPost } from '@/models/BlogPost';

const categoryConfig: Record<string, { label: string; emoji: string; pill: string }> = {
  'phonics-reading': { label: 'Phonics & Reading', emoji: '📚', pill: 'category-pill category-pill-phonics' },
  'spelling-rules': { label: 'Spelling Help', emoji: '✏️', pill: 'category-pill category-pill-spelling' },
  'public-speaking': { label: 'Speaking Confidence', emoji: '🎤', pill: 'category-pill category-pill-speaking' },
};

export default async function RecentBlogs() {
  await dbConnect();
  const recentArticles = await BlogPost.find({ status: 'Published' })
    .sort({ publishDate: -1 })
    .limit(3)
    .lean();

  return (
    <section className="py-20 bg-[#6B4226] relative overflow-x-clip">
      {/* Wave SVG separator pointing upwards at the top */}
      <div className="absolute top-0 left-0 w-full leading-none -translate-y-[99%] z-0 select-none pointer-events-none">
        <svg
          className="block w-full h-[40px] sm:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#6B4226"
            d="M0,160L48,160C96,160,192,160,288,144C384,128,480,96,576,90.7C672,85,768,107,864,138.7C960,171,1056,213,1152,208C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Wave SVG separator pointing downwards at the bottom */}
      <div className="absolute bottom-0 left-0 w-full leading-none translate-y-[99%] z-10 select-none pointer-events-none">
        <svg
          className="block w-full h-[40px] sm:h-[60px]"
          style={{ transform: 'scaleY(-1)' }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#6B4226"
            d="M0,160L48,160C96,160,192,160,288,144C384,128,480,96,576,90.7C672,85,768,107,864,138.7C960,171,1056,213,1152,208C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Subtle texture */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvc3ZnPg==')] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-white mb-4">
            From Our <span className="text-brand-gold">Safari Journal</span> 📝
          </h2>
          <p className="font-inter text-white/80 text-sm sm:text-base leading-relaxed">
            Expert tips and guides for parents — helping your child read, spell, and speak with confidence.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-8 md:grid md:grid-cols-3 md:overflow-visible md:pb-0 mb-4 md:mb-12 hide-scrollbar px-4 sm:px-6 md:px-0 -mx-4 sm:-mx-6 md:mx-0">
          <style>{`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
          {recentArticles.map((article: any) => {
            const config = categoryConfig[article.courseCategory];
            const barColor =
              article.courseCategory === 'phonics-reading'
                ? 'bg-brand-navy'
                : article.courseCategory === 'spelling-rules'
                ? 'bg-brand-green'
                : 'bg-brand-orange';

            return (
              <article
                key={article._id.toString()}
                className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/10 shadow-lg hover:shadow-2xl hover:bg-white/15 transition-all duration-300 flex flex-col overflow-hidden group min-w-[280px] w-[85vw] sm:w-[350px] md:w-auto md:min-w-0 shrink-0 snap-center"
              >
                {/* Colored top bar */}
                <div className={`h-2 w-full ${barColor}`} />

                {article.featuredImage && (
                  <div className="relative w-full h-48 sm:h-52 overflow-hidden shrink-0 bg-black/20">
                    <Image
                      src={`/api/blog/image/${article.slug}.png`}
                      alt={article.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] sm:text-xs font-inter font-semibold text-white/70 bg-white/10 px-2 py-1 rounded-full whitespace-nowrap">
                      {config?.emoji} {config?.label}
                    </span>
                    <span className="font-inter text-[10px] sm:text-xs text-white/50 shrink-0">{article.readTime} min</span>
                  </div>
                  <h3 className="font-sniglet font-bold text-sm sm:text-lg text-white mb-2 sm:mb-3 leading-snug group-hover:text-brand-gold transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-inter text-white/70 text-[10px] sm:text-sm leading-relaxed mb-4 sm:mb-6 flex-grow line-clamp-2">
                    {article.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 sm:pt-4 border-t border-white/10">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="font-inter font-semibold text-xs sm:text-sm text-brand-gold hover:text-white hover:underline transition-colors"
                    >
                      Read Article →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Link */}
        <div className="text-center">
          <Link
            href="/blog"
            className="inline-block bg-brand-gold text-brand-navy font-inter font-bold text-sm sm:text-base px-8 py-3 rounded-full hover:bg-white transition-colors shadow-lg hover:shadow-xl"
          >
            View All Articles →
          </Link>
        </div>
      </div>
    </section>
  );
}

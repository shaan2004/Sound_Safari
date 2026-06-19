import Link from 'next/link';
import MascotImage from '@/components/common/MascotImage';

export default function AboutHero() {
  return (
    <section className="bg-gradient-to-b from-brand-orange/20 to-brand-bg py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            {/* Breadcrumb Links */}
            <div className="flex justify-center lg:justify-start gap-2 text-xs text-gray-500 font-semibold font-inter">
              <Link href="/" className="hover:text-brand-orange">Home</Link>
              <span>/</span>
              <span className="text-brand-navy">About Us</span>
            </div>
            <h1 className="font-sniglet font-bold text-4xl sm:text-5xl text-brand-navy leading-tight">
              Meet the Team Behind the <span className="text-brand-orange bg-brand-gold/20 px-2 rounded-xl">Safari 🌿</span>
            </h1>
            <p className="font-inter text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Sound Safari Academy was built by certified educational linguists, storytellers, and designers. We believe children learn best when they are active adventurers in their own education.
            </p>
          </div>
          
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-gold/15 rounded-full blur-2xl" />
              <MascotImage
                src="/mascots/Cute Tiger.lottie"
                alt="Cute Tiger mascot"
                width={300}
                height={300}
                className="relative z-10 filter drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

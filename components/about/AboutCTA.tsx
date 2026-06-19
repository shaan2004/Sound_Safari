import Link from 'next/link';

export default function AboutCTA() {
  return (
    <section className="bg-brand-orange pt-16 pb-28 sm:pt-20 sm:pb-36 text-white text-center relative">
      {/* Wave SVG separator pointing upwards */}
      <div className="absolute top-0 left-0 w-full leading-none -translate-y-[99%] z-0">
        <svg
          className="block w-full h-[40px] sm:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#F7941D"
            d="M0,160L48,160C96,160,192,160,288,144C384,128,480,96,576,90.7C672,85,768,107,864,138.7C960,171,1056,213,1152,208C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
      {/* Leaf decoration */}
      <div className="absolute right-0 top-0 text-white/5 pointer-events-none select-none">
        <svg className="w-32 h-32 fill-current" viewBox="0 0 100 100">
          <path d="M0,0 C30,10 60,0 80,30 C60,50 30,30 0,0" />
        </svg>
      </div>
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-white">
          Unlock Your Child&apos;s Full Potential Today! 🦁
        </h2>
        <p className="font-inter text-white/95 text-base max-w-xl mx-auto">
          Book a free, live 1-on-1 placement assessment with our expert coaches to assign the perfect level program.
        </p>
        <div>
          <Link
            href="/contact"
            className="inline-block bg-brand-navy text-white font-inter font-semibold text-lg px-8 py-3.5 rounded-full hover:bg-brand-navy/90 transition shadow-lg focus:ring-2 focus:ring-brand-navy focus:ring-offset-2"
          >
            Book Free Placement Session
          </Link>
        </div>
      </div>
    </section>
  );
}

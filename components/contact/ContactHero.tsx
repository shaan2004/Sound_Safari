import Link from 'next/link';
import Image from 'next/image';

export default function ContactHero() {
  return (
    <section className="relative bg-gradient-to-b from-brand-navy/10 to-brand-bg py-16 overflow-hidden">
      
      {/* Leaf Decorative Image */}
      <div className="absolute right-[-20px] top-[-30px] lg:right-[-60px] lg:top-[-80px] pointer-events-none select-none z-0 opacity-40 lg:opacity-80 w-[200px] lg:w-[400px]">
        <Image
          src="/mascots/leaf.png"
          alt="Decorative Leaf"
          width={400}
          height={400}
          priority
          className="object-contain w-full h-auto"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        
        {/* Tiger Contact Image */}
        <div className="absolute left-[-10px] bottom-[-10px] lg:-left-8 xl:left-8 lg:bottom-[-64px] pointer-events-none select-none z-0 opacity-40 lg:opacity-100 w-[140px] lg:w-[280px]">
          <Image
            src="/mascots/tiger_contact.png"
            alt="Tiger Contact Mascot"
            width={280}
            height={280}
            priority
            className="object-contain w-full h-auto"
          />
        </div>

        <div className="relative z-10">
          <div className="flex justify-center gap-2 text-xs text-gray-500 font-semibold font-inter">
            <Link href="/" className="hover:text-brand-orange">Home</Link>
            <span>/</span>
            <span className="text-brand-navy">Contact</span>
          </div>
          <h1 className="font-sniglet font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-navy mt-4 px-2">
            Contact the Safari Camp 🌿
          </h1>
          <p className="font-inter text-gray-600 text-sm sm:text-base lg:text-lg max-w-xl mx-auto leading-relaxed mt-3 px-4">
            Connect With Us — <span className="text-highlight-orange block sm:inline mt-1 sm:mt-0">Online Sessions from Coimbatore</span>
          </p>
        </div>
      </div>
    </section>
  );
}

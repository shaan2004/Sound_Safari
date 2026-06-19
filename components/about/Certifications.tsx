import SectionWrapper from '@/components/common/SectionWrapper';
import MascotImage from '@/components/common/MascotImage';

export default function Certifications() {
  return (
    <SectionWrapper className="py-20 bg-brand-bg border-t border-brand-brown/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title centered at the top */}
        <div className="text-center mb-12">
          <h2 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy mb-4">Certifications & Standards</h2>
          <p className="font-inter text-gray-600 text-base max-w-2xl mx-auto">
            We maintain strict pedagogical quality, safety guidelines, and speech criteria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Lottie Animation — left side on desktop */}
          <div className="flex justify-center order-2 md:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-orange/10 rounded-full blur-2xl" />
              <MascotImage
                src="/mascots/tiger cub certification.lottie"
                alt="Tiger cub certification animation"
                width={340}
                height={340}
                className="relative z-10 filter drop-shadow-xl"
              />
            </div>
          </div>

          {/* Cert card — right side on desktop with animated frame */}
          <div className="flex justify-center md:justify-start order-1 md:order-2">
            <div className="relative p-[3px] rounded-2xl overflow-hidden group hover:scale-105 transition-transform duration-300 shadow-sm hover:shadow-lg max-w-sm w-full">
              {/* Spinning conic-gradient frame animation */}
              <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#FDFBF5_0%,#FFD700_25%,#FDFBF5_50%,#FFD700_75%,#FDFBF5_100%)] opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Inner Card Content */}
              <div className="bg-white p-8 rounded-[14px] border border-white/40 flex flex-col justify-center items-center text-center relative z-10 h-full w-full overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-brand-gold/10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110" />
                <span className="text-4xl mb-4 relative z-20">🏆</span>
                <h3 className="font-sniglet font-bold text-lg text-brand-navy leading-snug relative z-20">MSME Registered Enterprise</h3>
                <span className="text-xs text-gray-500 font-inter mt-3 bg-brand-bg px-3 py-1 rounded-full border border-brand-brown/10 relative z-20">Certified in 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

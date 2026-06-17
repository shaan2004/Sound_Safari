import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import MascotImage from '@/components/common/MascotImage';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getBreadcrumbSchema } from '@/lib/schema';
import { Award, Compass, Heart, Shield, Sparkles, Smile, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Sound Safari Academy — Online Kids Language Academy',
  description:
    'Learn about Sound Safari Academy — our vision, mission, and core values. Guided by the tiger mascot, serving Coimbatore and global families live online.',
  alternates: { canonical: 'https://soundsafariacademy.com/about' },
};

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'About Us', item: '/about' },
  ]);

  const values = [
    { title: 'Excellence', icon: <Award className="w-6 h-6 text-white" />, desc: 'We deliver structured, premium quality curriculum guided by experts.', bg: 'bg-brand-navy' },
    { title: 'Small Group Focus', icon: <Compass className="w-6 h-6 text-white" />, desc: 'Classes are conducted in small, engaging groups of 5-10 kids.', bg: 'bg-brand-green' },
    { title: 'Trust', icon: <Shield className="w-6 h-6 text-white" />, desc: 'Transparent parents updates, flexible makeups, and safe environments.', bg: 'bg-brand-orange' },
    { title: 'Courage', icon: <Zap className="w-6 h-6 text-white" />, desc: 'We help kids conquer Stage Fear and speak up with bravery.', bg: 'bg-[#FF2D2D]' },
    { title: 'Growth', icon: <Sparkles className="w-6 h-6 text-white" />, desc: 'We foster continuous milestones, celebrating every small word victory.', bg: 'bg-brand-gold' },
    { title: 'Joy', icon: <Smile className="w-6 h-6 text-white" />, desc: 'Learning should be an adventure filled with laughter and mascot quests.', bg: 'bg-[#6B4226]' },
  ];

  const certifications = [
    { name: 'MSME Registered Enterprise', year: '2024' },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section */}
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

      {/* Vision & Mission */}
      <SectionWrapper className="py-20 bg-brand-bg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
            
            {/* Vision */}
            <div className="flex flex-col justify-between p-8 rounded-3xl bg-brand-navy text-white shadow-xl relative overflow-hidden border-b-4 border-brand-gold">
              <div className="absolute top-4 right-4 text-brand-gold/10 font-bold font-inter text-7xl select-none pointer-events-none">
                👁️
              </div>
              <div className="space-y-4 relative z-10">
                <h3 className="font-sniglet font-bold text-2xl text-brand-gold">Our Vision</h3>
                <blockquote className="font-inter italic text-lg leading-relaxed pt-2">
                  &ldquo;A world where every child speaks with confidence, spells with ease, and reads with absolute joy.&rdquo;
                </blockquote>
              </div>
              <p className="font-inter text-white/80 text-xs mt-6 border-t border-white/10 pt-4">
                Empowering children during critical growth years to set up lifetime academic advantages.
              </p>
            </div>

            {/* Mission */}
            <div className="flex flex-col justify-between p-8 rounded-3xl bg-white border border-gray-100 shadow-xl">
              <div className="space-y-5">
                <h3 className="font-sniglet font-bold text-2xl text-brand-navy">Our Mission Pillars</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-brand-gold/20 text-brand-navy font-bold flex items-center justify-center shrink-0">1</span>
                    <p className="font-inter text-gray-600 leading-relaxed"><strong>Engage:</strong> Replace boring workbooks with active mascot quests, word hunts, and interactive quizzes.</p>
                  </li>
                  <li className="flex gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-brand-green/20 text-brand-green font-bold flex items-center justify-center shrink-0">2</span>
                    <p className="font-inter text-gray-600 leading-relaxed"><strong>Collaborate:</strong> Maintain small Google Meet setups (5-10 kids) to give every child focused attention and peer interaction.</p>
                  </li>
                  <li className="flex gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-brand-orange/20 text-brand-orange font-bold flex items-center justify-center shrink-0">3</span>
                    <p className="font-inter text-gray-600 leading-relaxed"><strong>Empower:</strong> Lift child confidence and eliminate stage anxiety to help them speak out bravely.</p>
                  </li>
                </ol>
              </div>
            </div>

          </div>
        </div>
      </SectionWrapper>

      {/* Core Values Section */}
      <SectionWrapper className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-sniglet font-bold text-3xl text-brand-navy mb-3">Our Core Values & Pledge</h2>
            <p className="font-inter text-gray-600 text-sm sm:text-base">The compass that guides how we write courses, train coaches, and support parents.</p>
          </div>

          {/* Mobile: Tiger pledge between title and cards */}
          <div className="lg:hidden flex justify-center mb-8">
            <div className="relative p-2 bg-brand-bg rounded-3xl border border-gray-150 shadow-sm max-w-xs w-full overflow-hidden">
              <Image
                src="/mascots/tiger_pledge.png"
                alt="Sound Safari Academy Tiger Pledge"
                width={600}
                height={800}
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Values cards left */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-6">
              {values.map((v, i) => (
                <div
                  key={i}
                  className={`${v.bg} p-3 sm:p-5 rounded-2xl border border-white/10 flex gap-2 sm:gap-4 items-start hover:shadow-lg hover:scale-[1.02] transition-all duration-300`}
                >
                  <div className="p-2 sm:p-3 bg-white/20 rounded-lg sm:rounded-xl shrink-0 backdrop-blur-sm [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-6 sm:[&>svg]:h-6">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-sniglet font-bold text-xs sm:text-base text-white mb-0.5 sm:mb-1">{v.title}</h3>
                    <p className="font-inter text-white/85 text-[10px] sm:text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: Pledge image right */}
            <div className="hidden lg:flex lg:col-span-5 justify-center">
              <div className="relative p-2 bg-brand-bg rounded-3xl border border-gray-150 shadow-sm max-w-md w-full overflow-hidden hover:shadow-md transition-shadow">
                <Image
                  src="/mascots/tiger_pledge.png"
                  alt="Sound Safari Academy Tiger Pledge"
                  width={600}
                  height={800}
                  className="w-full h-auto object-contain rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Certifications & Standards */}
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

      {/* Bottom CTA Block */}
      <section className="bg-brand-orange py-16 text-white text-center relative overflow-hidden">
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
    </>
  );
}

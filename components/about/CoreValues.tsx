import Image from 'next/image';
import SectionWrapper from '@/components/common/SectionWrapper';
import { Award, Compass, Shield, Sparkles, Smile, Zap } from 'lucide-react';

export default function CoreValues() {
  const values = [
    { title: 'Excellence', icon: <Award className="w-6 h-6 text-white" />, desc: 'We deliver structured, premium quality curriculum guided by experts.', bg: 'bg-brand-navy' },
    { title: 'Live Online Classes', icon: <Compass className="w-6 h-6 text-white" />, desc: 'Classes are conducted in engaging live online sessions.', bg: 'bg-brand-green' },
    { title: 'Supportive Makeups', icon: <Shield className="w-6 h-6 text-white" />, desc: 'If a child misses a session, notes and voice messages are sent. For leaves > 1 week, extra compensatory classes are given.', bg: 'bg-brand-orange' },
    { title: 'Courage', icon: <Zap className="w-6 h-6 text-white" />, desc: 'We help kids conquer Stage Fear and speak up with bravery.', bg: 'bg-[#FF2D2D]' },
    { title: 'Growth', icon: <Sparkles className="w-6 h-6 text-white" />, desc: 'We foster continuous milestones, celebrating every small word victory.', bg: 'bg-brand-gold' },
    { title: 'Joy', icon: <Smile className="w-6 h-6 text-white" />, desc: 'Learning should be an adventure filled with laughter and mascot quests.', bg: 'bg-[#6B4226]' },
  ];

  return (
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
  );
}

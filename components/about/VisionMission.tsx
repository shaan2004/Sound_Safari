import SectionWrapper from '@/components/common/SectionWrapper';

export default function VisionMission() {
  return (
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
  );
}

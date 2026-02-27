import React from 'react';
import { ArrowDown, Award, Trophy, Users, CheckCircle2 } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const Hero: React.FC = () => {
  // テキストを一行に収めるため、表現を簡潔に短縮
  const credentials = [
    { icon: Award, text: "理学療法士 (国家資格)" },
    { icon: Users, text: "ジュニア専任トレーナー" },
    { icon: Trophy, text: "全国高校選手権ベスト8" },
    { icon: CheckCircle2, text: "プロ選手指導実績" },
  ];

  return (
    <section id="top" className="relative min-h-screen w-full bg-white text-brand-black overflow-hidden flex flex-col justify-center items-center py-20">
      
      {/* ==========================================
          Background Decor (Subtle Grid)
      ========================================== */}
      <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
          <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>
      </div>

      {/* ==========================================
          Main Content Area
      ========================================== */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center h-full flex-grow">
        
        <FadeIn delay={300} className="w-full flex flex-col items-center">
           {/* Brand Logo - Truly Full Width */}
           <div className="w-full px-4 md:px-8 mb-8 md:mb-10">
             <img 
               src="https://lh3.googleusercontent.com/d/1xPrpDJtPIyOrytui4N5EYYcxOr0vYmi4" 
               alt="SOCCER LIFE LAB" 
               className="w-full h-auto object-contain mx-auto"
             />
           </div>

           {/* Content Container - Constrained for readability */}
           <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
               {/* Name Typography */}
               <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-brand-black tracking-tighter leading-none mb-6">
                 KAIYO TAKAHASHI<span className="text-brand-blue">.</span>
               </h1>

               {/* Core Mission Tagline */}
               <div className="mb-8">
                 <p className="text-brand-blue font-bold text-xl md:text-3xl tracking-tight inline-block border-b-2 border-brand-blue/50 pb-2">
                   「努力が報われない」を、なくす。
                 </p>
               </div>

               {/* Profile Picture */}
               <div className="w-56 h-56 md:w-80 md:h-80 relative mb-10">
                  <div className="absolute inset-0 bg-brand-blue rounded-full opacity-10 blur-2xl transform scale-110"></div>
                  <img 
                    src="https://lh3.googleusercontent.com/d/192rnqzxF6-wF71U0a7HtSdm9tRjXu1nT" 
                    alt="Kaiyo Takahashi"
                    className="w-full h-full object-cover rounded-full border-4 border-white shadow-2xl relative z-10"
                  />
               </div>

               {/* Credential Badges - Compact 2x2 Grid (Mobile & Desktop) */}
               <div className="w-full max-w-2xl grid grid-cols-2 gap-2 md:gap-3 px-1">
                  {credentials.map((cred, index) => (
                    <div 
                      key={index}
                      className="bg-white border border-slate-100 shadow-sm rounded-lg md:rounded-xl p-2 md:p-3 flex items-center gap-2 md:gap-3 hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 group overflow-hidden"
                    >
                       <div className="flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded md:rounded-lg bg-brand-blue/5 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
                         <cred.icon size={14} className="md:w-4 md:h-4" strokeWidth={2.5} />
                       </div>
                       <span className="font-bold text-slate-700 text-left text-[10px] md:text-sm tracking-tight leading-none whitespace-nowrap group-hover:text-brand-black">
                         {cred.text}
                       </span>
                    </div>
                  ))}
               </div>
           </div>
        </FadeIn>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-slate-400 animate-pulse cursor-pointer" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
        <span className="text-[10px] font-bold tracking-widest writing-vertical-rl">SCROLL</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
};
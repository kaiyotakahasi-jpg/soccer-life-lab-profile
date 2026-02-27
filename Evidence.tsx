import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { ShieldCheck, Award, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export const Evidence: React.FC = () => {
  return (
    <section id="evidence" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor - Grid + Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 bg-[length:40px_40px] pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-blue/10 to-transparent"></div>
      <div className="absolute top-0 right-0 w-1/3 h-full border-l border-slate-50 bg-slate-50/30 hidden 2xl:block skew-x-[-12deg] origin-top"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <FadeIn>
          {/* Replaced '3つの強み' with a Premium Header Design */}
          <div className="mb-16 md:mb-24 text-center relative">
            {/* Background Typography Watermark */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[4rem] md:text-[7rem] font-black text-slate-100 opacity-60 whitespace-nowrap pointer-events-none font-oswald tracking-widest uppercase scale-y-110">
              CORE STRENGTHS
            </span>
            
            <div className="relative z-10 pt-4">
               <div className="inline-flex items-center gap-3 mb-4 px-4 py-1 rounded-full bg-brand-blue/5 border border-brand-blue/10 backdrop-blur-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse"></div>
                  <span className="text-brand-blue font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase font-oswald">Why We Are Chosen</span>
               </div>
               
               <h2 className="text-3xl md:text-5xl font-black text-brand-black tracking-tight leading-tight mb-6">
                 <span className="text-transparent bg-clip-text bg-gradient-to-br from-brand-blue to-brand-black">3つの強み</span>
               </h2>
               
               <p className="text-slate-500 font-medium text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                  「医学」×「競技」×「指導」。
               </p>
            </div>
          </div>
        </FadeIn>

        {/* 
            Main Authority Cards 
            Mobile: Horizontal Scroll (Carousel) - Adjusted width to show next card peek
            Desktop: Grid 
        */}
        <div className="flex md:grid md:grid-cols-3 overflow-x-auto snap-x snap-mandatory gap-4 md:gap-8 pb-12 md:pb-20 -mx-6 px-6 md:mx-0 md:px-0 no-scrollbar">
          
          {/* Card 1: Medical (PT) - Logic & Science */}
          <div className="min-w-[80vw] md:min-w-0 snap-center h-full">
            <FadeIn delay={100} className="h-full">
              <div className="relative group h-full">
                <div className="relative overflow-hidden bg-white border border-slate-200 rounded-[2rem] shadow-xl shadow-slate-200/40 z-10 h-full flex flex-col hover:border-brand-blue/30 transition-all duration-500 hover:-translate-y-2">
                  
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src="https://drive.google.com/uc?export=view&id=1_wdV4u84XyzAHF6HnOr5_J7PPTQx01zW" 
                      alt="Medical Science" 
                      className="w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-white/70 group-hover:bg-white/60 transition-colors duration-700"></div>
                  </div>

                  <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6 md:mb-8">
                       <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 text-brand-black flex items-center justify-center shadow-inner">
                          <ShieldCheck size={24} className="md:w-7 md:h-7" />
                       </div>
                       <span className="font-oswald text-3xl md:text-4xl font-black text-slate-100 uppercase italic select-none group-hover:text-brand-blue/10 transition-colors">01</span>
                    </div>
                    
                    <div className="mb-4 md:mb-6">
                      <p className="text-brand-blue font-bold text-[10px] tracking-[0.2em] uppercase mb-2">MEDICAL LOGIC</p>
                      <h3 className="text-xl md:text-2xl font-black text-brand-black leading-tight">
                        理学療法士 <span className="text-sm font-normal text-slate-500 block md:inline mt-1 md:mt-0">(国家資格)</span>
                      </h3>
                    </div>
                    
                    <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6 md:mb-8 flex-grow">
                      <span className="font-bold text-brand-black block mb-2">「身体の仕組み、運動」のプロ。</span>
                      <span className="font-bold text-slate-800 bg-slate-100/50 px-1 rounded">機能解剖学・運動学・生理学</span>に基づき、なぜそのミスが起きるのかを構造的に分析。感覚論ではなく、<span className="font-bold text-brand-blue">再現性のある科学的アプローチ</span>で修正します。
                    </p>

                    <div className="pt-6 border-t border-slate-100">
                       <ul className="space-y-3 text-sm font-bold text-slate-700">
                         <li className="flex items-center gap-3 group/item">
                           <CheckCircle2 size={18} className="text-slate-300 group-hover/item:text-brand-blue transition-colors flex-shrink-0" /> 
                           <span>動作分析の専門家</span>
                         </li>
                         <li className="flex items-center gap-3 group/item">
                           <CheckCircle2 size={18} className="text-slate-300 group-hover/item:text-brand-blue transition-colors flex-shrink-0" /> 
                           <span>怪我予防とパフォーマンス向上</span>
                         </li>
                       </ul>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Card 2: Athlete (Best 8) - Experience & Grit */}
          <div className="min-w-[80vw] md:min-w-0 snap-center h-full">
            <FadeIn delay={200} className="h-full">
              <div className="relative group h-full">
                <div className="relative overflow-hidden bg-brand-black border border-brand-black rounded-[2rem] shadow-xl shadow-brand-black/20 z-10 text-white h-full flex flex-col hover:-translate-y-2 transition-transform duration-500">
                  
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src="https://drive.google.com/uc?export=view&id=1UI_-kZ0f9-JzJmSg4Ae-6TKeJl94eEJS" 
                      alt="Stadium Atmosphere" 
                      className="w-full h-full object-cover opacity-50 grayscale group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 to-brand-black/90"></div>
                  </div>

                  <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6 md:mb-8">
                       <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-brand-gold text-brand-black flex items-center justify-center shadow-[0_0_20px_rgba(198,168,124,0.3)]">
                          <Award size={24} className="md:w-7 md:h-7" />
                       </div>
                       <span className="font-oswald text-3xl md:text-4xl font-black text-white/10 uppercase italic select-none group-hover:text-brand-gold/20 transition-colors">02</span>
                    </div>
                    
                    <div className="mb-4 md:mb-6">
                      <p className="text-brand-gold font-bold text-[10px] tracking-[0.2em] uppercase mb-2">PLAYER CAREER</p>
                      <h3 className="text-xl md:text-2xl font-black text-white leading-tight">
                        第97回 全国高校選手権<br/>
                        <span className="text-brand-gold text-2xl md:text-3xl">ベスト8</span>
                      </h3>
                    </div>
                    
                    <p className="text-slate-300 text-sm font-medium leading-relaxed mb-6 md:mb-8 flex-grow">
                      <span className="font-bold text-white block mb-2">「全国ベスト8」の経験。</span>
                      教科書には載っていない、<span className="font-bold text-white bg-white/10 px-1 rounded">勝負の現場でのプレッシャー</span>や駆け引き。プロを目指す選手が直面する壁を、<span className="font-bold text-brand-gold">実体験として</span>深く理解しています。
                    </p>

                    <div className="pt-6 border-t border-white/10">
                       <ul className="space-y-3 text-sm font-bold text-slate-300">
                         <li className="flex items-center gap-3 group/item">
                           <CheckCircle2 size={18} className="text-white/20 group-hover/item:text-brand-gold transition-colors flex-shrink-0" /> 
                           <span>全国大会の強度基準</span>
                         </li>
                         <li className="flex items-center gap-3 group/item">
                           <CheckCircle2 size={18} className="text-white/20 group-hover/item:text-brand-gold transition-colors flex-shrink-0" /> 
                           <span>メンタル・戦術の実戦知</span>
                         </li>
                       </ul>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Card 3: Coach (Results) - Proven Track Record */}
          <div className="min-w-[80vw] md:min-w-0 snap-center h-full">
            <FadeIn delay={300} className="h-full">
              <div className="relative group h-full">
                <div className="relative overflow-hidden bg-brand-blue border border-brand-blue rounded-[2rem] shadow-xl shadow-brand-blue/30 z-10 text-white h-full flex flex-col hover:-translate-y-2 transition-transform duration-500">
                  
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src="https://drive.google.com/uc?export=view&id=1Y50KDKhLeipppwUuSlKPSAR93aZcxkm0" 
                      alt="Coaching Strategy" 
                      className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/70 to-brand-blue/90"></div>
                  </div>

                  <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6 md:mb-8">
                       <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white text-brand-blue flex items-center justify-center shadow-lg">
                          <Users size={24} className="md:w-7 md:h-7" />
                       </div>
                       <span className="font-oswald text-3xl md:text-4xl font-black text-white/20 uppercase italic select-none group-hover:text-white/30 transition-colors">03</span>
                    </div>
                    
                    <div className="mb-4 md:mb-6">
                      <p className="text-white/70 font-bold text-[10px] tracking-[0.2em] uppercase mb-2">COACHING SKILL</p>
                      <h3 className="text-xl md:text-2xl font-black text-white leading-tight">
                        指導者としての<br/>視点
                      </h3>
                    </div>
                    
                    <p className="text-blue-50 text-sm font-medium leading-relaxed mb-6 md:mb-8 flex-grow">
                      <span className="font-bold text-white block mb-2">「伝える」プロフェッショナル。</span>
                      プロ選手の指導経験に加え、高校年代においては<span className="font-bold text-brand-blue bg-white px-2 py-0.5 rounded mx-1 shadow-md inline-block">全国大会出場チーム</span>へ、大切な教え子を送り出す機会にも恵まれました。
                    </p>

                    <div className="pt-6 border-t border-white/20">
                       <ul className="space-y-3 text-sm font-bold text-white">
                         <li className="flex items-center gap-3 group/item">
                           <CheckCircle2 size={18} className="text-white/30 group-hover/item:text-white transition-colors flex-shrink-0" /> 
                           <span>プロ選手(WEリーガー等)指導実績</span>
                         </li>
                         <li className="flex items-center gap-3 group/item">
                           <CheckCircle2 size={18} className="text-white/30 group-hover/item:text-white transition-colors flex-shrink-0" /> 
                           <span>全国大会出場高校への輩出実績</span>
                         </li>
                       </ul>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
        
        {/* Swipe Indicator (Mobile Only) */}
        <div className="flex md:hidden items-center justify-center gap-2 text-slate-400 text-xs font-bold animate-pulse -mt-6">
           <span>SWIPE</span>
           <ArrowRight size={14} />
        </div>

      </div>
    </section>
  );
};
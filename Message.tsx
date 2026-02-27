import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const Message: React.FC = () => {
  return (
    <section id="message" className="py-24 md:py-32 relative flex items-center justify-center overflow-hidden bg-white">
      
      {/* Background Effect: Grid Pattern - Light Theme */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 bg-[length:40px_40px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none"></div>

      {/* Background Image (Subtle Light Texture) */}
      <div className="absolute inset-0 z-0 opacity-5">
         <img 
            src="https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale"
            alt="Background texture"
         />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
        <FadeIn>
          {/* Card Style: Light Frosty Glass */}
          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-8 md:p-16 shadow-xl border border-slate-100 relative overflow-hidden">
            
            {/* Decorative Quote Icon */}
            <div className="absolute -top-4 -left-4 text-brand-blue/5 font-oswald text-[12rem] font-black leading-none -z-10 select-none">“</div>

            <div className="text-center md:text-left mb-12">
                <h2 className="text-3xl md:text-5xl font-black mb-6 text-brand-black tracking-tight leading-tight">
                  「頑張っているのに<br className="md:hidden"/>報われない」を、<br/>
                  <span className="text-brand-blue">なくしたい。</span>
                </h2>
                <div className="w-20 h-2 bg-brand-gold rounded-full mx-auto md:mx-0"></div>
            </div>
            
            <div className="space-y-8 text-slate-700 leading-loose font-medium text-left text-base md:text-lg">
              {/* Highlight Box: Light Blue bg */}
              <div className="p-6 bg-brand-blue/5 rounded-2xl border-l-4 border-brand-blue">
                <p className="italic text-slate-800 font-bold">
                  「怪我やフィジカルで諦めてしまったプロになる夢、<br className="hidden md:block"/>
                  今の知識量なら叶えられていたかもしれない」
                </p>
              </div>
              
              <p>
                そんな原体験が、今の私の原動力です。<br/>
                理学療法士としての<span className="font-bold text-brand-black border-b-2 border-brand-blue/20 pb-0.5">医学的知見</span>と、
                全国大会で培った<span className="font-bold text-brand-black border-b-2 border-brand-blue/20 pb-0.5">実戦感覚</span>。
              </p>
              
              <p>
                PL（フィジカルリテラシー）を高めるのは、練習を楽にするためではありません。<br/>
                むしろ、正しい土台の上で、<span className="font-bold text-brand-black">誰よりも泥臭く、限界まで努力するため</span>です。
              </p>

              <p>
                プロの世界へ進む選手は、整った身体があるからこそ、<br/>
                <span className="font-bold text-brand-black">流した汗をすべて成長に変え、迷いなく自分を追い込むこと</span>ができています。
              </p>
              
              <p>
                「頑張っているのに…」と嘆く時間を、もう終わりにしましょう。<br/>
                あなたの努力を、確実に「報われる努力」にするために。
              </p>

              <p className="pt-4 text-brand-blue text-xl md:text-3xl font-black italic text-center md:text-left">
                「迷いなき努力を、<br className="md:hidden" />確かな実力へ。」
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
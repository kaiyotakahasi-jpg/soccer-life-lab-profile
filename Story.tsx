import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const Story: React.FC = () => {
  return (
    <section id="story" className="py-24 md:py-32 bg-gradient-to-b from-white via-[#F5F5F7] via-50% to-white relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 bg-[length:40px_40px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-20 md:mb-28">
            <h2 className="font-oswald text-5xl md:text-7xl font-black italic tracking-tighter text-brand-black uppercase leading-none mb-4">
              保護者の方へ
            </h2>
            <div className="w-16 h-2 bg-brand-blue rounded-full mb-6"></div>
            <p className="text-brand-blue font-bold tracking-widest uppercase text-sm mb-2">
              私からの問いかけ
            </p>
          </div>
        </FadeIn>

        <div className="space-y-24">
          
          {/* Section 1: The Question (Clean & Impactful) */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
             
             {/* Text Content */}
             <FadeIn direction="right" className="order-2 md:order-1">
                <div className="relative">
                    {/* Decorative Line for readability focus */}
                    <div className="absolute -left-6 top-2 bottom-2 w-1 bg-brand-blue/20 hidden md:block"></div>

                    <h3 className="text-2xl md:text-4xl font-black mb-8 text-brand-black leading-tight">
                      なぜ、同じ練習量でも<br/>
                      <span className="text-brand-blue border-b-4 border-brand-blue/20">残酷な差</span>がつくのか？
                    </h3>
                    
                    <div className="space-y-6 text-slate-700 font-medium leading-relaxed">
                      <p>
                        お子様は、誰よりも真面目に練習していないでしょうか。<br className="hidden md:block"/>
                        チーム練習に加え、帰宅後の自主練まで頑張っている。
                      </p>
                      
                      <p className="text-brand-black font-bold text-lg">
                        「うちの子の方が、<br className="md:hidden"/>絶対に努力しているはずなのに…」
                      </p>
                      
                      <p>
                        そう歯がゆく思うことはありませんか？<br/>
                        しかし現実には、涼しい顔で追い抜いていく子がいます。
                      </p>

                      <div className="h-px w-20 bg-brand-blue/30 my-6"></div>

                      <p className="text-sm md:text-base">
                        この「努力だけでは埋まらない差」の正体。<br/>
                        それは、<span className="bg-yellow-100 px-1 rounded font-bold text-brand-black">才能やセンスだけの問題ではありません。</span>
                      </p>
                    </div>
                </div>
             </FadeIn>
             
             {/* Visual */}
             <FadeIn direction="left" className="order-1 md:order-2">
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] md:aspect-square md:h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=800&auto=format&fit=crop" 
                    alt="Questioning" 
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                  <div className="absolute inset-0 bg-brand-blue/30 mix-blend-multiply"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-oswald text-6xl md:text-8xl font-black text-white/20 italic">WHY?</span>
                  </div>
                </div>
             </FadeIn>
          </div>

          {/* Section 2: The Origin Story (Clean Layout) */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
             
             {/* Visual */}
             <FadeIn direction="right">
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video md:aspect-auto md:h-[500px]">
                   <img 
                     src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" 
                     alt="Injury and Realization" 
                     className="w-full h-full object-cover"
                   />
                </div>
             </FadeIn>

             {/* Text Content */}
             <FadeIn direction="left">
                <div className="relative">
                    <div className="inline-block text-brand-blue font-bold tracking-widest text-xs uppercase mb-4 border-b border-brand-blue/30 pb-1">
                      MY STORY
                    </div>
                    
                    <h3 className="text-2xl md:text-4xl font-black mb-8 text-brand-black leading-tight">
                      「努力不足」ではありません。<br/>
                      足りないのは<span className="text-brand-blue">「PL」</span>です。
                    </h3>

                    <div className="space-y-6 text-slate-700 font-medium leading-relaxed">
                      <p>
                        かつての私は、ただがむしゃらに「量」を信じ、体を酷使していました。
                        <span className="block mt-2 font-bold text-brand-black">1年生の頃よりも、<br className="md:hidden"/>練習量は明らかに増えていたのに。</span>
                      </p>
                      
                      <div className="pl-4 border-l-4 border-brand-blue/20 italic text-slate-600 my-6">
                         「自分の中で、<br className="md:hidden"/>どんどん動きづらくなる感覚…」
                      </div>

                      <p>
                        フィジカルテストの数値は毎年下がり、怪我もしてプロを諦めた。<br/>
                        <span className="text-brand-blue font-bold">この悔しい経験こそが、今の指導の原点です。</span>
                      </p>
                    </div>
                </div>
             </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};
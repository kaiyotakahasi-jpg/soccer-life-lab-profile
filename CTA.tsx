import React from 'react';
import { MessageCircle, ArrowLeft } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section id="cta" className="bg-brand-black py-24 px-6 border-t border-white/10 relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 bg-[length:30px_30px]"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center gap-10 relative z-10">
        
        <div className="space-y-6">
          <h2 className="font-oswald text-5xl md:text-7xl font-black text-white italic tracking-tighter">
            CONTACT
          </h2>
          <div className="text-slate-400 font-medium text-base md:text-lg leading-loose">
            <p>
              <span className="text-white font-bold">「もっと上手くなりたい」</span><br className="md:hidden"/>その気持ちがあれば十分です。
            </p>
            <p className="mt-2 text-sm">
              まずは公式LINEから、<br className="md:hidden"/>お気軽にご相談ください。
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full md:w-auto gap-4 md:gap-6 w-full max-w-sm md:max-w-none">
          {/* Primary Button */}
          <a 
            href="https://lin.ee/pBRMQkL"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group bg-white text-brand-black px-8 py-5 rounded-full font-bold flex items-center justify-center gap-3 transition-all hover:bg-brand-gray shadow-lg hover:shadow-brand-blue/20 hover:scale-105 w-full md:w-auto min-w-[280px]"
          >
            <MessageCircle size={24} className="text-[#06C755]" fill="currentColor" />
            <span className="text-lg">公式LINEで相談する</span>
            <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[#06C755] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
          </a>

          {/* Secondary Button - Link to Official Site */}
          <a 
            href="https://soccer-life-lab.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAP1ToxleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacid3Gh8wcDzprFhgdFyJAi8w3tEylUkecS2ujKy9VvAzbMsOaNYqlCVcjw2A_aem_wDrY1fo7VEdNDD67qSmwOw"
            className="px-8 py-5 rounded-full font-bold text-slate-300 border border-white/20 flex items-center justify-center gap-3 hover:bg-white/5 hover:text-white transition-all w-full md:w-auto min-w-[280px]"
          >
            <ArrowLeft size={20} />
            <span className="text-lg">公式サイトへ戻る</span>
          </a>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto mt-20 pt-8 border-t border-white/10 text-center flex flex-col items-center gap-6 text-xs text-slate-600 font-oswald tracking-widest">
        {/* Updated Footer Logo */}
        <div className="w-32 h-auto opacity-80 hover:opacity-100 transition-opacity">
           <img 
             src="https://lh3.googleusercontent.com/d/1M7YTU5CtvX09QbJoBQQitIEYr6360u38" 
             alt="THE ORIGIN LOGO"
             className="w-full h-auto"
           />
        </div>
        <p>&copy; 2024 SOCCER LIFE LAB. ALL RIGHTS RESERVED.</p>
      </div>
    </section>
  );
};
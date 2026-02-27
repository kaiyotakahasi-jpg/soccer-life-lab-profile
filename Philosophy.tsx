import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Brain, Activity, Zap, Trophy, X, TrendingUp, Clock, Gauge, Car, AlertTriangle } from 'lucide-react';

const plElements = [
  {
    icon: <Activity size={40} />,
    title: 'PHYSICAL',
    jp: '身体能力',
    desc: '「思い通りに動く」体。すべてのテクニックの土台。',
  },
  {
    icon: <Zap size={40} />,
    title: 'MENTALITY',
    jp: 'メンタリティ',
    desc: 'プレッシャーを楽しめる心。折れない自信。',
  },
  {
    icon: <Brain size={40} />,
    title: 'KNOWLEDGE',
    jp: '知識',
    desc: '「なぜ？」を理解する力。怪我を防ぐ正しい知識。',
  },
  {
    icon: <Trophy size={40} />,
    title: 'SOCIALITY',
    jp: '社会性',
    desc: 'チームを勝たせる力。ピッチ内外での信頼。',
  }
];

export const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 bg-white text-brand-black px-6 relative overflow-hidden">
      {/* Background - Light Theme with Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 bg-[length:40px_40px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Intro */}
        <FadeIn>
          <div className="mb-20 text-center">
            <p className="text-brand-blue font-bold tracking-widest uppercase mb-3 text-sm">メソッドの核心</p>
            <h2 className="font-oswald text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-[0.9] text-brand-black">
              WHAT IS <span className="text-brand-blue">PL?</span>
            </h2>
            <p className="text-slate-600 text-lg font-medium max-w-xl mx-auto leading-relaxed">
              練習量だけでは埋まらない「差」の正体。<br/>
              それが <span className="text-brand-blue font-bold border-b border-brand-blue/30">PL (Physical Literacy)</span> です。
            </p>
          </div>
        </FadeIn>

        {/* Car Analogy Section - To make it understandable */}
        <FadeIn delay={100}>
          <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 mb-20 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Car size={120} />
             </div>
             
             <div className="relative z-10 text-center md:text-left">
                <h3 className="text-2xl font-bold text-brand-black mb-6 flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start">
                   <span className="bg-brand-black text-white px-3 py-1 rounded text-sm font-oswald tracking-widest">POINT</span>
                   <span>車で例えるなら…</span>
                </h3>
                
                <div className="grid md:grid-cols-2 gap-8 items-center">
                   <div className="space-y-4">
                      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                         <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                            <span className="font-oswald font-bold">100</span>
                         </div>
                         <div>
                            <p className="text-xs font-bold text-slate-400 uppercase">PLが低い状態</p>
                            <p className="font-bold text-lg">MAX100km/hの車</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-4 bg-brand-blue text-white p-4 rounded-xl shadow-lg shadow-brand-blue/20 transform scale-105">
                         <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white">
                            <span className="font-oswald font-bold">150</span>
                         </div>
                         <div>
                            <p className="text-xs font-bold text-blue-200 uppercase">PLが高い状態</p>
                            <p className="font-bold text-lg">MAX150km/hの車</p>
                         </div>
                      </div>
                   </div>
                   
                   <div className="font-medium text-slate-700 leading-relaxed">
                      <p className="mb-4">
                         100キロしか出ない車に<span className="font-bold text-brand-black">「150キロ出せ」</span>と言っても不可能です。また、常に100%の力で走り続けると、すぐに<span className="font-bold text-red-500">疲弊（怪我）</span>してしまいます。
                      </p>
                      <p className="mb-4">
                         一方で、そもそも<span className="font-bold text-brand-blue">150キロ出る車（高いPL）</span>であれば、150キロ出すことも可能で、100キロという速度でも<span className="font-bold text-brand-blue">疲労しづらい</span>のです。
                      </p>
                      <p className="text-sm bg-white inline-block px-4 py-2 rounded-lg border border-slate-200 text-brand-black font-bold">
                         車の排気量（ポテンシャル）を上げる。それがPLを高めるということです。
                      </p>
                   </div>
                </div>
             </div>
          </div>
        </FadeIn>

        {/* Premium Grid Design - Light Version */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-24">
          {plElements.map((item, index) => (
            <FadeIn key={item.title} delay={index * 100}>
              <div className="group relative overflow-hidden bg-white border border-slate-200 rounded-[2rem] p-8 h-full transition-all duration-500 hover:border-brand-blue hover:shadow-xl hover:shadow-brand-blue/10">
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                   <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-4 rounded-xl bg-slate-50 text-brand-blue shadow-sm group-hover:scale-110 transition-transform duration-300 ring-1 ring-slate-100">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-2xl text-brand-black tracking-wide">{item.jp}</h3>
                          <p className="text-[12px] font-oswald text-slate-400 tracking-[0.2em] font-bold mt-1">{item.title}</p>
                        </div>
                      </div>
                      
                      <p className="text-slate-600 font-medium leading-relaxed text-base md:text-lg">
                        {item.desc}
                      </p>
                   </div>
                   
                   {/* Decorative Line */}
                   <div className="w-12 h-[3px] bg-slate-200 mt-8 group-hover:w-full group-hover:bg-brand-blue transition-all duration-500 rounded-full"></div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* The Formula Section */}
        <FadeIn direction="up">
          <div className="relative rounded-[3rem] overflow-hidden border border-slate-200 bg-white shadow-2xl">
             
             {/* Background Gradient for Container */}
             <div className="absolute inset-0 bg-slate-50/50 pointer-events-none"></div>
             
             <div className="p-8 md:p-16 relative z-10">
                
                {/* Section Header */}
                <div className="text-center mb-12">
                   <p className="font-oswald text-brand-blue font-bold tracking-widest uppercase mb-4">THE LOGIC</p>
                   <h3 className="text-3xl md:text-5xl font-black text-brand-black mb-2 tracking-tight">
                      上達の方程式
                   </h3>
                   <p className="text-slate-400 text-sm">The Formula for Growth</p>
                </div>

                {/* The Formula Equation */}
                <div className="bg-white rounded-3xl p-10 md:p-14 mb-16 text-center shadow-xl border border-slate-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-30 bg-[length:20px_20px]"></div>
                    
                    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 relative z-10 font-sans">
                      
                      {/* Item 1: Skill */}
                      <div className="flex flex-col items-center group">
                        <span className="text-2xl md:text-4xl font-black text-brand-black tracking-tighter">サッカーの技術</span>
                        <span className="text-xs font-bold text-slate-400 mt-2 font-oswald tracking-widest">SOCCER SKILL</span>
                      </div>

                      {/* Operator = */}
                      <div className="text-slate-300 text-4xl md:text-5xl font-black flex items-center justify-center h-full pb-1">=</div>

                      {/* Item 2: Time */}
                      <div className="flex flex-col items-center group">
                         <span className="text-xl md:text-3xl font-black text-slate-600 tracking-tighter">練習時間</span>
                         <span className="text-xs font-bold text-slate-400 mt-2 font-oswald tracking-widest">TIME</span>
                      </div>

                      {/* Operator X */}
                      <div className="text-brand-blue text-4xl md:text-5xl font-black flex items-center justify-center h-full pb-1">
                        <X size={32} strokeWidth={5} />
                      </div>

                      {/* Item 3: Quality (PL) */}
                      <div className="flex flex-col items-center relative group">
                         <div className="absolute -inset-6 bg-brand-blue/5 rounded-full blur-xl"></div>
                         <span className="text-4xl md:text-6xl font-black text-brand-blue relative z-10 drop-shadow-sm tracking-tighter scale-110">PL</span>
                         <span className="text-xs font-bold text-brand-blue/80 mt-2 font-oswald tracking-widest relative z-10">QUALITY</span>
                      </div>
                      
                    </div>
                </div>

                {/* Comparison & Graph Section */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
                   
                   {/* Comparison Cards */}
                   <div className="space-y-6 flex flex-col justify-center">
                      
                      {/* Case A: 3 Hours */}
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative hover:bg-slate-100 transition-colors">
                         <div className="absolute top-0 right-0 bg-slate-200 text-xs font-bold px-3 py-1 rounded-bl-xl text-slate-500">CASE A</div>
                         <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 shadow-inner">
                              <Clock size={20} />
                            </div>
                            <div>
                              <span className="font-bold text-slate-600 block text-lg">がむしゃらタイプ</span>
                              <span className="text-xs text-slate-400">質より量重視</span>
                            </div>
                         </div>
                         
                         <div className="bg-white rounded-lg p-3 border border-slate-100 mb-3 font-mono text-sm text-center text-slate-500">
                            練習 <span className="font-bold text-lg text-slate-700">3時間</span> × PL <span className="font-bold text-lg text-slate-700">1</span>
                         </div>
                         
                         <div className="flex items-center gap-3">
                            <div className="text-xs font-bold text-slate-400 w-12 text-right">成長度</div>
                            <div className="h-4 bg-slate-200 flex-grow rounded-full overflow-hidden relative">
                               <div className="h-full bg-slate-400 w-[20%]"></div>
                            </div>
                            <span className="font-black text-xl text-slate-400 w-8 text-right">3</span>
                         </div>
                      </div>

                      {/* Case B: 1 Hour (High PL) */}
                      <div className="bg-white border-2 border-brand-blue rounded-2xl p-6 relative shadow-xl transform scale-105 z-10">
                         <div className="absolute top-0 right-0 bg-brand-blue text-xs font-bold px-3 py-1 rounded-bl-xl text-white">CASE B</div>
                         <div className="absolute -top-3 -left-3 bg-brand-gold text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm animate-bounce">RECOMMENDED</div>
                         
                         <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center shadow-lg shadow-brand-blue/30">
                              <Gauge size={20} />
                            </div>
                            <div>
                              <span className="font-bold text-brand-black block text-lg">PL重視タイプ</span>
                              <span className="text-xs text-brand-blue font-bold">量より質重視 (時短)</span>
                            </div>
                         </div>
                         
                         <div className="bg-brand-blue/5 rounded-lg p-3 border border-brand-blue/10 mb-3 font-mono text-sm text-center text-brand-blue">
                            練習 <span className="font-bold text-lg">1時間</span> × PL <span className="font-bold text-lg">5</span>
                         </div>
                         
                         <div className="flex items-center gap-3">
                            <div className="text-xs font-bold text-brand-blue w-12 text-right">成長度</div>
                            <div className="h-4 bg-slate-100 flex-grow rounded-full overflow-hidden relative shadow-inner">
                               <div className="h-full bg-brand-blue w-[50%] animate-[pulse_2s_ease-in-out_infinite]"></div>
                            </div>
                            <span className="font-black text-3xl text-brand-blue w-8 text-right">5</span>
                         </div>
                      </div>
                   </div>

                   {/* Improved Compound Interest Graph */}
                   <div className="bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden flex flex-col shadow-lg">
                      <div className="flex items-center gap-3 mb-6 relative z-10">
                         <div className="p-2 bg-brand-blue rounded-lg text-white shadow-lg shadow-brand-blue/20">
                           <TrendingUp size={24} />
                         </div>
                         <div>
                           <h4 className="font-bold text-brand-black text-lg">PLによる複利効果</h4>
                           <p className="text-xs text-slate-500">時間が経つほど差が開く</p>
                         </div>
                      </div>

                      {/* Graph Container */}
                      <div className="relative w-full aspect-[4/3] md:aspect-[3/2] bg-slate-50 rounded-xl border border-slate-100 p-4">
                         
                         {/* Custom Grid Background */}
                         <div className="absolute inset-0" 
                              style={{ 
                                backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)', 
                                backgroundSize: '20px 20px',
                                opacity: 0.5
                              }}>
                         </div>

                         {/* Axis Labels - FIXED: Use flexbox and absolute positioning to center Y label safely */}
                         <div className="absolute bottom-2 right-4 text-slate-400 text-[10px] font-mono font-bold tracking-wider pointer-events-none">
                            時間 (TIME) &rarr;
                         </div>
                         <div className="absolute inset-y-0 left-0 w-8 flex items-center justify-center pointer-events-none">
                            <div className="transform -rotate-90 text-slate-400 text-[10px] font-mono font-bold whitespace-nowrap tracking-wider">
                               成長 (GROWTH) &rarr;
                            </div>
                         </div>
                         
                         <svg className="w-full h-full overflow-visible relative z-10" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">
                            {/* Line A: Linear Growth (Low Slope) */}
                            <path d="M10,190 L290,150" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6,4" fill="none" />
                            <circle cx="290" cy="150" r="4" fill="#94a3b8" />
                            <text x="290" y="140" fill="#94a3b8" fontSize="12" fontWeight="bold" textAnchor="middle">CASE A</text>

                            {/* Line B: Exponential Growth */}
                            <path d="M10,190 Q100,180 290,20" stroke="#052097" strokeWidth="5" fill="none" strokeLinecap="round" className="drop-shadow-xl" />
                            <circle cx="290" cy="20" r="6" fill="#052097" stroke="white" strokeWidth="2" />
                            <text x="290" y="45" fill="#052097" fontSize="14" fontWeight="bold" textAnchor="end">CASE B</text>

                            {/* Area Fill for B */}
                            <path d="M10,190 Q100,180 290,20 V190 H10Z" fill="url(#gradientB)" opacity="0.15" />
                            
                            <defs>
                              <linearGradient id="gradientB" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#052097" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="#052097" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                         </svg>
                      </div>

                      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-slate-700 font-medium leading-relaxed shadow-sm">
                        <div className="flex items-start gap-3">
                           <AlertTriangle className="text-yellow-500 flex-shrink-0 mt-0.5" size={18} />
                           <div>
                              <p className="mb-2">
                                 PLの差は、時間が経つほど<span className="font-bold text-brand-black">「複利」</span>のように巨大になります。
                              </p>
                              <p className="text-xs text-slate-500">
                                 将来、取り返しのつかない差になる前に。<span className="text-brand-blue font-bold underline">一日でも早いスタート</span>が、プロへの最短ルートです。
                              </p>
                           </div>
                        </div>
                      </div>
                   </div>

                </div>

             </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
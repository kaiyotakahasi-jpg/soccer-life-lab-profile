import React, { useState } from 'react';
import { FadeIn } from './ui/FadeIn';
import { Plus, Minus, HelpCircle, CalendarDays, Wallet, Dumbbell, Users, HeartHandshake } from 'lucide-react';

type Category = 'schedule' | 'price' | 'training' | 'target' | 'support';

const categories: { id: Category; label: string; icon: React.ElementType }[] = [
  { id: 'schedule', label: '場所・日程', icon: CalendarDays },
  { id: 'price', label: '料金・支払い', icon: Wallet },
  { id: 'training', label: '指導内容', icon: Dumbbell },
  { id: 'target', label: '対象・用具', icon: Users },
  { id: 'support', label: '保護者・ケア', icon: HeartHandshake },
];

const faqs = [
  // 1. Schedule (Location, Time, Rain, Reschedule)
  {
    category: 'schedule',
    question: '活動場所と時間を教えてください。',
    answer: `■ 少人数制（グループセッション）
・主な実施場所：大網アリーナ、東金アリーナ、千葉ポートアリーナ
・実施時間：(水) 19:00-20:30 / (土・日) 18:00-19:30

■ 完全個別指導（パーソナル）
・実施場所：千葉市周辺のグラウンドでの実施が最も多いですが、千葉県内であれば相談に応じて柔軟に対応可能です。
・実施時間：ご希望に合わせて柔軟に調整可能です。

※場所や時間は相談しながら柔軟に決定できます。公式LINEよりお気軽にご相談ください。`
  },
  {
    category: 'schedule',
    question: '雨天時などの中止連絡は、いつ頃もらえますか？',
    answer: `原則として、レッスン開始の「2時間前」までにご連絡いたします。

天候が怪しい場合は、実施の可否判断も含めて公式LINEにて早めにご相談・ご連絡をさせていただきます。`
  },
  {
    category: 'schedule',
    question: '雨天時のレッスンはどうなりますか？',
    answer: `屋内施設は雨天決行です。屋外がメインですが、実際のサッカーの試合も雨の中で行われます。そのため、極端な寒さや危険がない限り、実戦を想定して「あえて実施」を選択することもあります。雨天時の身体の使い方は非常に重要な経験となるからです。

実施の判断は、ご家庭の意向や選手のコンディションを伺いながら、相談の上で決定いたします。`
  },
  {
    category: 'schedule',
    question: '振替レッスンについて教えてください。',
    answer: `自己都合による欠席の場合も、事前にご連絡をいただければ別日程への振替が可能です。振替の期限や回数については、お子様の成長サイクルを乱さない範囲で柔軟に対応しておりますので、公式LINEよりお気軽にご相談ください。`
  },

  // 2. Price (Cost, Payment, Trial, Discounts)
  {
    category: 'price',
    question: '入会金・月会費はいくらですか？',
    answer: `入会金は通常30,000円（税込）です。
現在、体験当日に入会を決められた方は【全額無料】になるキャンペーンを毎月先着5名様限定で実施しております。

料金は以下の通りです。

■ 少人数制
・月額 16,000円（週1回）

■ 完全個別指導（パーソナル）
・1回 9,987円〜
※16回チケット利用時の価格です。`
  },
  {
    category: 'price',
    question: '支払い方法は何がありますか？',
    answer: `原則として「銀行振込」となります。

お支払いのタイミングについては、チケットを全て消化するまでにお支払いいただければ問題ありませんので、分割払いなどのご相談も柔軟に承っております。`
  },
  {
    category: 'price',
    question: '体験レッスンの料金と持ち物を教えてください。',
    answer: `体験料金は以下の通りです。
・個別指導：5,000円（90分）
・少人数制：1,000円（90分）

持ち物は、運動できる服装、シューズ、飲み物、タオル、そして「上手くなりたい」という気持ちをお持ちください。`
  },
  {
    category: 'price',
    question: '兄弟割引や紹介特典はありますか？',
    answer: `ございます。ご兄弟で受講される場合は、お二人目以降の月会費を20%OFFとさせていただいております。
紹介特典については、選手の成長をバックアップする特別な特典をご用意しています。詳細は公式LINEよりお問い合わせください。`
  },

  // 3. Training (Method, Ball, Online, Results)
  {
    category: 'training',
    question: 'ボールを使った練習はありますか？それともフィジカルだけですか？',
    answer: `はい、ボールも使用します。

90分のセッションのうち、約60〜70分はボールを使わず「身体の土台作り（フィジカル）」に集中し、最後の約20分でその動きを「実際のサッカーの動き」に落とし込むためのボールトレーニングを行います。

一般的なフィジカルスクールでは身体作りだけで終わってしまい、サッカースクールでは身体の使い方まで深く踏み込めないことが多いです。
当ラボでは、フィジカルで広げた身体のポテンシャルを、即座にサッカーのプレーに繋げる（転換する）プロセスまで責任を持って指導します。`
  },
  {
    category: 'training',
    question: 'オンラインでも指導を受けられますか？',
    answer: `はい、可能です。Zoom等のビデオ通話ツールを使用して実施いたします。

スマートフォンやタブレットがあれば、リアルタイムで動作を確認しながら、フォーム修正の言語化やトレーニング指導を行うことが可能です。
遠方にお住まいの方にご好評いただいております。`
  },
  {
    category: 'training',
    question: '変化を実感できるまでどのくらいの期間がかかりますか？',
    answer: `個人差はありますが、週1回の受講で「約2ヶ月」を一区切りとして変化を感じる選手が多いです。脳が新しい動きを学習し、意識しなくても身体が勝手に反応するようになるまで、段階を追って指導していきます。`
  },
  {
    category: 'training',
    question: '自主練の相談もできますか？',
    answer: `はい、大歓迎です。練習時間外の「自律」が成長を加速させます。ラボでの指導に基づいた、その選手専用の自主練メニューをLINE等でアドバイスさせていただきます。`
  },
  {
    category: 'training',
    question: 'セレクション対策や進路相談はできますか？',
    answer: `代表の高橋が、自身の全国ベスト8の経験とフィジカルコーチ目線から提言を行います。

例えば「高いレベルの高校を目指すなら、今の年齢でどれくらいのフィジカル能力が必要か」といった、具体的な基準についてお話しすることが可能です。
目指すレベルに対して必要なフィジカル要素の到達度を明確にし、成長に必要な提言をさせていただきます。`
  },

  // 4. Target & Gear (Shoes, Other schools, Beginners)
  {
    category: 'target',
    question: 'スパイクとトレーニングシューズ、どちらを用意すればいいですか？',
    answer: `会場によって異なります。

・屋外グラウンドの場合：スパイク（固定式）を推奨しています。
・屋内アリーナの場合：フットサルシューズ（裏が飴色のもの等）をご用意ください。

会場が不明な場合やご不安な場合は、その都度公式LINEにてご案内させていただきます。`
  },
  {
    category: 'target',
    question: '他のスクールやチームに通っていても大丈夫ですか？',
    answer: `もちろんです。当ラボはフィジカル的な土台を整えてから、それを実際の技術に落とし込むプロセスを大切にしています。

他の活動と並行していただいて構いませんが、1週間の中での「疲労度」や「強度」は考慮する必要があります。
当然ながら、疲労がない状態で受講される方が最も高い効果を発揮できるため、お子様のコンディションを見ながら、スケジュールのバランスについては相談して決めていきましょう。`
  },
  {
    category: 'target',
    question: '初心者や低学年（小4未満）位でも大丈夫ですか？',
    answer: `大歓迎です。小4未満のお子様については、様々な動きを覚えたり、多様な人と関わることを重視した「少人数レッスン（グループセッション）」への参加を優先的に推奨しております。

もちろんパーソナルトレーニングも可能ですが、発育発達の段階に合わせて、まずは遊びの中に科学的要素を取り入れたメニューで、楽しみながら身体と心の基礎を作ることを重要視しています。`
  },

  // 5. Support & Care (Parents, Feedback, Medical)
  {
    category: 'support',
    question: 'レッスン後のフィードバックはありますか？',
    answer: `はい、実施しています。

セッション終了後、その日に話した重要な内容や修正点などをまとめた画像を作成したり、LINEのメッセージで要点をまとめてお伝えしています。
見学に来られなかった保護者様や、選手自身の復習用として非常に好評いただいております。`
  },
  {
    category: 'support',
    question: '見学は可能ですか？',
    answer: `はい、むしろ積極的に見学されることを推奨しています。保護者・トレーナー・選手の3者の関係性が、お子様の成長にとって非常に重要だと考えているからです。

見学を通じてトレーニングの内容を共有し、ご家庭でお子様とポジティブな対話をしていただくことで、選手・家庭・ラボが一体となったサポート体制を作りたいと考えています。
お子様から家でトレーニングやサッカーの話が前向きに出るようであれば送迎のみレベルでも大丈夫ですが、まずは3人の信頼関係を深めることから始めましょう。

ただし、お子様が指導に集中し自律して取り組む環境を作るため、ピッチ外からのお声がけはお控えいただき、見守っていただくスタンスをお願いしております。`
  },
  {
    category: 'support',
    question: '保護者の付き添いや当番はありますか？',
    answer: `一切ございません。一方で、当ラボとしては保護者・トレーナー・選手の3者の関係構築を非常に重視しているため、可能であれば積極的に見学されることを推奨しています。

見学を通じてトレーニングの内容を共有し、ご家庭でお子様とポジティブな対話をしていただくことで、選手・家庭・ラボが一体となったサポート体制を作りたいと考えています。
お子様から家でトレーニングやサッカーの話が前向きに出るようであれば送迎のみレベルでも大丈夫ですが、まずは3人の信頼関係を深めることから始めましょう。`
  },
  {
    category: 'support',
    question: 'オスグッドやシーバー病などの成長痛があっても受けられますか？',
    answer: `まず医療機関の受診をお勧めし、ドクターから運動許可をもらうことが第一です。

運動許可が出てから復帰までの間や、完全に毎回痛みが出るのではなく「たまに練習が終わった後に痛みが出る」程度であれば、当ラボで動作分析を行い根本改善に向けた指導を行うことが可能です。
痛みを我慢するのではなく、理学療法士の視点で負担の少ないフォームとセルフケアを習得しましょう。`
  },
  {
    category: 'support',
    question: '怪我のあとのリハビリとして通うことは可能ですか？',
    answer: `可能です。病院の理学療法士からの申し送りや、チームとの連携を取りながら進めるのがベストです。
そのため、医療機関や所属チームからの情報を保護者様が仲介していただく形で、密にコミュニケーションを取りながら実施したいと考えています。

再発を防ぐための身体操作を徹底的に落とし込み、怪我をする前よりも高いパフォーマンスでの競技復帰（リターン・トゥ・プレー）を目指します。`
  },
  {
    category: 'support',
    question: '無理な勧誘はありませんか？',
    answer: `一切ございません。当ラボの理念に共感し、お子様自身が「ここで上手くなりたい」と強く思えることが成長の絶対条件だと考えているからです。体験を通して納得された場合のみ、ご入会をご検討ください。`
  },
];

export const FAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('schedule');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    setOpenIndex(null); // Close open accordion when switching categories
  };

  const filteredFaqs = faqs.filter(faq => faq.category === activeCategory);

  return (
    <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden">
       {/* Background Decor */}
       <div className="absolute inset-0 bg-grid-pattern opacity-5 bg-[length:30px_30px]"></div>

       <div className="max-w-4xl mx-auto px-6 relative z-10">
         <FadeIn>
           <div className="text-center mb-12">
             <div className="flex items-center justify-center gap-2 mb-4 text-brand-blue">
                <HelpCircle size={24} />
                <span className="font-bold tracking-widest font-oswald text-sm">Q&A</span>
             </div>
             <h2 className="font-oswald text-4xl md:text-5xl font-black text-brand-black uppercase tracking-tight">
               よくある質問
             </h2>
           </div>

           {/* Category Tabs - Scrollable on mobile if needed */}
           <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
             {categories.map((cat) => (
               <button
                 key={cat.id}
                 onClick={() => handleCategoryChange(cat.id)}
                 className={`flex items-center gap-2 px-4 py-3 md:px-5 rounded-full text-sm md:text-base font-bold transition-all duration-300 transform hover:scale-105 ${
                   activeCategory === cat.id
                     ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/30'
                     : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50 hover:text-brand-blue hover:border-brand-blue/30'
                 }`}
               >
                 <cat.icon size={18} />
                 <span className="whitespace-nowrap">{cat.label}</span>
               </button>
             ))}
           </div>
         </FadeIn>

         <div className="min-h-[400px]"> {/* Min height to prevent layout shift jumping */}
           <div className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <FadeIn key={`${activeCategory}-${index}`} delay={index * 50}>
                  <div 
                    className={`bg-white rounded-2xl border transition-all duration-300 ${
                      openIndex === index ? 'border-brand-blue shadow-lg shadow-brand-blue/5' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                      aria-expanded={openIndex === index}
                    >
                      <span className={`font-bold text-lg md:text-xl pr-8 transition-colors ${
                        openIndex === index ? 'text-brand-blue' : 'text-brand-black group-hover:text-brand-blue'
                      }`}>
                        {faq.question}
                      </span>
                      <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        openIndex === index ? 'bg-brand-blue text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                      }`}>
                        {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        openIndex === index ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="p-6 pt-0 text-slate-600 font-medium leading-relaxed border-t border-transparent whitespace-pre-wrap">
                        <div className="h-px w-full bg-slate-100 mb-4"></div>
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
           </div>
         </div>

       </div>
    </section>
  );
};
import React, { useEffect } from 'react';
import LucideIcon from './LucideIcon';

interface AboutPageProps {
  onNavigateHome: () => void;
  onNavigateBlog: () => void;
  onCtaclick: () => void;
}

export default function AboutPage({ onNavigateHome, onNavigateBlog, onCtaclick }: AboutPageProps) {
  useEffect(() => {
    document.title = '飛田新地ワークについて｜運営者情報・料亭直営体制・情報発信方針【公式】';
    const desc = '飛田新地料理組合加盟の老舗料亭グループが直接運営する公式採用窓口「飛田新地ワーク」の運営体制、専任スタッフのサポート方針、正確な情報公開基準をご案内します。';
    const canonicalUrl = 'https://tobitashinchiwork.com/company';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', canonicalUrl);
      document.head.appendChild(canonicalLink);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', document.title);
  }, []);

  return (
    <div className="min-h-screen bg-surface py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <button 
            onClick={onNavigateHome}
            className="hover:text-rose-600 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <LucideIcon name="Home" size={13} />
            <span>ホーム</span>
          </button>
          <span>/</span>
          <span className="text-zinc-800 font-bold">飛田新地ワークについて（運営体制）</span>
        </div>

        {/* Hero Card with Traditional Ryotei Visual */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-rose-100/80 shadow-sm mb-8 relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-700 text-xs font-bold px-3.5 py-1.5 rounded-full mb-4">
            <LucideIcon name="ShieldCheck" size={14} className="text-rose-600" />
            <span>飛田新地料理組合加盟・老舗直営グループ</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-900 leading-tight mb-4 font-display">
                歴史ある料亭グループの直接募集<br />
                <span className="text-rose-600">飛田新地ワーク 公式求人サイト</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-4">
                「飛田新地ワーク」は、飛田新地料理組合に加盟する老舗料亭グループが直接運営している求人サイトです。
                老舗料亭の直営店だからこそ、エリア全体の撮影禁止や専任スタッフによるサポートなど、働く女性が安心できる環境をしっかり守っています。
              </p>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100">
                  <LucideIcon name="CheckCircle2" size={13} className="text-rose-600" />
                  <span>よくわからない手数料・雑費の天引きゼロ</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100">
                  <LucideIcon name="CheckCircle2" size={13} className="text-rose-600" />
                  <span>24時間専任スタッフが直接対応</span>
                </span>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-rose-200/80 group bg-zinc-900 aspect-16/10 sm:aspect-4/3">
                <img
                  src="/images/ryotei_lantern_illust_1798274666599.jpg"
                  alt="飛田新地 料亭の街並みと提灯"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-xs font-bold block text-white drop-shadow-sm">飛田新地料理組合 加盟直営料亭</span>
                  <span className="text-[11px] text-zinc-300">伝統のおもてなしと透明な直営運営</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-rose-100">
            <div className="p-4 bg-rose-50/50 rounded-2xl">
              <div className="text-xs text-zinc-500 font-bold mb-1">長年の運営実績</div>
              <div className="text-xl font-black text-rose-600">創業40余年</div>
              <div className="text-[11px] text-zinc-600 mt-0.5">料理組合加盟の老舗直営</div>
            </div>
            <div className="p-4 bg-rose-50/50 rounded-2xl">
              <div className="text-xs text-zinc-500 font-bold mb-1">未経験スタート比率</div>
              <div className="text-xl font-black text-rose-600">90%以上</div>
              <div className="text-[11px] text-zinc-600 mt-0.5">初心者向けの個別レクチャー完備</div>
            </div>
            <div className="p-4 bg-rose-50/50 rounded-2xl">
              <div className="text-xs text-zinc-500 font-bold mb-1">報酬システム</div>
              <div className="text-xl font-black text-rose-600">売上50%バック</div>
              <div className="text-[11px] text-zinc-600 mt-0.5">退勤時に全額現金で即日手渡し</div>
            </div>
          </div>
        </div>

        {/* 3 Core Commitments */}
        <div className="space-y-6 mb-10">
          <h2 className="text-xl sm:text-2xl font-black text-zinc-900 flex items-center gap-2">
            <LucideIcon name="Sparkles" size={22} className="text-rose-600" />
            <span>働く女性を守る3つの直営ポリシー</span>
          </h2>

          <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-black text-lg shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-base text-zinc-900 mb-1.5">Web顔出しゼロ・徹底したプライバシー管理</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  飛田新地では街全体で撮影行為が厳しく禁止されており、当グループでもネットやSNSへの写真掲載は一切行いません。
                  源氏名での勤務、身分証の厳重管理、副業Wワークの方の住民税普通徴収アドバイスまで丁寧にサポートします。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-black text-lg shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-base text-zinc-900 mb-1.5">ノルマ・罰金・飲酒なしの自由シフト制</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  指名獲得ノルマや同伴・アフター、お客さまとの連絡先交換は一切不要です。お酒を飲む必要もありません。
                  週1日・短時間・期間限定など、ご自身の学業や本業に合わせて無理なくシフトを選べます。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-black text-lg shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-base text-zinc-900 mb-1.5">直営スタッフによる継続フォロー体制</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  現場経験のある専任スタッフが相談窓口と店舗フォローを一貫して担当します。
                  入店前の疑問解消はもちろん、勤務開始後の体調管理やシフト調整までいつでも気兼ねなく頼れる環境です。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white text-center shadow-lg">
          <h3 className="text-xl sm:text-2xl font-black mb-2">まずは見学や無料相談から始めてみませんか？</h3>
          <p className="text-xs sm:text-sm text-rose-100 mb-6 max-w-lg mx-auto">
            履歴書不要・私服のまま見学できます。条件や雰囲気を確かめてから検討したい方もお気軽にご連絡ください。
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <button
              onClick={onCtaclick}
              className="w-full sm:w-auto bg-white text-rose-600 hover:bg-rose-50 font-bold px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <LucideIcon name="MessageCircle" size={16} />
              <span>無料相談・応募フォームへ</span>
            </button>
            <button
              onClick={onNavigateBlog}
              className="w-full sm:w-auto bg-rose-700/60 hover:bg-rose-700 text-white font-bold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <LucideIcon name="BookOpen" size={16} />
              <span>お仕事コラムを読む</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

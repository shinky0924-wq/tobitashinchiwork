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
                老舗料亭グループが直接向き合う<br />
                <span className="text-rose-600">飛田新地ワークの採用ポリシー</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-4">
                「飛田新地ワーク」は、飛田新地料理組合に名を連ねる直営料亭グループが自ら情報発信と応募受付を行う公式サイトです。
                現場の実情を知る直営窓口だからこそ、報酬の計算ルールから身バレ対策・個室マンションの手配まで曖昧にせず誠実にお伝えしています。
              </p>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100">
                  <LucideIcon name="CheckCircle2" size={13} className="text-rose-600" />
                  <span>不明瞭な差し引き・雑費カットなし</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100">
                  <LucideIcon name="CheckCircle2" size={13} className="text-rose-600" />
                  <span>専任担当がLINEで24時間直接回答</span>
                </span>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-rose-200/80 group bg-zinc-900 aspect-16/10 sm:aspect-4/3">
                <img
                  src="/images/about_courtyard_garden_1798467721370.jpg"
                  alt="飛田新地ワーク 老舗料亭の中庭と桜"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-xs font-bold block text-white drop-shadow-sm">飛田新地料理組合 加盟直営グループ</span>
                  <span className="text-[11px] text-zinc-300">誠実な情報公開と安心の現場運営</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-rose-100">
            <div className="p-4 bg-rose-50/50 rounded-2xl">
              <div className="text-xs text-zinc-500 font-bold mb-1">積み重ねた信頼</div>
              <div className="text-xl font-black text-rose-600">創業40余年</div>
              <div className="text-[11px] text-zinc-600 mt-0.5">歴史ある直営料亭の運営基盤</div>
            </div>
            <div className="p-4 bg-rose-50/50 rounded-2xl">
              <div className="text-xs text-zinc-500 font-bold mb-1">はじめての方の割合</div>
              <div className="text-xl font-black text-rose-600">約9割が未経験</div>
              <div className="text-[11px] text-zinc-600 mt-0.5">初日前の個別レクチャーで安心</div>
            </div>
            <div className="p-4 bg-rose-50/50 rounded-2xl">
              <div className="text-xs text-zinc-500 font-bold mb-1">明快な精算ルール</div>
              <div className="text-xl font-black text-rose-600">50%即日手渡し</div>
              <div className="text-[11px] text-zinc-600 mt-0.5">毎回退勤時に現金でお渡し</div>
            </div>
          </div>
        </div>

        {/* 3 Core Commitments */}
        <div className="space-y-6 mb-10">
          <h2 className="text-xl sm:text-2xl font-black text-zinc-900 flex items-center gap-2">
            <LucideIcon name="Sparkles" size={22} className="text-rose-600" />
            <span>飛田新地ワークが徹底する3つの約束</span>
          </h2>

          <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-black text-lg shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-base text-zinc-900 mb-1.5">写真非公開・暮らしを守る秘密厳守</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  通り全体の撮影禁止規約に加え、公式サイトやSNSへキャストの写真を掲載することは一切ありません。
                  源氏名での勤務や郵便物ゼロの運用、副業される方の住民税「普通徴収」手続きまで実務面からしっかり支えます。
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
                <h3 className="font-bold text-base text-zinc-900 mb-1.5">自分の生活リズムを優先できる柔軟な働き方</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  お酒を飲む接客や営業連絡、指名ノルマ・欠勤罰金といったプレッシャーは一切設けていません。
                  週1回だけ・昼の数時間だけ・長期休暇の短期集中など、学業や昼職を軸にした無理のないシフトを尊重します。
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
                <h3 className="font-bold text-base text-zinc-900 mb-1.5">相談から入店後まで途切れない直営フォロー</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  応募前の質問対応から当日の見学案内、働き始めてからのシフト調整や体調相談まで、同じ直営窓口が一貫して向き合います。
                  条件に納得できなければ見学だけで終えることも自由ですので、ご自身のペースで検討いただけます。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white text-center shadow-lg">
          <h3 className="text-xl sm:text-2xl font-black mb-2">まずは雰囲気を確かめるだけでも歓迎です</h3>
          <p className="text-xs sm:text-sm text-rose-100 mb-6 max-w-lg mx-auto">
            履歴書はいらず普段着のままで見学できます。気になる条件や不安を先に解消したい方も気軽にメッセージをお送りください。
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <button
              onClick={onCtaclick}
              className="w-full sm:w-auto bg-white text-rose-600 hover:bg-rose-50 font-bold px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <LucideIcon name="MessageCircle" size={16} />
              <span>LINEで無料相談してみる</span>
            </button>
            <button
              onClick={onNavigateBlog}
              className="w-full sm:w-auto bg-rose-700/60 hover:bg-rose-700 text-white font-bold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <LucideIcon name="BookOpen" size={16} />
              <span>お仕事コラム一覧を見る</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

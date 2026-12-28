/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import LucideIcon from './LucideIcon';

interface BenefitsShowcaseProps {
  onCtaclickWithData?: (data: string) => void;
  onCtaclick?: () => void;
}

export const BENEFITS_ITEMS = [
  {
    id: 'benefit-zero-deduction',
    icon: 'ShieldCheck',
    color: 'from-amber-500 to-rose-500',
    badge: '天引き完全0円',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
    title: '雑費・変な天引きは一切0円',
    summary: '厚生費やロッカー代、待機カットなどの引かれ物はゼロ。がんばった分がそのまま手元に残ります。',
    points: [
      '売上50%バック・その日のうちに全額を現金で手渡し',
      '雑費・部屋代・待機カットなど余計な差し引きは一切なし',
      'お客さまからいただいたチップも100%そのまま自分のものに'
    ]
  },
  {
    id: 'benefit-dorm',
    icon: 'Home',
    color: 'from-rose-500 to-pink-500',
    badge: '即日入居対応',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
    title: '家具家電付き・オートロック完全個室寮',
    summary: '家電やWi-Fiがそろったきれいなワンルームマンションを用意。少ない荷物でその日から新生活をスタートできます。',
    points: [
      '敷金・礼金・保証人などの初期費用ゼロで当日から入居OK',
      '冷蔵庫・洗濯機・電子レンジ・テレビ・ベッド・エアコン・Wi-Fi完備',
      'オートロックとモニター付きインターホンで防犯・プライバシーも安心'
    ]
  },
  {
    id: 'benefit-transport',
    icon: 'Train',
    color: 'from-blue-500 to-indigo-500',
    badge: '往復交通費支給',
    badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
    title: '地方・遠方からの出稼ぎ交通費を全額サポート',
    summary: '全国各地から大阪へ来てくれる女性を対象に、往復の交通費をお店が全額サポートします。',
    points: [
      '新幹線・飛行機・特急・高速バスなどの往復代を全額支給',
      '領収書かチケットの控えを見せていただければ初日終わりに現金でお渡し',
      '2泊3日や週末だけの短期から長期滞在まで希望に合わせて調整OK'
    ]
  },
  {
    id: 'benefit-costume',
    icon: 'Sparkles',
    color: 'from-purple-500 to-rose-500',
    badge: '手ぶら出勤OK',
    badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
    title: 'ドレス・和装・靴・ヘアメイク道具を無料貸出',
    summary: '事前の買い揃えや大きな荷物は不要。上品なドレスや浴衣、ヒール、スタイリング備品まで店内に完備しています。',
    points: [
      'ワンピース・ドレス・浴衣・着物・パンプスまで豊富なサイズを展開',
      'ヘアアイロンやコテ、基本コスメ・アメニティも自由に利用可能',
      '普段着のまま手ぶらで出勤し、帰りは私服に着替えてそのまま退勤'
    ]
  },
  {
    id: 'benefit-alcohol-free',
    icon: 'Coffee',
    color: 'from-emerald-500 to-teal-500',
    badge: 'ノンアルコール',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    title: 'お酒の飲酒ゼロ＆ノルマ・罰金なし',
    summary: 'アルコール提供のない料亭スタイルのため、お酒が飲めない方も体調を崩さず自然体で働けます。',
    points: [
      'お酒を飲む必要がなく、翌日に本業や学業がある方でも無理なく両立',
      '指名ノルマ・売上目標・同伴・アフター・欠勤罰金はすべてなし',
      '1回15〜20分の短時間おもてなしだから体力負担も最小限'
    ]
  },
  {
    id: 'benefit-support',
    icon: 'HeartHandshake',
    color: 'from-pink-500 to-rose-500',
    badge: '専任スタッフ常駐',
    badgeBg: 'bg-pink-100 text-rose-800 border-pink-200',
    title: '専任スタッフ常駐＆徹底した身バレ防止',
    summary: '現場経験を持つ担当者が体調やシフトをきめ細かくフォロー。街全体の撮影禁止ルールでプライバシーも万全です。',
    points: [
      '専任スタッフと各店舗のベテラン仲居さんが連携して安心見守り',
      'Webサイト・SNS・店頭への顔写真掲載は100%ゼロ（完全非公開）',
      '源氏名での勤務・私服通勤・ご希望エリアに配慮した配属調整に対応'
    ]
  }
];

export const BENEFIT_COMPARISONS = [
  {
    item: '雑費・天引き',
    ourShop: '完全0円（よくわからない引かれ物は一切なし）',
    otherShop: '厚生費や待機料などの名目で日給から数千円〜1万円超を天引き'
  },
  {
    item: '報酬の受け取り',
    ourShop: '売上50%を退勤時に全額現金で即日手渡し',
    otherShop: '日払い上限あり・残額は翌月振込や精算保留になるケースも'
  },
  {
    item: '遠方交通費',
    ourShop: '全国各地からの往復移動費を全額支給',
    otherShop: '自己負担、または厳しい規定本数を達成しないと支給対象外'
  },
  {
    item: '住居・個室寮',
    ourShop: 'オートロック・家具家電付き完全個室マンションへ即日入居',
    otherShop: '相部屋や老朽物件、あるいは高額な保証金・初期費用が必要'
  },
  {
    item: '衣装・身支度',
    ourShop: 'ドレス・和装・靴・ヘアアイロン・備品をすべて無料貸出',
    otherShop: '衣装レンタル費やクリーニング代が毎回報酬から差し引かれる'
  },
  {
    item: 'お酒・体調面',
    ourShop: '飲酒ゼロ（お茶やソフトドリンクのみでおもてなし）',
    otherShop: 'お酒の付き合いが求められ、二日酔いや体調管理が大変'
  },
  {
    item: '写真・プライバシー',
    ourShop: 'ネット写真掲載ゼロ・街全体で撮影禁止・完全源氏名',
    otherShop: '求人ページやSNSへの宣材写真・体型写真の掲載が必須'
  },
  {
    item: '現場フォロー',
    ourShop: '専任スタッフ常駐＋ベテラン仲居さんが常にそばで見守り',
    otherShop: '男性スタッフのみで細かな体調や悩みを相談しづらい'
  }
];

export default function BenefitsShowcase({ onCtaclickWithData, onCtaclick }: BenefitsShowcaseProps) {
  const handleInquiry = (topic: string) => {
    const msg = `【待遇に関するご相談】${topic}について詳しく教えてください。`;
    if (onCtaclickWithData) {
      onCtaclickWithData(msg);
    } else if (onCtaclick) {
      onCtaclick();
    }
  };

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-rose-100 shadow-sm mb-10 relative overflow-hidden scroll-mt-20" id="benefits-section">
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-rose-100/40 via-pink-50/20 to-transparent rounded-full blur-2xl -z-0 pointer-events-none" />

      <div className="relative z-10 mb-8">
        {/* Top Badges */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-[11px] font-black px-3 py-1 rounded-full shadow-2xs">
            <LucideIcon name="ShieldCheck" size={12} />
            <span>料理組合正規加盟 直営公式待遇</span>
          </span>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full border shadow-2xs bg-rose-100 text-rose-800 border-rose-200">
            🎁 充実の福利厚生・生活サポート制度
          </span>
          <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 text-[11px] font-bold px-3 py-1 rounded-full border border-rose-200/60">
            <LucideIcon name="Sparkles" size={12} className="text-rose-500" />
            <span>天引き・雑費完全ゼロ保証</span>
          </span>
        </div>

        {/* Main 2-Column: Title & Overview (Left) + High-Quality Visual Photo Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Main Title H2 */}
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-3">
              待遇・福利厚生
              <span className="block text-base sm:text-xl font-bold text-rose-600 mt-1 font-sans">
                雑費・天引きゼロ・家具家電付き個室寮・往復交通費支給・衣装無料
              </span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed mb-4">
              飛田新地ワークの直営料亭では、余計な出費を気にせずしっかり稼げるように手厚い待遇を用意しています。よくわからない天引きや雑費は一切なく、オートロック付きの完全個室マンション寮や全国からの往復交通費支給など、暮らしの面までしっかりサポートします。
            </p>

            {/* Quick Trust Checklist Pills */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>家具家電付き個室寮 即日入居</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>遠方往復交通費 全額サポート</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>衣装・コスメ・備品 無料貸出</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>専任スタッフ常駐＆プライバシー厳守</span>
              </span>
            </div>
          </div>

          {/* Hero Image Card */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-rose-200/80 group bg-zinc-900">
              <div className="aspect-16/10 sm:aspect-16/9 lg:aspect-4/3 w-full overflow-hidden">
                <img
                  src="/images/guide_editorial_illust_1798289059036.jpg"
                  alt="飛田新地ワーク 待遇・福利厚生・完全個室寮・生活サポート"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.src = '/images/ryotei_lantern_illust_1798274666599.jpg';
                  }}
                />
              </div>
              {/* Atmospheric Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
              
              {/* Top Badge on Photo */}
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-white border border-white/25 shadow-xs">
                  <span>🎁</span>
                  <span>直営公式待遇</span>
                </span>
              </div>

              {/* Bottom Info on Photo */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-xs font-bold leading-tight drop-shadow-md mb-1 text-white">
                  少ない荷物でその日から新生活をスタート
                </p>
                <div className="flex items-center justify-between text-[11px] text-zinc-200">
                  <span className="flex items-center gap-1">
                    <LucideIcon name="ShieldCheck" size={13} className="text-emerald-400" />
                    <span>完全個室マンション寮完備</span>
                  </span>
                  <span className="text-rose-300 font-black">初期費用0円</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Answer Summary Box (30秒要約) */}
        <div className="bg-gradient-to-r from-rose-50 via-pink-50/50 to-white rounded-2xl p-4 sm:p-5 border border-rose-200/80 mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-xs sm:text-sm">
              <LucideIcon name="Sparkles" size={15} className="text-rose-600" />
              <span>【30秒でわかる要点】飛田新地ワークの待遇ポイント</span>
            </div>
            <span className="text-[10px] font-bold bg-white text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full shadow-2xs">
              待遇まとめ
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-medium">
            飛田新地ワークの直営料亭は「変な引かれ物ゼロ」を徹底。家具家電付きの完全個室マンション寮への即日入居、全国からの往復交通費支給、ドレス・浴衣・コスメ備品の無料レンタルまで、初期費用をかけずにすぐ始められます。
          </p>
        </div>

        {/* 4 Stat Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="p-3.5 bg-rose-50/30 hover:bg-rose-50/60 rounded-2xl border border-rose-100/70 hover:border-rose-200 transition-all">
            <span className="text-[10px] text-zinc-500 font-bold block mb-0.5">雑費・引かれ物</span>
            <p className="font-display font-black text-rose-700 text-sm sm:text-base leading-snug">
              完全0円（天引き無）
            </p>
            <p className="text-[10px] text-zinc-500 mt-0.5 leading-tight">待機料や厚生費ゼロ</p>
          </div>
          <div className="p-3.5 bg-rose-50/30 hover:bg-rose-50/60 rounded-2xl border border-rose-100/70 hover:border-rose-200 transition-all">
            <span className="text-[10px] text-zinc-500 font-bold block mb-0.5">個室マンション寮</span>
            <p className="font-display font-black text-rose-700 text-sm sm:text-base leading-snug">
              即日入居OK
            </p>
            <p className="text-[10px] text-zinc-500 mt-0.5 leading-tight">家具家電＆Wi-Fi完備</p>
          </div>
          <div className="p-3.5 bg-rose-50/30 hover:bg-rose-50/60 rounded-2xl border border-rose-100/70 hover:border-rose-200 transition-all">
            <span className="text-[10px] text-zinc-500 font-bold block mb-0.5">出稼ぎ交通費</span>
            <p className="font-display font-black text-rose-700 text-sm sm:text-base leading-snug">
              往復全額支給
            </p>
            <p className="text-[10px] text-zinc-500 mt-0.5 leading-tight">新幹線・飛行機・バス代</p>
          </div>
          <div className="p-3.5 bg-rose-50/30 hover:bg-rose-50/60 rounded-2xl border border-rose-100/70 hover:border-rose-200 transition-all">
            <span className="text-[10px] text-zinc-500 font-bold block mb-0.5">衣装・ヘアメイク</span>
            <p className="font-display font-black text-rose-700 text-sm sm:text-base leading-snug">
              完全無料貸出
            </p>
            <p className="text-[10px] text-zinc-500 mt-0.5 leading-tight">手ぶら出勤OK</p>
          </div>
        </div>
      </div>

      {/* 6 Grid Benefits Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {BENEFITS_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between p-5 rounded-2xl border border-gray-100 hover:border-rose-300 bg-rose-50/20 hover:bg-white transition-all shadow-2xs hover:shadow-md group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <LucideIcon name={item.icon as any} size={20} />
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeBg}`}>
                  {item.badge}
                </span>
              </div>

              <h3 className="font-display font-bold text-base text-zinc-900 mb-1.5 group-hover:text-rose-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-600 font-medium leading-relaxed mb-3">
                {item.summary}
              </p>

              <div className="border-t border-rose-100/60 pt-3 space-y-1.5 mb-4">
                {item.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-1.5 text-xs text-zinc-700">
                    <LucideIcon name="CheckCircle2" size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span className="leading-tight">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleInquiry(item.title)}
              className="w-full mt-auto py-2 px-3 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <LucideIcon name="MessageCircle" size={13} />
              <span>この待遇についてLINEで質問する</span>
            </button>
          </div>
        ))}
      </div>

      {/* Comparison Table: Our Shop vs General Other Shops */}
      <div className="bg-rose-50/40 rounded-2xl p-5 sm:p-6 border border-rose-100 mb-8">
        <div className="flex items-center gap-2 mb-3">
          <LucideIcon name="CheckCheck" size={18} className="text-rose-600" />
          <h3 className="font-display font-bold text-base sm:text-lg text-zinc-900">
            当直営店の安心待遇 vs 一般的な他店・他業種の比較
          </h3>
        </div>
        <p className="text-xs text-zinc-600 mb-4">
          「求人票に書いてあることと実際が違った」という後悔をさせないために、当店はすべての条件を100%オープンに公開しています。
        </p>

        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-2xs">
          <table className="w-full text-xs text-left">
            <thead className="bg-rose-50 text-rose-900 font-bold border-b border-gray-200">
              <tr>
                <th className="p-3 w-1/4">待遇・サポート項目</th>
                <th className="p-3 w-2/5 bg-rose-100/80 text-rose-950 font-extrabold">当グループ直営料亭</th>
                <th className="p-3 w-1/3 bg-gray-100 text-gray-700">一般的な他店・風俗他店</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {BENEFIT_COMPARISONS.map((comp, idx) => (
                <tr key={idx} className="hover:bg-rose-50/20">
                  <td className="p-3 font-bold text-zinc-900 border-r border-gray-100">{comp.item}</td>
                  <td className="p-3 font-bold text-rose-700 bg-rose-50/30 border-r border-gray-100 flex items-start gap-1.5">
                    <LucideIcon name="CheckCircle2" size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{comp.ourShop}</span>
                  </td>
                  <td className="p-3 text-zinc-500">{comp.otherShop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

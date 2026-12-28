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
    badge: '差し引き0円',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
    title: '不明瞭な天引き・雑費カットは一切ゼロ',
    summary: 'ロッカー利用料や厚生費、待機による減額など分かりにくい差し引きは設けていません。働いた成果がそのまま手取りになります。',
    points: [
      '組合基準の50%バック・退勤時に毎回その場で現金手渡し',
      '雑費・控除・待機ペナルティなどのマイナス項目は一切なし',
      'お客さまから頂戴した心付け（チップ）も全額ご本人の収入に'
    ]
  },
  {
    id: 'benefit-dorm',
    icon: 'Home',
    color: 'from-rose-500 to-pink-500',
    badge: '当日入居OK',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
    title: '生活家電つき・オートロック付き完全個室マンション',
    summary: '暮らしに必要な家電やネット回線が整ったワンルームをご用意。身軽な荷物ですぐ大阪生活を始められます。',
    points: [
      '敷金・礼金・保証人手続きなしで到着したその日から入居可能',
      'ベッド・エアコン・冷蔵庫・洗濯機・電子レンジ・Wi-Fiを完備',
      'オートロックとモニター付きインターホンで防犯面も心強い環境'
    ]
  },
  {
    id: 'benefit-transport',
    icon: 'Train',
    color: 'from-blue-500 to-indigo-500',
    badge: '移動費サポート',
    badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
    title: '遠方エリアからの往復移動費を全額サポート',
    summary: '関西圏外からお越しになる方でも負担なく挑戦できるよう、往復の交通費をお店側でしっかり補助します。',
    points: [
      '新幹線・航空便・特急・夜行バスなど移動手段に合わせて支給',
      '領収書または乗車券の控えを確認のうえ初日終了時に現金支給',
      '週末2泊3日のプチ出稼ぎから長期滞在まで日程を自由に調整'
    ]
  },
  {
    id: 'benefit-costume',
    icon: 'Sparkles',
    color: 'from-purple-500 to-rose-500',
    badge: '手ぶら通勤',
    badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
    title: '衣装・シューズ・スタイリング備品を無料貸与',
    summary: '新しく服や靴を買い揃える必要はありません。雰囲気に合うワンピースや浴衣、ヘアケア備品まで店舗に揃っています。',
    points: [
      'ワンピース・ドレス・浴衣・和装・パンプスを幅広いサイズで常備',
      'ヘアアイロン・ドライヤー・基礎アメニティも店内で自由に利用可能',
      '行き帰りとも普段着のまま通えて自宅に荷物を増やさず済む'
    ]
  },
  {
    id: 'benefit-alcohol-free',
    icon: 'Coffee',
    color: 'from-emerald-500 to-teal-500',
    badge: '飲酒ゼロ',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    title: 'お酒の席なし＆ノルマ・ペナルティ一切不要',
    summary: 'お茶やソフトドリンクのみでお迎えする料亭スタイルのため、お酒が体質に合わない方も健康リズムを崩さず働けます。',
    points: [
      'アルコール不要なので翌日の本業や講義にも疲れを持ち越さない',
      '指名ノルマ・営業連絡・同伴・アフター・欠勤罰金はすべてなし',
      '1回15〜20分中心の区切りやすい接客で体力への負担も軽め'
    ]
  },
  {
    id: 'benefit-support',
    icon: 'HeartHandshake',
    color: 'from-pink-500 to-rose-500',
    badge: '直営フォロー',
    badgeBg: 'bg-pink-100 text-rose-800 border-pink-200',
    title: '直営スタッフの伴走＆徹底した身バレ防止策',
    summary: '現場を熟知した専任担当がシフトや体調の相談に随時対応。エリア全体の撮影禁止ルールと併せて秘密を守り抜きます。',
    points: [
      '専任スタッフと店頭の仲居さんが連携し初日から落ち着いて働ける',
      'Web媒体・SNS・店頭への顔写真やプロフィール掲載は完全ゼロ',
      '源氏名徹底・私服通勤・生活圏に配慮した店舗選びにも柔軟対応'
    ]
  }
];

export const BENEFIT_COMPARISONS = [
  {
    item: '雑費・差し引き',
    ourShop: '完全0円（不明瞭な控除・待機カットなし）',
    otherShop: '厚生費や待機料などの名目で毎回報酬から数千円以上を天引き'
  },
  {
    item: 'お給料の受け取り方',
    ourShop: '売上50%分を退勤時に毎回その場で全額現金手渡し',
    otherShop: '日払いに上限があり残額は翌月振込や精算待ちになるケースが多い'
  },
  {
    item: '遠方からの移動費',
    ourShop: '全国各地からの往復交通費をしっかり補助',
    otherShop: '全額自己負担、または高い本数条件を満たさないと支給されない'
  },
  {
    item: '住まい・個室寮',
    ourShop: 'オートロック・家具家電付きワンルームへ初期費用ゼロで当日入居',
    otherShop: '相部屋や設備の古い物件、高額な入居保証金が求められる場合あり'
  },
  {
    item: '衣装・身支度の負担',
    ourShop: 'ドレス・和装・靴・ヘアアイロン・基礎備品をすべて無料貸与',
    otherShop: '衣装レンタル代やクリーニング費が毎出勤ごとに差し引かれる'
  },
  {
    item: 'お酒・生活リズム',
    ourShop: '飲酒ゼロ（お茶・ソフトドリンクのみなので翌日に響かない）',
    otherShop: '飲酒の付き合いが避けられず体調管理や本業との両立が難しい'
  },
  {
    item: '身バレ対策',
    ourShop: 'ネット写真掲載ゼロ・街全体の撮影禁止・完全源氏名制',
    otherShop: '宣材写真や写メ日記の投稿が前提で知人に見つかるリスクが高い'
  },
  {
    item: '相談・現場フォロー',
    ourShop: '専任スタッフの個別フォロー＋店頭の仲居さんが常にそばで見守り',
    otherShop: '窓口が外部委託で現場との連携が薄く困ったときに頼りづらい'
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
            <span>飛田新地ワーク 直営グループの公式待遇</span>
          </span>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full border shadow-2xs bg-rose-100 text-rose-800 border-rose-200">
            🎁 暮らしまで支えるサポート制度
          </span>
          <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 text-[11px] font-bold px-3 py-1 rounded-full border border-rose-200/60">
            <LucideIcon name="Sparkles" size={12} className="text-rose-500" />
            <span>不明瞭な差し引きゼロ</span>
          </span>
        </div>

        {/* Main 2-Column: Title & Overview (Left) + High-Quality Visual Photo Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Main Title H2 */}
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-3">
              直営料亭の待遇・生活サポート
              <span className="block text-base sm:text-xl font-bold text-rose-600 mt-1 font-sans">
                雑費カットなし・家電つき個室マンション・遠方移動費補助・衣装無料
              </span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed mb-4">
              手元に残る金額を少しでも多く、初期負担はできる限り少なく——それが飛田新地ワークの直営基準です。分かりにくい雑費控除をなくしたうえで、即日入居できる個室マンションや全国からの移動費補助、無料衣装レンタルまでまとめて整えています。
            </p>

            {/* Quick Trust Checklist Pills */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>家電付き個室マンション 当日入居</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>遠方エリアの往復移動費補助</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>ドレス・和装・備品の無料貸与</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold border border-rose-100/80">
                <LucideIcon name="CheckCircle2" size={13} className="text-rose-600 shrink-0" />
                <span>専任スタッフ伴走＆秘密厳守</span>
              </span>
            </div>
          </div>

          {/* Hero Image Card */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-rose-200/80 group bg-zinc-900">
              <div className="aspect-16/10 sm:aspect-16/9 lg:aspect-4/3 w-full overflow-hidden">
                <img
                  src="/images/col_76.jpg"
                  alt="飛田新地ワーク 待遇・生活サポート・完全個室マンション"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.style.display = 'none';
                  }}
                />
              </div>
              {/* Atmospheric Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
              
              {/* Top Badge on Photo */}
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-white border border-white/25 shadow-xs">
                  <span>🎁</span>
                  <span>直営公式サポート</span>
                </span>
              </div>

              {/* Bottom Info on Photo */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-xs font-bold leading-tight drop-shadow-md mb-1 text-white">
                  スーツケースひとつで新生活をスタート
                </p>
                <div className="flex items-center justify-between text-[11px] text-zinc-200">
                  <span className="flex items-center gap-1">
                    <LucideIcon name="ShieldCheck" size={13} className="text-emerald-400" />
                    <span>完全個室マンション完備</span>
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
              <span>ひと目でわかる飛田新地ワークの待遇ポイント</span>
            </div>
            <span className="text-[10px] font-bold bg-white text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full shadow-2xs">
              直営基準
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-medium">
            飛田新地ワークでは雑費天引きを一切行わず、売上50%をそのまま当日手渡ししています。家電付き個室マンションへの当日入居や全国からの往復移動費サポート、無料衣装貸与まで揃っているため、初期費用をかけずに安心して働き始められます。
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

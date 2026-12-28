/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';

interface RecruitHubProps {
  onScrollToSection: (sectionId: string) => void;
  onNavigateToArticle?: (slug: string) => void;
  onNavigateToBlog?: (category?: string) => void;
  onNavigateCompare?: (categorySlug?: string) => void;
  onNavigateTopic?: (topicId: string) => void;
  onNavigateFaq?: () => void;
}

interface HubClusterItem {
  id: string;
  path: string;
  number: string;
  emoji: string;
  title: string;
  tagline: string;
  badge: string;
  badgeColor: string;
  icon: string;
  image: string;
  summary: string;
  keyPoints: string[];
  featuredArticles: {
    slug: string;
    title: string;
    tag: string;
  }[];
}

export default function RecruitHub({
  onScrollToSection,
  onNavigateToArticle,
  onNavigateToBlog,
  onNavigateCompare,
  onNavigateTopic,
  onNavigateFaq,
}: RecruitHubProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    const handleCategorySelect = (e: CustomEvent<string>) => {
      if (e.detail) {
        setActiveCategory(e.detail);
      }
    };
    window.addEventListener('select-hub-category' as any, handleCategorySelect);
    return () => window.removeEventListener('select-hub-category' as any, handleCategorySelect);
  }, []);

  // 12 Hub Nodes strictly mapping to user's Topic Cluster
  const clusterItems: HubClusterItem[] = [
    {
      id: "job",
      path: "/work-guide",
      number: "01",
      emoji: "🍵",
      title: "仕事内容",
      tagline: "玄関で笑顔を向けるシンプル接客・飲酒一切なし",
      badge: "座ってお出迎え",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      icon: "HeartHandshake",
      image: "/images/hero_banner_illust_1798274663728.jpg",
      summary: "玄関のお座敷に座ってにこっと笑顔を向けるだけ。声掛けや料金の説明は仲居さんにお任せでき、お酒なし・営業連絡ゼロで1回15〜20分の落ち着いた接客です。",
      keyPoints: ["玄関で笑顔を向けるシンプルなお出迎え", "声掛けとご案内はベテラン仲居さんが担当", "お酒ゼロ・お客様との連絡先交換なし"],
      featuredArticles: [
        { slug: "work-103-job-note", title: "飛田新地のお仕事内容と1日の流れ", tag: "お仕事ガイド" },
        { slug: "work-011-non-alcoholic", title: "お酒が飲めなくても安心して稼げる理由", tag: "ノンアル" }
      ]
    },
    {
      id: "salary",
      path: "/pay-system",
      number: "02",
      emoji: "💰",
      title: "給料・待遇",
      tagline: "売上50%バック・退勤時に全額を現金手渡し",
      badge: "即日日払い",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      icon: "Coins",
      image: "/images/guide_salary_illust_1798289051660.jpg",
      summary: "飛田新地ワークの直営料亭では売上の50%をわかりやすく還元。お仕事が終わったらその場で全額現金で手渡しし、雑費や待機カットなどの天引きも一切ありません。",
      keyPoints: ["売上の50%がそのまま手取りに", "その日の終わりに全額を現金で手渡し", "厚生費・雑費・罰金の天引きは完全0円"],
      featuredArticles: [
        { slug: "pay-004-income-rule", title: "報酬システムと売上50%バックの計算式", tag: "給料明細" },
        { slug: "pay-031-10million-savings", title: "飛田新地で目標貯金を叶えた女性の実例", tag: "貯金実績" }
      ]
    },
    {
      id: "beginner",
      path: "/first-time",
      number: "03",
      emoji: "🔰",
      title: "未経験",
      tagline: "在籍女性の約9割がナイトワーク完全初心者",
      badge: "初心者歓迎",
      badgeColor: "bg-pink-100 text-rose-700 border-pink-200",
      icon: "Sparkles",
      image: "/images/advisor_illust_1798274663929.jpg",
      summary: "在籍するキャストのほとんどが夜職未経験から始めています。専任スタッフと経験豊かな仲居さんが丁寧に寄り添い、初日でも不安なくスタートできます。",
      keyPoints: ["在籍女性の約9割が未経験から開始", "専任スタッフが初日から丁寧フォロー", "実技テストなし・分かりやすい口頭説明"],
      featuredArticles: [
        { slug: "start-003-first-note", title: "未経験の女性が最初に押さえたい基礎知識", tag: "初心者向け" },
        { slug: "start-009-age-and-looks", title: "容姿や年齢に自信がなくても活躍できる理由", tag: "採用基準" }
      ]
    },
    {
      id: "experienced",
      path: "/transfer",
      number: "04",
      emoji: "👑",
      title: "経験者",
      tagline: "他業種からの移籍に選ばれる高回転＆好環境",
      badge: "移籍歓迎",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      icon: "Award",
      image: "/images/cast_illust_two_1798274666445.jpg",
      summary: "Web写真掲載や営業連絡、重労働のお掃除は一切不要。集客力のある直営料亭だからこそ、他業種からの移籍初日から高い日給を目指せます。",
      keyPoints: ["営業LINE・指名競争・同伴アフターゼロ", "お風呂掃除など体力を削る作業は一切なし", "高い来客回転で初日から高収入を狙える"],
      featuredArticles: [
        { slug: "step-043-vs-other-night-jobs", title: "他ナイトワークとの働きやすさ・待遇比較", tag: "他業種比較" },
        { slug: "step-116-stamina-mental-care-100k", title: "無理なく高日給を維持するための体調管理", tag: "高収入" }
      ]
    },
    {
      id: "requirements",
      path: "/entry-rules",
      number: "05",
      emoji: "📋",
      title: "募集要項",
      tagline: "満20歳以上の女性限定・わかりやすい直営店の条件",
      badge: "満20歳以上",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      icon: "FileText",
      image: "/images/guide_line_illust_1798289058122.jpg",
      summary: "飛田新地料理組合加盟の直営料亭の応募条件と必要な持ち物をまとめました。満20歳以上の女性なら学歴・経験は不問で、履歴書不要・普段着のまま面接できます。",
      keyPoints: ["満20歳以上の女性（20歳未満・高校生不可）", "履歴書不要・普段着のままリラックス面談", "即日お試し勤務・全額現金日払い対応"],
      featuredArticles: [
        { slug: "tobitashinchi-id-requirements", title: "年齢確認に必要な身分証と住民票の準備", tag: "必要書類" },
        { slug: "start-009-age-and-looks", title: "採用基準と未経験でも歓迎されるポイント", tag: "採用基準" }
      ]
    },
    {
      id: "flow",
      path: "/trial-flow",
      number: "06",
      emoji: "🌸",
      title: "面接・体入の流れ",
      tagline: "履歴書不要・見学のみOK・当日の体験入店にも対応",
      badge: "手ぶらOK",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      icon: "Calendar",
      image: "/images/guide_flow_illust_1798289056171.jpg",
      summary: "LINEでの匿名相談から面談・お店見学・体験入店・現金手渡しまでの流れを順を追ってご案内。雰囲気を確認したうえで自由に判断できます。",
      keyPoints: ["公式LINEから24時間いつでも簡単予約", "私服のまま手ぶらで面談・見学が可能", "体験入店も本入店と同条件で全額手渡し"],
      featuredArticles: [
        { slug: "talk-007-meeting-note", title: "応募から面談・体験入店までのステップ", tag: "応募手順" },
        { slug: "talk-008-trial-note", title: "体験入店当日の持ち物と安心して過ごすコツ", tag: "体入ガイド" }
      ]
    },
    {
      id: "workstyle",
      path: "/shift-style",
      number: "07",
      emoji: "⏰",
      title: "働き方",
      tagline: "完全自由シフト・週1日・短時間・Wワーク両立",
      badge: "自由出勤",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      icon: "Clock",
      image: "/images/cast_illust_one_1798274663575.jpg",
      summary: "10:00〜24:00の中で希望の日時を選べる完全自由出勤制。週1回や昼シフト（10:00〜17:00）、お仕事終わりの数時間など生活リズムに合わせて働けます。",
      keyPoints: ["週1日・月数回・3時間からの短時間勤務OK", "昼シフト（10:00〜17:00）も大歓迎", "出勤ノルマ・欠勤ペナルティ一切なし"],
      featuredArticles: [
        { slug: "life-016-double-work-lifestyle", title: "会社員・学生が昼職と両立するスケジュール術", tag: "Wワーク" },
        { slug: "life-040-daytime-shift-advantage", title: "昼シフトが選ばれる理由と収入目安", tag: "昼シフト" }
      ]
    },
    {
      id: "shops",
      path: "/area-guide",
      number: "08",
      emoji: "🏮",
      title: "お店選び",
      tagline: "青春通り・メイン通り・大門通りの特徴と直営店",
      badge: "直営安心",
      badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
      icon: "Store",
      image: "/images/ryotei_lantern_illust_1798274666599.jpg",
      summary: "通りごとに異なる客層や雰囲気、年齢層の特徴を分かりやすく整理。当グループ直営の複数店舗の中から、ご自身に最も合う環境を選べます。",
      keyPoints: ["通り別の年齢層・客層・特徴をわかりやすく比較", "老舗料亭グループの直営採用で雑費・天引きゼロ", "ご希望に合わせたグループ内での店舗調整も柔軟"],
      featuredArticles: [
        { slug: "area-101-street-differences-hiring", title: "青春通り・メイン通りなど各通りの違い", tag: "通り比較" },
        { slug: "area-126-scout-fraud-avoidance-safe-hiring", title: "トラブルを避けて安全な直営店を選ぶ基準", tag: "安全対策" }
      ]
    },
    {
      id: "dorm",
      path: "/living-support",
      number: "09",
      emoji: "🏠",
      title: "寮・出稼ぎ",
      tagline: "家具家電付き個室マンション寮・全国往復交通費支給",
      badge: "個室寮完備",
      badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
      icon: "Home",
      image: "/images/guide_dorm_illust_1798289054657.jpg",
      summary: "天王寺・難波エリア周辺にオートロック付きの完全個室マンション寮をご用意。初期費用ゼロで即日入居でき、全国各地からの往復交通費も全額支給します。",
      keyPoints: ["オートロック完備の完全個室（相部屋なし）", "家電・ベッド・Wi-Fi完備で手ぶら入居OK", "新幹線・飛行機などの往復交通費を全額支給"],
      featuredArticles: [
        { slug: "stay-006-housing-care", title: "個室マンション寮の設備・セキュリティと入居手順", tag: "個室寮" },
        { slug: "stay-068-local-travel-work-hotel-care", title: "地方からの短期出稼ぎ・往復交通費支給ガイド", tag: "出稼ぎ" }
      ]
    },
    {
      id: "safety",
      path: "/privacy-safety",
      number: "10",
      emoji: "🤫",
      title: "身バレ・安全",
      tagline: "Web写真掲載ゼロ・完全源氏名・住民税対策サポート",
      badge: "秘密厳守",
      badgeColor: "bg-cyan-100 text-cyan-800 border-cyan-200",
      icon: "EyeOff",
      image: "/images/guide_safety_illust_1798289055979.jpg",
      summary: "エリア全体で写真・動画の撮影を禁止し、WebやSNSへのキャスト掲載も一切なし。源氏名での勤務や郵便物ゼロ、住民税の普通徴収案内で秘密を守ります。",
      keyPoints: ["Web・SNSへの顔写真掲載は100%ゼロ", "完全源氏名・私服通勤・自宅への郵便物なし", "住民税の普通徴収手続きで会社バレを防止"],
      featuredArticles: [
        { slug: "safe-005-secret-note", title: "周囲に知られず安心して働くための身バレ対策", tag: "身バレ対策" },
        { slug: "safe-010-tax-note", title: "昼職に知られない住民税と確定申告のポイント", tag: "税金対策" }
      ]
    },
    {
      id: "faq",
      path: "/questions",
      number: "11",
      emoji: "💡",
      title: "よくある質問 FAQ",
      tagline: "応募前の疑問119問を8テーマ別に本音で回答",
      badge: "全119問",
      badgeColor: "bg-orange-100 text-orange-800 border-orange-200",
      icon: "HelpCircle",
      image: "/images/cast_illust_three_1798274666438.jpg",
      summary: "お給料の計算、体調管理、年齢、客層、持ち物、プライバシー、退店ルールまで、応募前に気になる119の疑問へ現場スタッフが率直にお答えしています。",
      keyPoints: ["全119問のQ&Aをわかりやすく整理", "8つのテーマ別とキーワード検索ですぐ見つかる", "現場の実情に沿った正直な回答を掲載"],
      featuredArticles: [
        { slug: "qa-121-safe-hiring", title: "安全管理ルールとよくある質問まとめ", tag: "よくある質問" },
        { slug: "qa-128-training-lecture-no-practical-exam", title: "新人講習の内容と実技テストなしの理由", tag: "研修実態" }
      ]
    },
    {
      id: "blog",
      path: "/column",
      number: "12",
      emoji: "📚",
      title: "お仕事コラム",
      tagline: "現場のノウハウ・体験談・待遇解説を170本以上公開",
      badge: "170本超",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      icon: "BookOpen",
      image: "/images/guide_editorial_illust_1798289059036.jpg",
      summary: "飛田新地ワークのスタッフが執筆するリアルな収入シミュレーション、働き方のコツ、身バレ対策、キャスト体験談まで、170本超の専門記事を収録しています。",
      keyPoints: ["170本以上のオリジナル解説記事を掲載", "現場スタッフ・現役キャスト目線の実務情報", "カテゴリとキーワードで手軽に検索可能"],
      featuredArticles: [
        { slug: "work-103-job-note", title: "飛田新地ワーク 総合お仕事ガイド", tag: "人気コラム" },
        { slug: "pay-004-income-rule", title: "報酬の仕組みと安定収入のコツ", tag: "給与解説" }
      ]
    }
  ];

  const handleCardClick = (item: HubClusterItem) => {
    if (item.id === 'faq') {
      if (onNavigateFaq) onNavigateFaq();
      else onScrollToSection('faq');
    } else if (item.id === 'blog') {
      if (onNavigateToBlog) onNavigateToBlog();
      else onScrollToSection('jobs');
    } else {
      if (onNavigateTopic) {
        onNavigateTopic(item.id);
      } else {
        onScrollToSection('jobs');
      }
    }
  };

  const displayedItems = activeCategory === 'all'
    ? clusterItems
    : clusterItems.filter(c => c.id === activeCategory);

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white via-rose-50/20 to-white relative" id="recruit-hub">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hub Header with Topic Cluster Authority Badge */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          <div className="inline-flex items-center gap-1.5 bg-rose-100 text-rose-700 text-xs font-black px-4 py-1.5 rounded-full mb-3.5 shadow-2xs border border-rose-200/80">
            <LucideIcon name="Compass" size={14} className="text-rose-600" />
            <span>公式分野別案内（全12カテゴリー）</span>
          </div>
          
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4 tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700">
              飛田新地求人 総合ガイド
            </span>
          </h2>
          
          <p className="font-sans text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            仕事内容・給料・未経験・経験者・面接の流れ・働き方・お店選び・寮・身バレ防止など、知りたい疑問を12のテーマに体系化。各カードから詳しい解説や詳細情報をご覧いただけます。
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8" id="category-selector">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-bold text-zinc-700 flex items-center gap-1.5">
              <LucideIcon name="Search" size={13} className="text-rose-500" />
              <span>テーマを選択して絞り込み</span>
            </span>
            {activeCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 cursor-pointer flex items-center gap-1"
              >
                <span>全12テーマを表示に戻す</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                activeCategory === 'all'
                  ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/25 ring-2 ring-rose-300'
                  : 'bg-white text-zinc-700 hover:bg-rose-50 hover:text-rose-600 border border-gray-200'
              }`}
            >
              <span>✨ すべて (全12テーマ)</span>
            </button>

            {clusterItems.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                  activeCategory === cat.id
                    ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/25 ring-2 ring-rose-300'
                    : 'bg-white text-zinc-700 hover:bg-rose-50 hover:text-rose-600 border border-gray-200'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 12 Category Hub Bento Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-12">
          {displayedItems.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
              className="bg-white rounded-3xl overflow-hidden border border-rose-100/90 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
              id={`hub-cluster-${cat.id}`}
            >
              <div>
                {/* Image Banner (Clickable) */}
                <div
                  onClick={() => handleCardClick(cat)}
                  className="relative h-40 overflow-hidden bg-rose-50 cursor-pointer select-none group/img"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(cat);
                    }
                  }}
                  title={`「${cat.title}」の詳しい解説ページを見る`}
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      target.onerror = null;
                      target.src = '/images/ryotei_lantern_illust_1798274666599.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity group-hover/img:from-black/85" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3">
                    <span className="font-mono font-black text-[10px] bg-white/95 text-rose-700 px-2 py-0.5 rounded-md shadow-xs border border-rose-200">
                      TOPIC {cat.number}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs border flex items-center gap-1 ${cat.badgeColor} bg-white/95`}>
                      <span>{cat.emoji}</span>
                      <span>{cat.badge}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-2.5 left-3.5 right-3.5">
                    <h3 className="font-display font-black text-lg sm:text-xl text-white tracking-tight drop-shadow-sm flex items-center gap-1.5 flex-wrap">
                      <span>{cat.emoji}</span>
                      <span>{cat.title}</span>
                    </h3>
                    <p className="text-[11px] text-zinc-100 font-medium line-clamp-2 leading-snug drop-shadow-xs mt-0.5">
                      {cat.tagline}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-sans text-xs text-zinc-600 leading-relaxed mb-3.5">
                      {cat.summary}
                    </p>

                    {/* Key points */}
                    <div className="bg-rose-50/40 rounded-xl p-2.5 border border-rose-100/60 mb-3.5 space-y-1">
                      {cat.keyPoints.map((pt, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[11px] text-zinc-700 font-medium">
                          <LucideIcon name="Check" size={12} className="text-rose-500 shrink-0" />
                          <span className="leading-snug">{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Featured articles */}
                  <div className="space-y-1">
                    {cat.featuredArticles.map((art) => (
                      <div
                        key={art.slug}
                        onClick={() => {
                          if (onNavigateToArticle) onNavigateToArticle(art.slug);
                          else onScrollToSection('jobs');
                        }}
                        className="p-1.5 px-2 rounded-lg border border-gray-100 hover:border-rose-200 bg-white hover:bg-rose-50/50 transition-all cursor-pointer flex items-center justify-between group/art text-[11px]"
                      >
                        <div className="flex items-center gap-1.5 truncate mr-1">
                          <span className="text-[9px] font-bold px-1 py-0.2 rounded bg-rose-100/80 text-rose-700 shrink-0">
                            {art.tag}
                          </span>
                          <span className="text-zinc-700 group-hover/art:text-rose-600 truncate font-medium">
                            {art.title}
                          </span>
                        </div>
                        <LucideIcon name="ChevronRight" size={12} className="text-zinc-300 group-hover/art:text-rose-500 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="p-4 pt-0 bg-white border-t border-gray-50 mt-1">
                <button
                  type="button"
                  onClick={() => handleCardClick(cat)}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:shadow-md"
                >
                  <LucideIcon name={cat.icon} size={14} className="shrink-0" />
                  <span className="truncate">「{cat.title}」の詳しい解説を見る</span>
                  <LucideIcon name="ArrowRight" size={13} className="shrink-0" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Link Banner: 8-Category Comparison Feature */}
        <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <button
                type="button"
                onClick={() => onNavigateCompare ? onNavigateCompare() : onScrollToSection('compare')}
                className="inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white text-[11px] font-black px-3 py-1 rounded-full mb-3 shadow-2xs cursor-pointer transition-colors"
              >
                <LucideIcon name="Target" size={13} />
                <span>求人サイト比較＆目的・属性別求人ガイド</span>
                <LucideIcon name="ChevronRight" size={12} />
              </button>
              <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight mb-2">
                「未経験」「高収入」「週1日」「短期」「寮付き」「Wワーク」「20代」「30代」から選ぶ
              </h3>
              <p className="text-xs sm:text-sm text-rose-100 leading-relaxed mb-4">
                飛田新地の求人サイトや他業種との待遇差、あなたの希望条件にぴったりの働き方を徹底比較しています。
              </p>
              
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: '未経験向け', slug: 'inexperienced' },
                  { label: '高収入', slug: 'high-income' },
                  { label: '週1日〜', slug: 'weekly-1' },
                  { label: '短期集中', slug: 'short-term' },
                  { label: '個室寮付き', slug: 'dormitory' },
                  { label: 'Wワーク', slug: 'double-work' },
                  { label: '20代向け', slug: 'age-20s' },
                  { label: '30代向け', slug: 'age-30s' },
                ].map((tag) => (
                  <button
                    key={tag.slug}
                    type="button"
                    onClick={() => onNavigateCompare ? onNavigateCompare(tag.slug) : onScrollToSection('compare')}
                    className="text-xs bg-white/20 hover:bg-white text-white hover:text-rose-700 px-3 py-1 rounded-full font-bold transition-all cursor-pointer shadow-2xs"
                  >
                    #{tag.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => onNavigateCompare ? onNavigateCompare() : onScrollToSection('compare')}
                className="w-full lg:w-auto bg-white hover:bg-rose-50 text-rose-700 font-black text-sm px-6 py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-105"
                id="recruit-hub-compare-btn"
              >
                <LucideIcon name="Scale" size={16} />
                <span>求人比較特集を見る</span>
                <LucideIcon name="ChevronRight" size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* View All Blog Link */}
        {onNavigateToBlog && (
          <div className="text-center">
            <button
              onClick={() => onNavigateToBlog()}
              className="inline-flex items-center gap-2 text-xs md:text-sm font-extrabold text-rose-700 hover:text-rose-800 bg-white border border-rose-200 px-7 py-3 rounded-full shadow-xs hover:shadow-md transition-all cursor-pointer"
              id="recruit-hub-all-blog-btn"
            >
              <LucideIcon name="BookOpen" size={15} className="text-rose-600" />
              <span>お仕事コラム・解説記事一覧（全100本以上）を見る</span>
              <LucideIcon name="ChevronRight" size={15} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

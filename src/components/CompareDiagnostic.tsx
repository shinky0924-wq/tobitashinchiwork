/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import LucideIcon from './LucideIcon';

export interface DiagnosticRowItem {
  id: string;
  emoji: string;
  wish: string;             // "初めてで何もわからない"
  recommended: string;      // "未経験向け求人"
  subText: string;          // 補足説明
  categorySlug?: string;    // 'inexperienced' | 'high-income' | 'dormitory' | 'double-work' | 'short-term' etc.
  actionType: 'category' | 'safety' | 'line';
  buttonLabel: string;
  lineMessage: string;
  badge: string;
  expectedIncome: string;
  keyPoints: string[];
  theme: {
    badgeBg: string;
    border: string;
    highlightBg: string;
  };
}

export const DIAGNOSTIC_ROWS: DiagnosticRowItem[] = [
  {
    id: 'inexperienced',
    emoji: '🩷',
    wish: '夜のお仕事がまったく初めて',
    recommended: '未経験スタート向け',
    subText: '働く女性の約9割が未経験からスタート。お酒ゼロ・営業連絡ゼロで、初日の流れも丁寧にレクチャーします',
    categorySlug: 'inexperienced',
    actionType: 'category',
    buttonLabel: '未経験向け条件を見る',
    lineMessage: '【飛田新地ワーク・未経験のお問い合わせ】\n夜のお仕事が初めてで流れが分からないのですが、基本の接客や初日の講習、お給料の仕組みについて教えていただけますか？まずは話だけ聞いてみたいです。',
    badge: '未経験スタート約9割',
    expectedIncome: '日給目安 3万〜6.5万円前後',
    keyPoints: [
      'アルコールの提供はなく、お茶やソフトドリンクで落ち着いて接客',
      '専任スタッフが初日に約30分でマナーや動き方をマンツーマン説明',
      '通りへのお声がけはすべて仲居さんが進めるため気負わず座るだけ'
    ],
    theme: {
      badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
      border: 'border-rose-200',
      highlightBg: 'bg-rose-50/60'
    }
  },
  {
    id: 'high-income',
    emoji: '💰',
    wish: '効率よく高収入を目指したい',
    recommended: '高収入・しっかり稼ぐ派',
    subText: '売上の半分を退勤時に現金手渡しで即日精算。雑費引きなしで日給10万円台を狙える環境です',
    categorySlug: 'high-income',
    actionType: 'category',
    buttonLabel: '高収入プランを見る',
    lineMessage: '【飛田新地ワーク・収入重視のお問い合わせ】\n効率よく目標額を貯めたいと考えています。来客が多い直営店舗やおすすめのシフト時間帯について教えていただけますか？',
    badge: '日給10万超の実績豊富',
    expectedIncome: '日給目安 6万〜15万円前後',
    keyPoints: [
      '人通りの多い通り×1組15〜20分の短時間回転で高収入を狙いやすい',
      'その日の売上50%を帰り際に全額現金でお渡しする明朗会計',
      '待機カット・ロッカー代・衣装費などの引かれ物は一切ゼロ'
    ],
    theme: {
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-200',
      border: 'border-amber-200',
      highlightBg: 'bg-amber-50/60'
    }
  },
  {
    id: 'dormitory',
    emoji: '🏠',
    wish: '通いやすい住まいも探している',
    recommended: '個室マンション寮プラン',
    subText: '天王寺・難波エリアに家電・Wi-Fi完備のオートロック1人部屋を用意。敷金礼金ゼロですぐ住めます',
    categorySlug: 'dormitory',
    actionType: 'category',
    buttonLabel: '個室寮の詳細を見る',
    lineMessage: '【飛田新地ワーク・個室寮のお問い合わせ】\n住まいとあわせてお仕事を考えています。個室寮の設備や空き状況、入居までの段取りを教えていただけますか？',
    badge: '手ぶら即日入居OK',
    expectedIncome: '日給目安 4万〜10万円前後',
    keyPoints: [
      '初期費用0円・冷蔵庫や洗濯機・高速Wi-Fiが整った完全1人用マンション',
      'お店から少し離れた静かなエリアでオフの時間もゆったり過ごせる',
      '遠方からの新幹線・飛行機・高速バスの往復移動費を全額サポート'
    ],
    theme: {
      badgeBg: 'bg-teal-100 text-teal-900 border-teal-200',
      border: 'border-teal-200',
      highlightBg: 'bg-teal-50/60'
    }
  },
  {
    id: 'double-work',
    emoji: '💼',
    wish: '本業や学業とムリなく両立したい',
    recommended: 'Wワーク・副業スタイル',
    subText: '週1回・月数回から組める完全自由シフト。出勤強制なしで、会社に知られない住民税対策もご案内します',
    categorySlug: 'double-work',
    actionType: 'category',
    buttonLabel: 'Wワーク向け条件を見る',
    lineMessage: '【飛田新地ワーク・Wワークのお問い合わせ】\n昼職や学校と両立して週末やスキマ時間だけで働きたいです。シフトの組み方や住民税の手続きについて教えていただけますか？',
    badge: '週1回・スキマ時間OK',
    expectedIncome: '日給目安 3.5万〜7万円前後',
    keyPoints: [
      '平日の仕事やテスト期間を最優先にできる完全自由出勤スタイル',
      '衣装や靴は店内で無料レンタルできるため普段着のまま手ぶら通勤',
      '確定申告で住民税を「普通徴収」にする手順をわかりやすくサポート'
    ],
    theme: {
      badgeBg: 'bg-blue-100 text-blue-900 border-blue-200',
      border: 'border-blue-200',
      highlightBg: 'bg-blue-50/60'
    }
  },
  {
    id: 'short-term',
    emoji: '✈️',
    wish: '決めた期間だけ集中して貯めたい',
    recommended: '短期・地方出稼ぎプラン',
    subText: '全国どこからでも往復交通費を全額支給。1週間〜1ヶ月の集中稼働で目標資金をスピーディに確保できます',
    categorySlug: 'short-term',
    actionType: 'category',
    buttonLabel: '短期・出稼ぎ条件を見る',
    lineMessage: '【飛田新地ワーク・短期出稼ぎのお問い合わせ】\n1週間〜1ヶ月ほどの期間限定で出稼ぎを検討しています。交通費の支給方法や個室寮の条件について教えていただけますか？',
    badge: '往復交通費を全額負担',
    expectedIncome: '日給目安 5万〜12万円前後',
    keyPoints: [
      '新幹線・国内線・夜行バスなどの往復チケット代を領収書ベースで支給',
      '到着当日から使える家具家電付き個室寮で荷物を最小限に抑えられる',
      '予定の期間が終わればそのまま気持ちよく終了・延長強要は一切なし'
    ],
    theme: {
      badgeBg: 'bg-sky-100 text-sky-900 border-sky-200',
      border: 'border-sky-200',
      highlightBg: 'bg-sky-50/60'
    }
  },
  {
    id: 'privacy',
    emoji: '🙈',
    wish: '家族や職場への身バレを防ぎたい',
    recommended: 'プライバシー最優先プラン',
    subText: 'エリア全体の撮影禁止・ネット写真掲載ゼロ・完全源氏名・現金手渡しで普段の生活としっかり切り分けます',
    categorySlug: 'double-work',
    actionType: 'safety',
    buttonLabel: '身バレ防止ルールを見る',
    lineMessage: '【飛田新地ワーク・身バレ防止のお問い合わせ】\n家族や本業の職場に絶対に知られたくないのですが、写真非公開や郵便物なしなどの具体的な対策について教えていただけますか？',
    badge: 'ネット顔出し完全ゼロ',
    expectedIncome: '日給目安 3.5万〜8万円前後',
    keyPoints: [
      '通りの撮影禁止ルールに加え、Web・SNSへの写真掲載は100%ゼロ',
      '現場はすべて源氏名で管理し、自宅への郵便物も一切送りません',
      'お給料はその場で現金手渡しのため、銀行口座に履歴が残りません'
    ],
    theme: {
      badgeBg: 'bg-purple-100 text-purple-900 border-purple-200',
      border: 'border-purple-200',
      highlightBg: 'bg-purple-50/60'
    }
  },
  {
    id: 'consult',
    emoji: '💬',
    wish: 'まずは話だけ聞いて判断したい',
    recommended: 'LINEで無料事前相談',
    subText: '専任スタッフが24時間いつでもお返事。条件確認や疑問解消だけでも歓迎で、強引な勧誘はありません',
    actionType: 'line',
    buttonLabel: 'LINEで無料相談する',
    lineMessage: '【飛田新地ワーク・事前相談】\nまだ応募を決めているわけではないのですが、お店の雰囲気や条件面について少し話を聞いてみたいです。',
    badge: '匿名OK・勧誘一切なし',
    expectedIncome: '相談無料（24時間受付）',
    keyPoints: [
      '「まずは仕組みを知りたい」「条件だけ確かめたい」段階でも大歓迎',
      '現場に詳しい専任スタッフがメリットも注意点も正直にお伝えします',
      'お話を聞いたあとに見送っても、引き止めやしつこい連絡は一切ゼロ'
    ],
    theme: {
      badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      border: 'border-emerald-200',
      highlightBg: 'bg-emerald-50/60'
    }
  }
];

interface CompareDiagnosticProps {
  onSelectCategory: (slug: string) => void;
  onConsultLine: (situationTitle: string, customMessage?: string) => void;
  onScrollToSafety?: () => void;
}

export default function CompareDiagnostic({
  onSelectCategory,
  onConsultLine,
  onScrollToSafety
}: CompareDiagnosticProps) {
  const [selectedRowId, setSelectedRowId] = useState<string>('inexperienced');
  const [showSafetyModal, setShowSafetyModal] = useState<boolean>(false);

  const activeRow = DIAGNOSTIC_ROWS.find(r => r.id === selectedRowId) || DIAGNOSTIC_ROWS[0];

  const handleRowClick = (item: DiagnosticRowItem) => {
    setSelectedRowId(item.id);
  };

  const handleRowAction = (item: DiagnosticRowItem) => {
    if (item.actionType === 'safety') {
      setShowSafetyModal(true);
      if (onScrollToSafety) {
        onScrollToSafety();
      }
    } else if (item.actionType === 'line') {
      onConsultLine(item.recommended, item.lineMessage);
    } else if (item.categorySlug) {
      onSelectCategory(item.categorySlug);
    }
  };

  return (
    <section 
      id="workstyle-diagnostic" 
      className="mb-16 md:mb-24 scroll-mt-24"
      aria-labelledby="diagnostic-heading"
    >
      <div className="bg-gradient-to-b from-rose-50/80 via-white to-pink-50/40 rounded-3xl border-2 border-rose-200 shadow-lg p-5 sm:p-8 md:p-10 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-rose-500 text-white text-[11px] sm:text-xs font-black px-4 py-1.5 rounded-full mb-3 shadow-xs">
            <LucideIcon name="Sparkles" size={14} className="text-yellow-300" />
            <span>タイプ別の働き方ナビ</span>
          </div>

          <h2 
            id="diagnostic-heading"
            className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-on-surface leading-tight mb-3"
          >
            自分のペースに合う働き方を探そう
          </h2>

          <p className="font-sans text-xs sm:text-sm text-zinc-600 leading-relaxed">
            情報が多すぎて迷ってしまう方へ。<br className="hidden sm:inline" />
            いま一番大切にしたい<strong>目的やライフスタイル</strong>を選ぶだけで、ぴったりの条件ページへすぐ移動できます。
          </p>
        </div>

        {/* ========================================================
            1. 目的別 働き方マッチング表
           ======================================================== */}
        <div className="mb-8 relative z-10">
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-rose-200/90 shadow-sm overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 items-center bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black text-xs sm:text-sm py-3 px-3.5 sm:px-6">
              <div className="col-span-5 sm:col-span-4 flex items-center gap-1.5">
                <LucideIcon name="Heart" size={15} className="text-yellow-300 hidden sm:inline" />
                <span>今の状況・ご希望</span>
              </div>
              <div className="col-span-4 sm:col-span-5 flex items-center gap-1.5">
                <LucideIcon name="Sparkles" size={15} className="text-yellow-300 hidden sm:inline" />
                <span>おすすめのスタイル</span>
              </div>
              <div className="col-span-3 sm:col-span-3 text-right">
                <span className="text-[11px] sm:text-xs text-rose-100 font-bold">詳細を見る</span>
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-rose-100/80">
              {DIAGNOSTIC_ROWS.map((row) => {
                const isSelected = selectedRowId === row.id;
                return (
                  <div
                    key={row.id}
                    onClick={() => handleRowClick(row)}
                    className={`grid grid-cols-12 items-center p-3.5 sm:p-4 sm:px-6 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-rose-50/90 ring-2 ring-inset ring-rose-400 font-bold'
                        : 'hover:bg-rose-50/40 bg-white'
                    }`}
                  >
                    {/* Column 1: 今の状況・ご希望 */}
                    <div className="col-span-5 sm:col-span-4 flex items-center gap-2 pr-1 sm:pr-2">
                      <span className="text-base sm:text-xl flex-shrink-0">{row.emoji}</span>
                      <span className="text-xs sm:text-sm font-black text-zinc-900 leading-snug">
                        {row.wish}
                      </span>
                    </div>

                    {/* Column 2: おすすめのスタイル */}
                    <div className="col-span-4 sm:col-span-5 pr-1 sm:pr-2">
                      <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-black text-secondary">
                        {row.recommended}
                      </span>
                      <div className="hidden md:block text-[11px] text-zinc-500 truncate font-normal mt-0.5">
                        {row.badge}
                      </div>
                    </div>

                    {/* Column 3: アクションボタン */}
                    <div className="col-span-3 sm:col-span-3 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRowAction(row);
                        }}
                        className={`text-[11px] sm:text-xs font-black px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer shadow-2xs ${
                          row.actionType === 'line'
                            ? 'bg-[#06c755] hover:bg-[#05b34c] text-white'
                            : 'bg-secondary hover:bg-rose-700 text-white'
                        }`}
                      >
                        <span className="hidden sm:inline">
                          {row.actionType === 'line' ? '相談へ' : '詳細へ'}
                        </span>
                        <LucideIcon 
                          name={row.actionType === 'line' ? 'MessageCircle' : 'ArrowRight'} 
                          size={13} 
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================
            2. 選択中のプラン詳細プレビューカード
           ======================================================== */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-rose-200/80 shadow-md p-5 sm:p-7 mb-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pb-4 border-b border-rose-100">
            <div className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl p-2.5 rounded-2xl bg-rose-50 border border-rose-100 flex-shrink-0">
                {activeRow.emoji}
              </span>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-bold text-zinc-500">選んだご希望：</span>
                  <span className="bg-zinc-800 text-white text-xs font-black px-2 py-0.5 rounded-md">
                    {activeRow.wish}
                  </span>
                  <span className="text-xs text-zinc-400">→</span>
                  <span className={`text-xs font-black px-2 py-0.5 rounded-md border ${activeRow.theme.badgeBg}`}>
                    {activeRow.badge}
                  </span>
                </div>
                <h3 className="font-display font-black text-lg sm:text-xl text-on-surface">
                  相性のよい働き方：<span className="text-secondary">{activeRow.recommended}</span>
                </h3>
              </div>
            </div>

            <div className="bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-1.5 text-left md:text-right w-full md:w-auto">
              <div className="text-[10px] font-bold text-zinc-500">1日あたりの収入目安</div>
              <div className="text-xs sm:text-sm font-black text-secondary">
                {activeRow.expectedIncome}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <p className="text-xs sm:text-sm font-bold text-zinc-800 leading-relaxed mb-3">
              {activeRow.subText}
            </p>

            <div className="space-y-1.5 mb-5">
              {activeRow.keyPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 text-[10px] font-black mt-0.5">
                    ✔
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleRowAction(activeRow)}
                className="bg-secondary hover:bg-rose-700 text-white text-xs sm:text-sm font-black px-5 py-3 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <LucideIcon name="ArrowRight" size={15} />
                <span>{activeRow.buttonLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => onConsultLine(activeRow.recommended, activeRow.lineMessage)}
                className="bg-[#06c755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-black px-4 py-3 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <LucideIcon name="MessageCircle" size={15} />
                <span>LINEで「{activeRow.recommended}」を質問する</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. 表の下の相談案内ボックス
           ======================================================== */}
        <div className="bg-gradient-to-r from-rose-50 via-pink-50 to-rose-100/60 rounded-2xl sm:rounded-3xl border-2 border-rose-300/80 p-6 sm:p-8 text-center relative z-10 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-rose-200 text-secondary mx-auto flex items-center justify-center mb-3 shadow-xs">
            <LucideIcon name="Headphones" size={24} />
          </div>

          <p className="font-sans font-bold text-sm sm:text-base text-zinc-800 leading-relaxed mb-2">
            自分に合うスタイルがまだ決まっていなくても心配いりません。<br />
            ご都合や目標を伺いながら、無理のないシフトや店舗を一緒に整理します。
          </p>

          <p className="font-sans text-xs sm:text-sm font-extrabold text-secondary mb-6">
            匿名での情報収集・質問だけでも大歓迎です
          </p>

          <button
            type="button"
            onClick={() => {
              onConsultLine(
                '専任スタッフ事前相談',
                'まだどの働き方が合うか迷っています。こちらの希望や気になる点を伝えたうえで、無理のない進め方を一緒に相談できますでしょうか？まずは質問だけでも大丈夫ですか？'
              );
            }}
            className="inline-flex items-center justify-center gap-3 bg-[#06c755] hover:bg-[#05b34c] active:scale-98 text-white font-black text-sm sm:text-base px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl shadow-md transition-all cursor-pointer group"
          >
            <LucideIcon name="MessageCircle" size={20} className="text-white group-hover:scale-110 transition-transform" />
            <span className="tracking-wide">公式LINEで専任スタッフに相談する</span>
          </button>

          <p className="text-[11px] text-zinc-500 mt-3 font-medium">
            ※年中無休24時間対応・ご相談無料・プライバシー厳守・しつこい勧誘ゼロ
          </p>
        </div>

        {/* ========================================================
            4. 身バレ防止ルール モーダル
           ======================================================== */}
        {showSafetyModal && (
          <div 
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="safety-modal-title"
          >
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-rose-100 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-rose-100 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                    <LucideIcon name="ShieldCheck" size={22} />
                  </div>
                  <div>
                    <h3 id="safety-modal-title" className="font-display font-black text-lg sm:text-xl text-on-surface">
                      普段の生活を守る5つの秘密保護ルール
                    </h3>
                    <p className="text-xs text-zinc-500">周囲に気づかれずに続けられる仕組み</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSafetyModal(false)}
                  className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center cursor-pointer"
                  aria-label="閉じる"
                >
                  <LucideIcon name="X" size={16} />
                </button>
              </div>

              <div className="space-y-3.5 mb-6 text-xs sm:text-sm text-zinc-700">
                <div className="bg-purple-50/60 rounded-2xl p-4 border border-purple-100">
                  <div className="font-extrabold text-purple-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-purple-200 text-purple-800 text-xs flex items-center justify-center">1</span>
                    <span>エリア全域の撮影禁止＆Web掲載ゼロ</span>
                  </div>
                  <p className="text-xs text-zinc-600 pl-6 leading-relaxed">
                    組合の取り決めにより、通りでのスマホ・カメラ撮影は厳格に禁止されています。公式サイトやSNSへキャストの写真を出すことも一切ありません。
                  </p>
                </div>

                <div className="bg-purple-50/60 rounded-2xl p-4 border border-purple-100">
                  <div className="font-extrabold text-purple-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-purple-200 text-purple-800 text-xs flex items-center justify-center">2</span>
                    <span>完全源氏名管理＆普段着のまま通勤</span>
                  </div>
                  <p className="text-xs text-zinc-600 pl-6 leading-relaxed">
                    シフト表や店内での呼び名はすべて源氏名のみ。衣装や和装は店内に無料で保管・洗濯するため、自宅に持ち帰らず普段着で通えます。
                  </p>
                </div>

                <div className="bg-purple-50/60 rounded-2xl p-4 border border-purple-100">
                  <div className="font-extrabold text-purple-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-purple-200 text-purple-800 text-xs flex items-center justify-center">3</span>
                    <span>退勤時の全額現金手渡しで口座履歴ゼロ</span>
                  </div>
                  <p className="text-xs text-zinc-600 pl-6 leading-relaxed">
                    その日の売上50%を帰り際に現金でお渡しするため、銀行通帳や振込明細からご家族・周囲へ知られる心配がありません。
                  </p>
                </div>

                <div className="bg-purple-50/60 rounded-2xl p-4 border border-purple-100">
                  <div className="font-extrabold text-purple-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-purple-200 text-purple-800 text-xs flex items-center justify-center">4</span>
                    <span>昼職と両立するための住民税「普通徴収」案内</span>
                  </div>
                  <p className="text-xs text-zinc-600 pl-6 leading-relaxed">
                    確定申告の際に住民税を「自分で納付（普通徴収）」へチェックする手順を丁寧にご案内。本業の勤務先へ通知が行かないよう対策できます。
                  </p>
                </div>

                <div className="bg-purple-50/60 rounded-2xl p-4 border border-purple-100">
                  <div className="font-extrabold text-purple-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-purple-200 text-purple-800 text-xs flex items-center justify-center">5</span>
                    <span>私的連絡先の交換禁止でオフも安心</span>
                  </div>
                  <p className="text-xs text-zinc-600 pl-6 leading-relaxed">
                    お客さまとのLINE交換や店外での待ち合わせはルールで禁じています。営業連絡や休日の干渉がなく、プライベートをしっかり守れます。
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowSafetyModal(false);
                    onConsultLine('プライバシー対策相談', '【プライバシー対策についてのご相談】\n家族や本業の職場に知られずに働けるか気になっています。具体的な秘密保護のルールについて教えていただけますか？');
                  }}
                  className="w-full bg-[#06c755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-black py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LucideIcon name="MessageCircle" size={16} />
                  <span>プライバシー対策をLINEで相談する</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSafetyModal(false)}
                  className="w-full sm:w-auto bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl cursor-pointer"
                >
                  閉じる
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

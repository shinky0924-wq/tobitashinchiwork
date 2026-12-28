/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import faq100Json from '../data/faq100.json';

export type FAQ8Category = 
  | 'recruit'   // 応募・面接
  | 'salary'    // 給料
  | 'beginner'  // 未経験
  | 'hours'     // 勤務時間
  | 'privacy'   // 身バレ
  | 'dorm'      // 寮
  | 'wwork'     // Wワーク
  | 'leaving';  // 退店

export interface FAQCategoryDef {
  id: FAQ8Category | 'all' | 'popular';
  slug: string;
  label: string;
  shortLabel: string;
  icon: string;
  description: string;
}

export interface FAQ100Item {
  id: string;
  category: string;
  categoryLabel: string;
  question: string;
  answer: string;
  isPopular?: boolean;
  keywords: string[];
  eightCategory: FAQ8Category;
  eightCategoryLabel: string;
}

/**
 * 8 Major Categories for Tobita Shinchi FAQ
 * Requested structure:
 * 飛田新地求人 FAQ
 * │
 * ├─ 応募・面接
 * ├─ 給料
 * ├─ 未経験
 * ├─ 勤務時間
 * ├─ 身バレ
 * ├─ 寮
 * ├─ Wワーク
 * └─ 退店
 */
export const FAQ_8_CATEGORIES: FAQCategoryDef[] = [
  {
    id: 'all',
    slug: 'all',
    label: 'すべての質問',
    shortLabel: 'すべて',
    icon: 'Layers',
    description: 'よくある質問119件をまとめてチェックできます'
  },
  {
    id: 'recruit',
    slug: 'recruit',
    label: '応募・面接',
    shortLabel: '応募・面接',
    icon: 'UserCheck',
    description: 'LINE応募の流れ・私服OKの面談・必要書類・お友達同士・年齢基準まとめ'
  },
  {
    id: 'salary',
    slug: 'salary',
    label: '給料',
    shortLabel: '給料',
    icon: 'Coins',
    description: '退勤時の現金手渡し・売上50%計算式・引かれ物ゼロ・移動費補助まとめ'
  },
  {
    id: 'beginner',
    slug: 'beginner',
    label: '未経験',
    shortLabel: '未経験',
    icon: 'Sparkles',
    description: '初めての方への講習・飲酒不要・和室接客の流れ・無料衣装とヘアメイクまとめ'
  },
  {
    id: 'hours',
    slug: 'hours',
    label: '勤務時間',
    shortLabel: '勤務時間',
    icon: 'Clock',
    description: '昼シフトや短時間稼働・週1回〜の自由出勤・終電退勤と送り体制まとめ'
  },
  {
    id: 'privacy',
    slug: 'privacy',
    label: '身バレ',
    shortLabel: '身バレ',
    icon: 'EyeOff',
    description: 'Web写真非公開・実家暮らしや昼職バレ回避・源氏名運用・書類管理まとめ'
  },
  {
    id: 'dorm',
    slug: 'dorm',
    label: '寮',
    shortLabel: '寮',
    icon: 'Home',
    description: '家電付きオートロック1人部屋・初期費用ゼロ入居・地方出稼ぎの交通費まとめ'
  },
  {
    id: 'wwork',
    slug: 'wwork',
    label: 'Wワーク',
    shortLabel: 'Wワーク',
    icon: 'Briefcase',
    description: '会社員・学生・主婦の掛け持ちスケジュール・住民税普通徴収の手順まとめ'
  },
  {
    id: 'leaving',
    slug: 'leaving',
    label: '退店',
    shortLabel: '退店',
    icon: 'DoorOpen',
    description: '1日お試し後の辞退・違約金ゼロの退店手続き・お休み相談やLINE窓口まとめ'
  }
];

export const FAQ_CATEGORIES = FAQ_8_CATEGORIES;

/**
 * Categorize each FAQ item into one of the 8 canonical themes
 */
export function categorizeFAQItem(item: { id: string; category: string; question: string; answer: string }): {
  eightCategory: FAQ8Category;
  eightCategoryLabel: string;
} {
  const q = item.question;

  // 1. Wワーク (Side jobs, dual careers, students, mothers)
  if (
    q.includes('Wワーク') || 
    q.includes('掛け持ち') || 
    q.includes('昼の仕事') || 
    q.includes('女子大生') || 
    q.includes('主婦や子育て') || 
    q.includes('確定申告') ||
    q.includes('マイナンバー')
  ) {
    return { eightCategory: 'wwork', eightCategoryLabel: 'Wワーク' };
  }

  // 2. 退店 (Quitting, resignation, trouble, consultation)
  if (
    q.includes('辞め') || 
    q.includes('退店') || 
    q.includes('退寮') || 
    q.includes('違約金') || 
    q.includes('合わないと感じたら') || 
    q.includes('ブランク') || 
    q.includes('移籍') || 
    q.includes('怒られたり') || 
    q.includes('イジメ') || 
    q.includes('トラブル') || 
    q.includes('妊娠') ||
    q.includes('相談だけでもLINE')
  ) {
    return { eightCategory: 'leaving', eightCategoryLabel: '退店' };
  }

  // 3. 寮 (Housing, dorms, moving)
  if (
    q.includes('寮') || 
    q.includes('住まい') || 
    q.includes('出稼ぎ') || 
    q.includes('ペット') || 
    q.includes('家族寮') || 
    q.includes('託児所') || 
    q.includes('引っ越し') || 
    q.includes('ホテル')
  ) {
    return { eightCategory: 'dorm', eightCategoryLabel: '寮' };
  }

  // 4. 身バレ (Privacy, anonymity, secret)
  if (
    q.includes('身バレ') || 
    q.includes('バレ') || 
    q.includes('顔写真') || 
    q.includes('SNS') || 
    q.includes('本名') || 
    q.includes('DM') || 
    q.includes('住民票') || 
    q.includes('個人情報') || 
    q.includes('知人') || 
    q.includes('知り合い') || 
    q.includes('アリバイ') || 
    q.includes('スマートフォン')
  ) {
    return { eightCategory: 'privacy', eightCategoryLabel: '身バレ' };
  }

  // 5. 勤務時間 (Hours, shifts, attendance, late night transport)
  if (
    q.includes('勤務時間') || 
    q.includes('出勤') || 
    q.includes('短期勤務') || 
    q.includes('土日祝') || 
    q.includes('平日') || 
    q.includes('シフト') || 
    q.includes('終電') || 
    q.includes('送迎') || 
    q.includes('お休み') ||
    q.includes('週1日') ||
    q.includes('月1日')
  ) {
    return { eightCategory: 'hours', eightCategoryLabel: '勤務時間' };
  }

  // 6. 給料 (Salary, payout, earnings, deduction)
  if (
    item.category === 'salary' || 
    q.includes('給') || 
    q.includes('日払い') || 
    q.includes('バック') || 
    q.includes('稼') || 
    q.includes('罰金') || 
    q.includes('天引き') || 
    q.includes('雑費') || 
    q.includes('交通費') || 
    q.includes('祝い金') || 
    q.includes('明細') || 
    q.includes('手渡し') || 
    q.includes('借金')
  ) {
    return { eightCategory: 'salary', eightCategoryLabel: '給料' };
  }

  // 7. 未経験 (Beginner, customer handling, costumes, alcohol, appearance)
  if (
    item.category === 'job' ||
    item.category === 'beauty' ||
    q.includes('未経験') || 
    q.includes('夜職の経験') || 
    q.includes('お酒') || 
    q.includes('接客の流れ') || 
    q.includes('会話が苦手') || 
    q.includes('客層') || 
    q.includes('呼び込み') || 
    q.includes('客引き') || 
    q.includes('仲居') || 
    q.includes('危険な行為') || 
    q.includes('衛生面') || 
    q.includes('衣装') || 
    q.includes('ヘアメイク') || 
    q.includes('ぽっちゃり') || 
    q.includes('身長') || 
    q.includes('タトゥー') || 
    q.includes('髪色') || 
    q.includes('メガネ') || 
    q.includes('肌荒れ') || 
    q.includes('持ち物') || 
    q.includes('美容サロン') || 
    q.includes('靴') ||
    q.includes('指名制度') ||
    q.includes('同伴') ||
    q.includes('連絡先の交換') ||
    q.includes('生理中') ||
    q.includes('1組あたり') ||
    q.includes('タバコ') ||
    q.includes('お風呂')
  ) {
    return { eightCategory: 'beginner', eightCategoryLabel: '未経験' };
  }

  // 8. 応募・面接 (Application, interview, ID, age)
  return { eightCategory: 'recruit', eightCategoryLabel: '応募・面接' };
}

/**
 * Complete List of 119 Questions enriched with the 8 categories
 */
export const FAQ_100_LIST: FAQ100Item[] = (faq100Json as any[]).map(item => {
  const { eightCategory, eightCategoryLabel } = categorizeFAQItem(item);
  return {
    ...item,
    eightCategory,
    eightCategoryLabel
  };
});

/**
 * Representative TOP 10 Questions for the Top Page
 */
export const TOP_10_FAQ_IDS = [
  'faq-rec-1',    // 未経験でも応募できますか？
  'faq-sal-3',    // 「全額日払い（手渡し）」は本当にもらえますか？
  'faq-shift-1',  // 週1日だけの出勤でもOKですか？
  'faq-priv-1',   // 身バレしませんか？知り合いや家族に知られるのが一番怖いです。
  'faq-job-1',    // お酒は飲まないといけませんか？
  'faq-rec-3',    // 30代でも応募できますか？採用されますか？
  'faq-shift-4',  // Wワーク（副業）として働けますか？
  'faq-dorm-1',   // 寮（マンション寮）には応募後すぐに入居できますか？
  'faq-trouble-1',// 辞めたくなったときは、すぐに辞められますか？
  'faq-trouble-14'// まだ働くか決めておらず、質問や相談だけでもLINEしていいですか？
];

export const TOP_10_FAQ_LIST: FAQ100Item[] = TOP_10_FAQ_IDS
  .map(id => FAQ_100_LIST.find(item => item.id === id))
  .filter((item): item is FAQ100Item => item !== undefined);

/**
 * High-Intent Search FAQ Item Structure
 * Designed specifically for users searching natural questions:
 * 【初心者】【給料】【働き方】【不安】
 */
export type SearchIntentCategoryKey = 'beginner' | 'salary' | 'workstyle' | 'privacy';

export interface HighIntentFAQItem {
  id: string;
  searchIntentCategory: SearchIntentCategoryKey;
  searchIntentCategoryLabel: string;
  searchQuery: string;        // ユーザーが実際に検索する自然言語クエリ（例：「未経験でも大丈夫？」「初日は何をする？」）
  question: string;           // 網羅的な見出し
  answer: string;             // 具体的な事実に基づく信頼性の高い回答
  keyTakeaways: string[];     // ひと目でわかる要点
  highlightLabel?: string;    // ピルバッジ（例：「検索No.1」「即日手渡し」）
  relatedFaq100Id?: string;   // 119問FAQとの関連付け
}

export interface SearchIntentCategoryMeta {
  key: SearchIntentCategoryKey;
  label: string;
  subLabel: string;
  icon: string;
  colorClass: string;
  description: string;
  searchQueriesSample: string[];
}

export const SEARCH_INTENT_CATEGORIES: SearchIntentCategoryMeta[] = [
  {
    key: 'beginner',
    label: '初心者',
    subLabel: '初日ガイド・面談・お試し体入',
    icon: 'Sparkles',
    colorClass: 'text-amber-600 bg-amber-50 border-amber-200',
    description: '初めての方が最初に気になる基本事項をわかりやすく整理',
    searchQueriesSample: ['未経験から始められる？', '接客が初めてでもOK？', '初日のスケジュールは？', '面談で何を話すの？', '1日お試しだけでもOK？']
  },
  {
    key: 'salary',
    label: '給料',
    subLabel: '現金手渡し・50%還元・引かれ物ゼロ',
    icon: 'Coins',
    colorClass: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    description: '退勤時の即日精算・コース別手取り額・明朗会計のルール',
    searchQueriesSample: ['お給料はいつ受け取れる？', '全額日払い？', '雑費は引かれる？', '1日の収入目安は？', '手取りの計算式は？']
  },
  {
    key: 'workstyle',
    label: '働き方',
    subLabel: '自由シフト・副業両立・短期出稼ぎ・個室寮',
    icon: 'Clock',
    colorClass: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    description: '週1回〜の調整方法・昼職との掛け持ち・寮の入居条件',
    searchQueriesSample: ['週1回から入れる？', '3〜4時間だけでもOK？', '昼職と両立できる？', '地方から出稼ぎできる？', '個室寮はすぐ入れる？']
  },
  {
    key: 'privacy',
    label: '不安・身バレ',
    subLabel: '写真非公開・実家同居・住民税対策',
    icon: 'ShieldCheck',
    colorClass: 'text-rose-600 bg-rose-50 border-rose-200',
    description: '撮影禁止規約・Web顔出しゼロ・家族や職場に知られない工夫',
    searchQueriesSample: ['周囲にバレない？', '実家暮らしでも大丈夫？', '本業の職場に知られない？', 'ネットに写真は載る？', 'SNS露出はある？']
  }
];

export const HIGH_INTENT_FAQS: HighIntentFAQItem[] = [
  // ==========================================
  // 1. 初心者 (Beginner)
  // ==========================================
  {
    id: 'hi-beg-1',
    searchIntentCategory: 'beginner',
    searchIntentCategoryLabel: '初心者',
    searchQuery: '未経験でも大丈夫？',
    question: '未経験でも大丈夫？夜職の経験が一切なくても始められますか？',
    answer: 'はい、まったく問題ありません。飛田新地ワークの直営料亭に在籍している女性の約9割は、ナイトワーク未経験からのスタートです。\n\nキャバクラや他業種のように、お客様との連絡先交換・営業LINE・指名競争・同伴アフター・お酒の飲酒といった負担がありません。勤務前に専任のスタッフが挨拶や流れを分かりやすくご説明し、現場でも常にベテラン仲居さんが隣でフォローしてくれるため、初めての方でも安心してお仕事を覚えられます。',
    keyTakeaways: [
      '在籍キャストの約9割が夜職未経験から開始',
      '営業連絡・指名競争・飲酒の強要はすべてゼロ',
      'ベテラン仲居さんが隣で常時フォロー'
    ],
    highlightLabel: '検索No.1',
    relatedFaq100Id: 'faq-rec-1'
  },
  {
    id: 'hi-beg-2',
    searchIntentCategory: 'beginner',
    searchIntentCategoryLabel: '初心者',
    searchQuery: '接客経験がなくても大丈夫？',
    question: '接客経験がなくても大丈夫？アルバイト経験が少なくても働けますか？',
    answer: '接客経験がなくても大丈夫です。料亭を訪れるお客様が心地よいと感じるのは、巧みな営業トークではなく「穏やかな笑顔」「丁寧な挨拶」「聞き上手な姿勢」です。\n\n難しい会話術は必要なく、時間管理やお見送りのタイミングも仲居さんが合図してくれます。人見知りの方でも自然体のまま活躍できます。',
    keyTakeaways: [
      '難しい営業トークや高度な接客スキルは不要',
      '「笑顔の挨拶」と「清潔感」があれば十分',
      '時間管理や段取りは仲居さんがしっかりサポート'
    ],
    highlightLabel: '初心者歓迎',
    relatedFaq100Id: 'faq-job-9'
  },
  {
    id: 'hi-beg-3',
    searchIntentCategory: 'beginner',
    searchIntentCategoryLabel: '初心者',
    searchQuery: '初日は何をする？',
    question: '初日は何をする？集合から着替え・講習・お出迎え・現金手渡しまでの流れ',
    answer: '初日の基本的な流れは以下の通りです。\n\n①【私服で集合・年齢確認】：お約束の時間に普段着でお越しいただき、公的書類で満20歳以上の確認を行います。\n②【無料衣装＆身支度】：店内の豊富なドレスや和装から好みの1着を選び、無料でヘアメイクを整えます。\n③【事前オリエンテーション（約20分）】：挨拶や時間管理の合図、防犯設備の使い方などを専任スタッフが丁寧にご説明します。\n④【玄関でお出迎え】：仲居さんの隣に座って通りのお客様へ微笑みます。声掛けは仲居さんが担当します。\n⑤【個室でのおもてなし（1回15〜20分）】：2階の和室でお茶とお菓子を出し、落ち着いた時間を過ごします。\n⑥【退勤・全額現金手渡し】：その日に稼働した分を1円単位で精算し、全額を現金手渡しでお渡しします。',
    keyTakeaways: [
      '私服・手ぶらで出勤OK（衣装・備品すべて無料）',
      '初日は2〜4時間の短時間お試し勤務にも対応',
      '退勤時に当日の報酬を全額現金手渡し'
    ],
    highlightLabel: '初日スケジュール',
    relatedFaq100Id: 'faq-rec-15'
  },
  {
    id: 'hi-beg-4',
    searchIntentCategory: 'beginner',
    searchIntentCategoryLabel: '初心者',
    searchQuery: '面接で何を聞かれる？',
    question: '面接で何を聞かれる？堅苦しい質問や不採用はありますか？',
    answer: '面談でお伺いするのは、主にこれからのご希望条件の確認です。\n\n・希望の出勤ペース（週1回・週末中心・短期集中など）\n・働きやすい時間帯（昼シフト・夕方・終電まで等）\n・目標にしたい収入の目安\n・個室マンション寮や交通費支給の希望有無\n・開始希望日（即日体験か後日か）\n\n志望動機や履歴書は不要で、専任スタッフとお茶を飲みながら気楽に話せる雰囲気です。満20歳以上の本人確認ができ、基本的な挨拶ができる方であれば安心してご応募いただけます。',
    keyTakeaways: [
      '希望シフトや目標収入などをやさしく聞くだけ',
      '履歴書不要・私服でリラックスして面談可能',
      '満20歳以上の本人確認ができれば未経験でも歓迎'
    ],
    highlightLabel: '履歴書不要',
    relatedFaq100Id: 'faq-rec-9'
  },
  {
    id: 'hi-beg-5',
    searchIntentCategory: 'beginner',
    searchIntentCategoryLabel: '初心者',
    searchQuery: '体験入店だけでもいい？',
    question: '体験入店だけでもいい？1日試して合わなければ当日で終了できますか？',
    answer: 'はい、1日だけの体験入店（お試し勤務）も大歓迎です。実際に数時間過ごしてみて、店内の雰囲気や仲居さんの人柄、客層を自分の目で確かめられます。\n\nもし「自分には合わないかも」と感じた場合は、その日限りで気兼ねなく終了OK。無理な引き止めや後日のしつこい連絡は一切なく、体験入店当日に稼いだお給料も本入店と同じ条件で全額現金で手渡しします。',
    keyTakeaways: [
      '数時間〜1日のお試し体験入店のみでも大歓迎',
      '合わなければ当日終了OK・引き止めや連絡催促なし',
      '体入当日の報酬も全額その場で現金手渡し'
    ],
    highlightLabel: '体入即日OK',
    relatedFaq100Id: 'faq-rec-13'
  },

  // ==========================================
  // 2. 給料 (Salary)
  // ==========================================
  {
    id: 'hi-sal-1',
    searchIntentCategory: 'salary',
    searchIntentCategoryLabel: '給料',
    searchQuery: '給料はいつもらえる？日払い？',
    question: '給料はいつもらえる？本当に毎日その場で全額日払いされますか？',
    answer: 'はい、飛田新地ワークの直営料亭では、毎日の勤務終了時にその日のお給料全額を【現金手渡し】でお渡しします。\n\n「日払いは上限1万円まで」「初回分は翌月繰り越し」といった制限は一切ありません。帰るときに1円単位までわかりやすく計算してお渡しするので、急な出費や予定があるときも働いた当日にしっかり現金を受け取れます。',
    keyTakeaways: [
      '退勤時に当日の報酬全額を現金で即日手渡し',
      '日払い上限や翌月保留などのルールは一切なし',
      '毎日その場で精算完了するわかりやすい仕組み'
    ],
    highlightLabel: '全額現金手渡し',
    relatedFaq100Id: 'faq-sal-3'
  },
  {
    id: 'hi-sal-2',
    searchIntentCategory: 'salary',
    searchIntentCategoryLabel: '給料',
    searchQuery: '天引きはある？',
    question: '天引きはある？更衣室代や厚生費、雑費などで引かれませんか？',
    answer: 'よくわからない天引きや雑費の差し引きは一切ありません。\n\n他業種で見られるような更衣室代・ロッカー代・厚生費・ヘアメイク代の天引きは完全0円です。また、飛田新地ワークは老舗料亭グループの直営求人なので、スカウトのような手数料を引かれることもなく、売上の50%がそのまま手取りになります。',
    keyTakeaways: [
      '更衣室代・厚生費・雑費などの天引きは完全0円',
      '料亭グループの直営求人だから余計な差し引きなし',
      '計算通りの金額がそのまま手取りとして残る'
    ],
    highlightLabel: '天引き完全ゼロ',
    relatedFaq100Id: 'faq-sal-7'
  },
  {
    id: 'hi-sal-3',
    searchIntentCategory: 'salary',
    searchIntentCategoryLabel: '給料',
    searchQuery: 'どのくらい稼げる？',
    question: 'どのくらい稼げる？1日の日給や月収のリアルな目安を教えてください。',
    answer: '出勤ペースごとのリアルな収入目安は以下の通りです。\n\n・【通常日の平均日給】：5万〜8万円前後\n・【週末・連休の日給】：10万〜15万円超の実績多数\n\n■ 働き方別の月収目安：\n・週1〜2日（学生・会社員の副業ペース）：月収25万〜45万円\n・週3〜4日（バランス重視のレギュラー）：月収60万〜90万円\n・週5日（短期集中・しっかり稼ぐペース）：月収110万〜160万円以上\n\n接客した回数に応じてそのまま積み上がるわかりやすいお給料なので、未経験からでも計画的に貯金を進められます。',
    keyTakeaways: [
      '通常日の平均日給は5万〜8万円、週末は10万円超も',
      '週2日の副業ペースでも月収40万円前後を目指せる',
      '週4〜5日勤務なら月収100万円超の実績も豊富'
    ],
    highlightLabel: '平均日給5〜8万',
    relatedFaq100Id: 'faq-sal-1'
  },
  {
    id: 'hi-sal-4',
    searchIntentCategory: 'salary',
    searchIntentCategoryLabel: '給料',
    searchQuery: '給料の計算方法は？',
    question: '給料の計算方法は？（わかりやすい計算式とコース別手取り額）',
    answer: '飛田新地ワークの直営料亭では、料理組合の基準に沿ったわかりやすい【売上50%バック方式】でお給料をお渡ししています。\n\n【お給料の計算式】：\n（コース料金 − 仲居手当1,000円）÷ 2 ＝ あなたの手取り額\n\n■ コース別の手取り一覧：\n・15分コース（料金11,000円）→ 手取り【5,000円】\n・20分コース（料金16,000円）→ 手取り【7,500円】\n・30分コース（料金21,000円）→ 手取り【10,000円】\n・40分コース（料金31,000円）→ 手取り【15,000円】\n\n例えば20分コース（7,500円）を1日に8組おもてなしした場合、7,500円×8組＝【60,000円】がそのまま当日の現金手取りになります。',
    keyTakeaways: [
      '計算式：（コース料金 − 仲居手当1,000円）÷ 2',
      '15分5,000円・20分7,500円・30分10,000円の一律還元',
      '接客数×手取り額がその日の現金受取額'
    ],
    highlightLabel: '公式計算式公開',
    relatedFaq100Id: 'faq-sal-6'
  },
  {
    id: 'hi-sal-5',
    searchIntentCategory: 'salary',
    searchIntentCategoryLabel: '給料',
    searchQuery: 'ノルマや罰金はある？',
    question: 'ノルマや罰金はある？待機カットや欠勤ペナルティはありませんか？',
    answer: '売上ノルマ・指名ノルマ・罰金ペナルティは一切ありません。\n\n「目標本数に達しないと減給」「急な体調不良で休むと罰金」といった理不尽な規則はゼロです。また、時間帯によってお客様が落ち着いた場合も、待機カットで報酬が減ることはありません。',
    keyTakeaways: [
      '本数ノルマ・遅刻や体調不良時の罰金ペナルティゼロ',
      '待機カットなどの不当な減額ルールなし',
      '過度なプレッシャーなくマイペースに継続可能'
    ],
    highlightLabel: 'ノルマ罰金0',
    relatedFaq100Id: 'faq-sal-8'
  },

  // ==========================================
  // 3. 働き方 (Workstyle)
  // ==========================================
  {
    id: 'hi-wrk-1',
    searchIntentCategory: 'workstyle',
    searchIntentCategoryLabel: '働き方',
    searchQuery: '週1でもいい？',
    question: '週1でもいい？月数回や週末だけのマイペース出勤は可能ですか？',
    answer: 'はい、週1日や月数回だけの勤務も大歓迎です。\n\n完全自由シフト制のため、「土曜だけ」「予定が空いた日だけ」「試験や繁忙期は1ヶ月お休み」といった柔軟なスケジュールで働けます。出勤日数のノルマや催促連絡も一切ありません。',
    keyTakeaways: [
      '週1日・月数回・土日のみの勤務も歓迎',
      '完全自由シフト制で出勤強制や催促ゼロ',
      'テスト期間や旅行での長期お休みも自由'
    ],
    highlightLabel: '週1日・月数回OK',
    relatedFaq100Id: 'faq-shift-1'
  },
  {
    id: 'hi-wrk-2',
    searchIntentCategory: 'workstyle',
    searchIntentCategoryLabel: '働き方',
    searchQuery: '短時間でもいい？',
    question: '短時間でもいい？1日3〜4時間だけのスキマ勤務はできますか？',
    answer: 'はい、1日3〜4時間からの短時間シフトに対応しています。\n\n営業時間は10:00〜24:00で、特に昼シフト（10:00〜17:00）は大歓迎です。\n・昼シフト例：10:00〜14:00、10:00〜17:00（夕方前に帰宅可能）\n・午後シフト例：14:00〜18:00（空き時間を有効活用）\n・夜シフト例：18:30〜22:30（本業後〜終電前に退勤）\n\nご自身の生活リズムを崩さず効率よく収入をつくれます。',
    keyTakeaways: [
      '1日3〜4時間の短時間シフトに対応',
      '昼シフト（10:00〜17:00）も大歓迎',
      '終電厳守・深夜の無料送りもあり安心'
    ],
    highlightLabel: '1日3時間〜OK',
    relatedFaq100Id: 'faq-shift-10'
  },
  {
    id: 'hi-wrk-3',
    searchIntentCategory: 'workstyle',
    searchIntentCategoryLabel: '働き方',
    searchQuery: 'Wワークできる？',
    question: 'Wワークできる？昼職の会社員や大学生との掛け持ちは可能ですか？',
    answer: 'はい、大歓迎です。実際に在籍している女性の多くが、事務・販売・医療などの昼職や大学・専門学校と両立しながら働いています。\n\n本業や講義を最優先にシフトを組めるほか、お酒の提供がないため翌日への影響もありません。会社に副業を知られないための住民税「普通徴収」手続きも分かりやすくご案内しています。',
    keyTakeaways: [
      '会社員・学生のWワークキャストが多数活躍中',
      '本業優先の自由シフト＆飲酒ゼロで翌日も安心',
      '住民税「普通徴収」など副業バレ防止の案内あり'
    ],
    highlightLabel: '副業Wワーク歓迎',
    relatedFaq100Id: 'faq-shift-4'
  },
  {
    id: 'hi-wrk-4',
    searchIntentCategory: 'workstyle',
    searchIntentCategoryLabel: '働き方',
    searchQuery: '遠方から働ける？',
    question: '遠方から働ける？地方からの短期出稼ぎや交通費支給はありますか？',
    answer: 'はい、北海道から沖縄まで全国各地からのご応募を歓迎しています。\n\n新幹線や飛行機・高速バスなどの【往復交通費支給制度】を用意しているほか、大阪到着時には新大阪・難波・天王寺など主要駅まで専任スタッフがお迎えに上がります。数日〜1ヶ月の短期集中出稼ぎで目標貯金を叶える方も多数いらっしゃいます。',
    keyTakeaways: [
      '全国対応・往復交通費の支給サポートあり',
      '主要ターミナル駅への個別お迎えに対応',
      '3日間〜1ヶ月の短期集中出稼ぎを大歓迎'
    ],
    highlightLabel: '交通費支給・出稼ぎ',
    relatedFaq100Id: 'faq-dorm-5'
  },
  {
    id: 'hi-wrk-5',
    searchIntentCategory: 'workstyle',
    searchIntentCategoryLabel: '働き方',
    searchQuery: '寮はある？',
    question: '寮はある？即日入居できる個室マンション寮の設備や初期費用は？',
    answer: 'はい、敷金・礼金・保証人不要で即日入居できる【家具家電付き・完全個室マンション寮】を完備しています。\n\n■ 設備・セキュリティ：\n・冷蔵庫・洗濯機・電子レンジ・テレビ・エアコン・ベッド・高速Wi-Fi完備\n・相部屋なしのワンルーム完全個室（バス・トイレ別）\n・オートロック＆防犯カメラ付きで一人暮らしも安心\n\n初期費用0円のため、少ない荷物で到着当日から快適に暮らし始められます。',
    keyTakeaways: [
      '初期費用0円・即日入居できる完全個室マンション寮',
      '家具家電・寝具・Wi-Fi完備で手ぶら入寮OK',
      'オートロック＆防犯設備で女性の一人暮らしも安心'
    ],
    highlightLabel: '即日個室寮完備',
    relatedFaq100Id: 'faq-dorm-1'
  },

  // ==========================================
  // 4. 不安・身バレ (Privacy)
  // ==========================================
  {
    id: 'hi-prv-1',
    searchIntentCategory: 'privacy',
    searchIntentCategoryLabel: '不安・身バレ',
    searchQuery: '身バレが心配',
    question: '身バレが心配…知人や周囲にバレないための対策はありますか？',
    answer: '幾重ものプライバシー保護体制を徹底しているため、周囲に知られるリスクを最小限に抑えられます。\n\n飛田新地エリア全体が料理組合の規約により【写真・動画撮影を全面禁止】としており、不審な撮影行為には街の見回りと仲居さんが即座に対応します。さらに当店では完全源氏名・Web写真掲載ゼロ・普段着通勤・無料ウィッグやメイクでのイメージチェンジまで対応しています。',
    keyTakeaways: [
      'エリア全体で写真・動画の撮影を厳格に禁止',
      '完全源氏名・普段着通勤・メイクでの印象チェンジ可',
      'Webや広告に顔写真が掲載されるリスクは完全ゼロ'
    ],
    highlightLabel: '身バレ徹底防止',
    relatedFaq100Id: 'faq-priv-1'
  },
  {
    id: 'hi-prv-2',
    searchIntentCategory: 'privacy',
    searchIntentCategoryLabel: '不安・身バレ',
    searchQuery: '家族に知られたくない',
    question: '家族に知られたくない…実家暮らしや同居でも秘密を守れますか？',
    answer: 'はい、ご家族と同居されている方も安心して勤務されています。\n\n飛田新地ワークからご自宅へ書類や明細、郵便物を送ることは一切なく、連絡はすべてご本人のLINEのみで完結します。衣装も店舗で無料保管・洗濯するため、自宅に持ち帰る必要がありません。',
    keyTakeaways: [
      '自宅への郵便物・書類送付・電話連絡は完全ゼロ',
      '連絡はすべて個人のLINEアカウントのみで完結',
      'ドレスや和装は店内で無料保管・洗濯（持ち帰り不要）'
    ],
    highlightLabel: '郵便物・連絡なし',
    relatedFaq100Id: 'faq-priv-2'
  },
  {
    id: 'hi-prv-3',
    searchIntentCategory: 'privacy',
    searchIntentCategoryLabel: '不安・身バレ',
    searchQuery: '会社に知られたくない',
    question: '会社に知られたくない…昼職に副業が発覚しない方法はありますか？',
    answer: '昼職へ副業が知られる主な原因は住民税の通知です。確定申告の際に住民税の納付方法として『自分で納付（普通徴収）』を選択することで、副業分の税額通知が職場へ届くのを防げます。\n\nまた、報酬は現金手渡しのため通帳履歴も残らず、昼職と掛け持ちされるキャストが安心して長く続けられるよう具体的な申告手順も分かりやすくご案内しています。',
    keyTakeaways: [
      '確定申告の住民税「普通徴収」で会社への通知を回避',
      '全額現金手渡しで銀行口座に履歴が残らない',
      '副業と両立するための税務ポイントを丁寧にご案内'
    ],
    highlightLabel: '住民税対策完備',
    relatedFaq100Id: 'faq-priv-3'
  },
  {
    id: 'hi-prv-4',
    searchIntentCategory: 'privacy',
    searchIntentCategoryLabel: '不安・身バレ',
    searchQuery: '写真掲載はある？',
    question: '写真掲載はある？Webサイトや広告・看板に顔写真が載ることは？',
    answer: '一切ありません。飛田新地ワークおよび直営料亭では、キャストの顔写真・全身写真をWebサイト、ネット広告、店頭看板、パンフレット等へ掲載することを一切行っていません。\n\nモザイク加工の写真であってもインターネット上に残る心配がないため、将来への影響を気にせず働けます。',
    keyTakeaways: [
      'Webサイト・求人ページへの顔写真掲載は完全ゼロ',
      '看板や紙媒体への写真露出も一切なし',
      'ネット上に画像が残るデジタルタトゥーのリスクなし'
    ],
    highlightLabel: 'ネット写真掲載ゼロ',
    relatedFaq100Id: 'faq-priv-4'
  },
  {
    id: 'hi-prv-5',
    searchIntentCategory: 'privacy',
    searchIntentCategoryLabel: '不安・身バレ',
    searchQuery: 'SNSに載る？',
    question: 'SNSに載る？TikTokやInstagram、X（旧Twitter）に映像や写真が使われませんか？',
    answer: '絶対に掲載されません。飛田新地料理組合の規約により、街並みや店内・キャストの様子をSNSへ投稿・公開する行為は厳禁とされています。\n\n店舗側が宣伝のためにキャストを撮影・投稿することも100%ありませんので、プライベートと切り分けて安心して働いていただけます。',
    keyTakeaways: [
      '組合規約によりSNS（TikTok/Instagram/X等）露出を禁止',
      '店舗が宣伝用としてキャストを撮影・投稿する行為ゼロ',
      '将来の就職やライフイベントへの影響も心配無用'
    ],
    highlightLabel: 'SNS露出一切禁止',
    relatedFaq100Id: 'faq-priv-5'
  }
];

export const SEARCH_INTENT_FAQ_LIST = HIGH_INTENT_FAQS;

/**
 * Filter questions by 8 categories and optional search query
 */
export function filterFAQ100(
  categoryId: string,
  searchQuery: string
): FAQ100Item[] {
  let list = FAQ_100_LIST;

  if (categoryId === 'popular') {
    list = list.filter(item => item.isPopular);
  } else if (categoryId !== 'all' && categoryId) {
    list = list.filter(item => item.eightCategory === categoryId || item.category === categoryId);
  }

  const query = searchQuery.trim().toLowerCase();
  if (!query) return list;

  return list.filter(item => {
    const inQuestion = item.question.toLowerCase().includes(query);
    const inAnswer = item.answer.toLowerCase().includes(query);
    const inCategory = item.eightCategoryLabel.toLowerCase().includes(query) || item.categoryLabel.toLowerCase().includes(query);
    const inKeywords = item.keywords.some(k => k.toLowerCase().includes(query));
    return inQuestion || inAnswer || inCategory || inKeywords;
  });
}


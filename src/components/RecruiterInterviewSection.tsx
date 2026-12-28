import React, { useState } from 'react';
import LucideIcon from './LucideIcon';

interface QuestionItem {
  id: string;
  category: 'beginner' | 'interview' | 'daily' | 'salary' | 'safety';
  question: string;
  answer: string;
  respondent: {
    name: string;
    role: string;
    avatarEmoji: string;
    badge: string;
  };
  highlight?: string;
}

const INTERVIEW_QUESTIONS: QuestionItem[] = [
  {
    id: 'beginner-ratio',
    category: 'beginner',
    question: 'Q. 未経験から始める女性はどれくらいの割合ですか？',
    answer: '「飛田新地ワークの直営店で活躍している女性の約9割は、ナイトワーク経験がまったくない状態からのスタートです。\n普段は事務職や販売職の会社員、学生さん、フリーターなど、ごく普通の女性が中心です。\n最初はどなたも緊張されるのが当たり前ですので、初日は担当者がすぐそばで挨拶や基本の流れを一つずつ丁寧にお伝えしています。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 専任スタッフ・相談担当歴8年',
      avatarEmoji: '🌸',
      badge: '丁寧な個別サポート'
    },
    highlight: '在籍女性の約90%が未経験からスタート'
  },
  {
    id: 'first-day-anxiety',
    category: 'beginner',
    question: 'Q. 初日に多くの女性が不安に感じるのはどんな点ですか？',
    answer: '「最もよくいただくご相談は『周囲に知られないか（身バレ）』と『お客様とうまく話せるか』の2つです。\nプライバシー面では、飛田新地全体で写真・動画の撮影が組合規約により禁止されているため、ネット上に姿が出るリスクがありません。\n会話面でも難しい話題は不要で、にこやかに会釈をして穏やかにお話を聞くだけで十分喜んでいただけます。隣にベテランの仲居さんが常に付いているので心強いですよ。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 専任スタッフ・相談担当歴8年',
      avatarEmoji: '🌸',
      badge: '現場サポート'
    },
    highlight: '街全体の撮影禁止ルール＆仲居さんが常に隣でフォロー'
  },
  {
    id: 'interview-questions',
    category: 'interview',
    question: 'Q. 面接ではどのような質問をされますか？',
    answer: '「ふつうの就活みたいな志望動機や自己PRはまったくいりません。\n面談でお聞きするのは、これからの働き方についての希望だけです。\n・いつ頃から働きたいか（当日お試ししたいか、別の日からか）\n・希望のペース（週1回・週末だけ・短期集中など）\n・目標にしたい収入の目安\n・本業との両立や身バレ対策で気をつけたいこと\n履歴書はいりませんし、いつもの私服のままリラックスして来てくださいね。近くのカフェでの出張面談も毎日やっています。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用マネージャー・管理歴12年',
      avatarEmoji: '👨‍💼',
      badge: '採用責任者'
    },
    highlight: '履歴書・志望動機は不要。私服で希望を伝えるだけ'
  },
  {
    id: 'suitable-type',
    category: 'daily',
    question: 'Q. どんなタイプの女性が働きやすいですか？',
    answer: '「『明るく挨拶ができる方』『柔らかい笑顔で接せる方』が一番馴染みやすく、お客様からも仲居さんからも温かく迎えられます。\n特別な派手さや流暢なトーク力は必要ありません。\n丁寧な受け答えや素直な姿勢を大切にされている方は、未経験でも初日から安定してしっかりとした日給を手にされています。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用マネージャー・管理歴12年',
      avatarEmoji: '👨‍💼',
      badge: '採用責任者'
    },
    highlight: '大切なのは「笑顔と素直さ」。自然体のまま活躍できます'
  },
  {
    id: 'unsuitable-type',
    category: 'daily',
    question: 'Q. 逆に向いていない傾向はありますか？',
    answer: '「仲居さんのアドバイスを聞かずに自己流で進めてしまう方や、連絡なしの遅刻・無断欠勤が続く方は定着しにくい傾向があります。\n飛田新地の料亭は、お客様をお迎えしてくれる仲居さんとのチームワークが要です。基本的な挨拶と時間の約束を守れる誠実な方であれば、経験や年齢を問わずどなたでも安心して続けられます。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 専任スタッフ・相談担当歴8年',
      avatarEmoji: '🌸',
      badge: '現場サポート'
    },
    highlight: '挨拶と約束を大切にできる方なら未経験でも大歓迎'
  },
  {
    id: 'daily-flow',
    category: 'daily',
    question: 'Q. 出勤から退勤まで1日はどのように進みますか？',
    answer: '「1日の流れはとても規則的でシンプルです。\n① 出勤・身支度：更衣室で無料のドレスや和装に着替え、ヘアメイクを整えます\n② 玄関でお出迎え：仲居さんと並んで座り、通りのお客様へ笑顔で会釈します\n③ 個室へご案内：入店が決まったら2階の和室でお茶とお菓子を出し、15〜20分ほど歓談します\n④ お見送り・切り替え：終了後は仲居さんがお部屋を整えてくれるので、気持ちを切り替えて次のご案内へ\n⑤ 退勤・現金受け取り：その日の接客分を1円単位で精算し、全額現金手渡しでお渡しします。\n\n飲酒は一切なく短時間接客が基本のため、体力を消耗しにくいのが大きな魅力です。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 専任スタッフ・相談担当歴8年',
      avatarEmoji: '🌸',
      badge: '1日の流れ'
    },
    highlight: '1回15〜20分の短時間接客・飲酒なしで体力負担も軽め'
  },
  {
    id: 'salary-calculation',
    category: 'salary',
    question: 'Q. お給料の計算ルールはどうなっていますか？',
    answer: '「飛田新地ワークの直営料亭では、料理組合の基準に沿ったわかりやすい計算ルールでお給料をお渡ししています。\n\n【お給料の計算】：(コース料金 − 仲居手当1,000円) ÷ 2 ＝ あなたの手取り額\n\n▼コース別の手取り一覧（一律固定）：\n・15分コース（料金 11,000円）→ 手取り 5,000円\n・20分コース（料金 16,000円）→ 手取り 7,500円\n・30分コース（料金 21,000円）→ 手取り 10,000円\n・45分コース（料金 31,000円）→ 手取り 15,000円\n・60分コース（料金 41,000円）→ 手取り 20,000円\n\n1日に6〜10組くらいのお客さまをお迎えすることが多く、平日でも日給5万〜8万円前後、週末は日給10万円を超えることも珍しくありません。\n仲居手当1,000円以外に雑費・厚生費・待機カット・罰金などの天引きは一切なく、帰るときに全額を現金で手渡しします。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用マネージャー・給与管理歴12年',
      avatarEmoji: '👨‍💼',
      badge: '給与計算式'
    },
    highlight: 'わかりやすい50%バック（15分5,000円・20分7,500円）・天引き0円'
  },
  {
    id: 'alcohol-free',
    category: 'daily',
    question: 'Q. お酒が一滴も飲めなくても働けますか？',
    answer: '「はい、まったく問題ありません。当グループの料亭ではお酒の提供や飲酒を伴う接客を行っていないためです。\nお出しするのは緑茶やウーロン茶などのソフトドリンクのみですので、体質的にお酒が合わない方や翌日に昼職・授業がある方でも健康的に続けられます。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 専任スタッフ・相談担当歴8年',
      avatarEmoji: '🌸',
      badge: 'お酒不要'
    },
    highlight: '完全ノンアルコール。お酒が苦手な方も翌日に響きません'
  },
  {
    id: 'privacy-safety',
    category: 'safety',
    question: 'Q. プライバシー保護や会社バレ対策は万全ですか？',
    answer: '「はい、多層的な対策を徹底しています。現場では完全に源氏名を使用し、WebサイトやSNSへの顔写真掲載は一切行いません。\nまた、昼職と掛け持ちされる方には、住民税の通知が職場へ届かない『普通徴収』の申告手続きも分かりやすくご案内しています。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用マネージャー・法務管理歴12年',
      avatarEmoji: '👨‍💼',
      badge: '個人情報厳守'
    },
    highlight: '源氏名徹底・ネット掲載ゼロ・住民税の普通徴収も案内'
  },
  {
    id: 'trial-shift',
    category: 'interview',
    question: 'Q. 体験入店（1日お試し）だけで終了しても大丈夫ですか？',
    answer: '「もちろんです。『まずは雰囲気を確かめてから決めたい』という方も大歓迎です。\n体験入店の日も本入店と同じ条件（15分5,000円・20分7,500円〜）で、その日のうちに全額現金で手渡しします。ちょっと合わないなと感じたときも、引き止めたり後からしつこく連絡したりは絶対にないので安心してくださいね。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用マネージャー・管理歴12年',
      avatarEmoji: '👨‍💼',
      badge: '体験入店歓迎'
    },
    highlight: '1日体験のみで終了OK・全額現金手渡し・引き止めゼロ'
  }
];

export default function RecruiterInterviewSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openQuestionIds, setOpenQuestionIds] = useState<Record<string, boolean>>({
    'beginner-ratio': true,
    'first-day-anxiety': true,
    'interview-questions': true,
    'salary-calculation': true
  });

  const categories = [
    { id: 'all', label: 'すべて表示', count: INTERVIEW_QUESTIONS.length },
    { id: 'beginner', label: '🔰 初心者・未経験', count: INTERVIEW_QUESTIONS.filter(q => q.category === 'beginner').length },
    { id: 'interview', label: '🤝 面接・体入', count: INTERVIEW_QUESTIONS.filter(q => q.category === 'interview').length },
    { id: 'daily', label: '🍵 仕事内容・1日', count: INTERVIEW_QUESTIONS.filter(q => q.category === 'daily').length },
    { id: 'salary', label: '💰 給与・待遇', count: INTERVIEW_QUESTIONS.filter(q => q.category === 'salary').length },
    { id: 'safety', label: '🔒 身バレ・安全', count: INTERVIEW_QUESTIONS.filter(q => q.category === 'safety').length }
  ];

  const filteredQuestions = selectedCategory === 'all'
    ? INTERVIEW_QUESTIONS
    : INTERVIEW_QUESTIONS.filter(q => q.category === selectedCategory);

  const toggleQuestion = (id: string) => {
    setOpenQuestionIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="my-10 rounded-3xl border-2 border-rose-200 bg-white p-6 sm:p-8 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-rose-100">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200/80 mb-2">
            <LucideIcon name="MessageSquareText" size={14} className="text-rose-600" />
            <span>採用担当直撃インタビュー・生の声</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-zinc-900 tracking-tight">
            実際にお店の求人担当者へのインタビュー
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 mt-1">
            面接・給与担当の高橋マネージャーと、料亭直営のサポート担当あおいスタッフがリアルな現場実態に本音で回答しました。
          </p>
        </div>

        {/* Staff Mini Profiles */}
        <div className="flex items-center gap-3 bg-rose-50/60 p-2.5 rounded-2xl border border-rose-100/80 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-base">
              👨‍💼
            </div>
            <div className="text-[11px] leading-tight">
              <span className="font-bold text-zinc-900 block">高橋MG</span>
              <span className="text-zinc-500 text-[10px]">採用担当12年</span>
            </div>
          </div>
          <div className="w-px h-6 bg-rose-200" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-pink-100 border border-pink-200 flex items-center justify-center text-base">
              🌸
            </div>
            <div className="text-[11px] leading-tight">
              <span className="font-bold text-zinc-900 block">あおい</span>
              <span className="text-zinc-500 text-[10px]">相談担当8年</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-4 border-b border-rose-50">
        {categories.map(cat => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
              selectedCategory === cat.id
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            <span>{cat.label}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
              selectedCategory === cat.id ? 'bg-white/30 text-white' : 'bg-zinc-200 text-zinc-600'
            }`}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Q&A Accordion List */}
      <div className="mt-5 space-y-3">
        {filteredQuestions.map(item => {
          const isOpen = !!openQuestionIds[item.id];
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'border-rose-300 bg-rose-50/20 shadow-xs'
                  : 'border-zinc-200/80 bg-white hover:border-rose-200'
              }`}
            >
              {/* Question Header */}
              <button
                type="button"
                onClick={() => toggleQuestion(item.id)}
                className="w-full p-4 sm:p-5 flex items-start justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-black shrink-0 mt-0.5 shadow-2xs">
                    Q
                  </span>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base text-zinc-900 leading-snug">
                      {item.question}
                    </h4>
                    {item.highlight && (
                      <span className="inline-block mt-1 text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                        {item.highlight}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-zinc-400 mt-1">
                  <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500">
                    <LucideIcon name={isOpen ? 'ChevronUp' : 'ChevronDown'} size={14} />
                  </div>
                </div>
              </button>

              {/* Answer Body */}
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-rose-100/60">
                  <div className="bg-white rounded-xl p-4 border border-rose-100 shadow-2xs">
                    {/* Respondent Badge */}
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-zinc-100 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{item.respondent.avatarEmoji}</span>
                        <span className="font-bold text-zinc-900">
                          回答者：{item.respondent.name}
                        </span>
                        <span className="text-[11px] text-zinc-500 hidden sm:inline">
                          （{item.respondent.role}）
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                        {item.respondent.badge}
                      </span>
                    </div>

                    {/* Answer Text */}
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed whitespace-pre-line font-medium">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Trust Footer Notice */}
      <div className="mt-6 pt-5 border-t border-rose-100 text-center text-xs text-zinc-500 flex flex-col sm:flex-row items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 font-bold text-rose-700">
          <LucideIcon name="ShieldCheck" size={14} />
          店舗スタッフ直接確認済み・最新実態掲載
        </span>
        <span className="hidden sm:inline text-zinc-300">|</span>
        <span>ご不明な点や個別のご相談は、公式LINEよりいつでも匿名でお問い合わせいただけます。</span>
      </div>
    </section>
  );
}

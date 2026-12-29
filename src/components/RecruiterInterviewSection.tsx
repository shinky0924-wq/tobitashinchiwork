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
    question: 'Q. ナイトワーク経験がない初心者でも本当に馴染めますか？',
    answer: '「当グループの直営料亭で働く方の約9割は、夜のお仕事そのものが初めてという状態からスタートしています。\n普段は一般事務や接客アルバイト、大学生として過ごしているごく普通の女性がほとんどです。\n初日は着替えや挨拶のポイントまで担当スタッフがすぐそばで手順を確認してから始まるので、経験がなくても落ち着いて一歩を踏み出せますよ。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 現場サポート担当（歴8年）',
      avatarEmoji: '🌸',
      badge: '未経験フォロー'
    },
    highlight: '在籍メンバーの約9割が夜職はじめてからスタート'
  },
  {
    id: 'first-day-anxiety',
    category: 'beginner',
    question: 'Q. 初めて出勤する方がよく気にされるポイントはどんなことですか？',
    answer: '「面談でよく耳にするのは『周りの人に気づかれないか』と『うまく会話できるだろうか』の2点です。\nプライバシー面では、通り全体で撮影が禁止されておりネットに写真も載らないため、スマホ検索などから身元が知られる心配を抑えられます。\n会話も特別な話術はいらず、にこやかに頷いて話を聞くだけで十分喜ばれますし、常に店頭の仲居さんが横で支えてくれます。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 現場サポート担当（歴8年）',
      avatarEmoji: '🌸',
      badge: '初日サポート'
    },
    highlight: '撮影禁止ルール＆仲居さんのそばで落ち着いて始められる'
  },
  {
    id: 'interview-questions',
    category: 'interview',
    question: 'Q. 面談ではどんなことを聞かれますか？準備は必要ですか？',
    answer: '「就職活動のような堅苦しい質問や志望動機は一切ありません。\nお話しするのは、あなたが無理なく働くための希望条件だけです。\n・開始希望日（当日お試しするか、後日ゆっくり始めるか）\n・通いたい頻度（週1回・土日メイン・短期集中など）\n・目標にしたい貯金額や月収のイメージ\n・本業やご家庭に知られないための配慮ポイント\n履歴書は不要ですので、普段通りの私服でお茶を飲む感覚でお越しください。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用責任者（管理歴12年）',
      avatarEmoji: '👨‍💼',
      badge: '面談のポイント'
    },
    highlight: '履歴書・志望動機いらず。普段着で希望を共有するだけ'
  },
  {
    id: 'suitable-type',
    category: 'daily',
    question: 'Q. 現場で長く活躍しやすい方にはどんな共通点がありますか？',
    answer: '「『感じよく挨拶ができること』『自然体で穏やかに笑えること』の2つを大切にしている方が、お客さまからも仲居さんからも信頼を集めています。\n華やかな見た目や軽快なトーク力よりも、丁寧な立ち居振る舞いや素直な受け答えの方が料亭の空気には合います。\n未経験からでも、その基本だけで初日から安定した収入につなげている方が多いですね。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用責任者（管理歴12年）',
      avatarEmoji: '👨‍💼',
      badge: '活躍のコツ'
    },
    highlight: '派手さより「丁寧な挨拶と自然体の笑顔」がいちばんの強み'
  },
  {
    id: 'unsuitable-type',
    category: 'daily',
    question: 'Q. 反対に、続けるのが難しくなりやすいケースはありますか？',
    answer: '「連絡を入れないまま遅刻・欠勤を重ねてしまう方や、仲居さんの案内を聞かず自己判断で動いてしまう方は、現場のリズムに馴染みにくくなります。\n料亭のお仕事は玄関の仲居さんと息を合わせて進めるチームプレイです。約束と挨拶をきちんと守れる誠実な方なら、年齢や経験を問わず温かく迎えられます。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 現場サポート担当（歴8年）',
      avatarEmoji: '🌸',
      badge: '現場のリアル'
    },
    highlight: '時間の約束と素直なコミュニケーションがあれば安心'
  },
  {
    id: 'daily-flow',
    category: 'daily',
    question: 'Q. 実際の1日はどのような順番で進みますか？',
    answer: '「出勤から帰りまでの流れはとてもシンプルで、すぐ覚えられます。\n① 到着・お着替え：用意されたワンピースや浴衣から選び、身支度を整えます\n② 玄関でお迎え：仲居さんと並んで座り、柔らかい笑顔でお客さまを迎えます\n③ 個室でおもてなし：2階の落ち着いた和室へ案内し、お茶を出しながら15〜20分ほど過ごします\n④ 切り替え・休憩：お見送り後は仲居さんがお部屋を片付けてくれるので、一息ついて次のご案内へ\n⑤ 精算・帰宅：その日の売上50%を一緒に確認し、全額現金を受け取って終了です。\n\nお酒を飲まず短い区切りで進むため、翌日に疲れが残りにくいのも喜ばれています。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 現場サポート担当（歴8年）',
      avatarEmoji: '🌸',
      badge: '1日のスケジュール'
    },
    highlight: '短時間ごとの区切り＆お酒なしで体調リズムを保ちやすい'
  },
  {
    id: 'salary-calculation',
    category: 'salary',
    question: 'Q. 手取り金額の計算方法に分かりにくい点はありませんか？',
    answer: '「飛田新地ワークでは、組合基準に沿った明快な計算ルールで1円単位までオープンに精算しています。\n\n【手取りの式】：(コース代金 − 仲居手当1,000円) ÷ 2 ＝ 当日の受取額\n\n▼コース別の受取額（全店共通の目安）：\n・15分（11,000円）→ 手取り 5,000円\n・20分（16,000円）→ 手取り 7,500円\n・30分（21,000円）→ 手取り 10,000円\n・45分（31,000円）→ 手取り 15,000円\n・60分（41,000円）→ 手取り 20,000円\n\n1日に6〜10組ほどご案内するケースが多く、平日でも日給5万〜8万円前後、週末は10万円を超える日もあります。\n仲居手当以外の雑費控除や待機カットは一切行わず、毎回帰りに現金でお渡しします。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用責任者・精算管理（歴12年）',
      avatarEmoji: '👨‍💼',
      badge: '報酬ルール'
    },
    highlight: '明快な50%バック（15分5,000円〜）・不明瞭な控除ゼロ'
  },
  {
    id: 'alcohol-free',
    category: 'daily',
    question: 'Q. 体質的にお酒を受け付けないのですが問題ないでしょうか？',
    answer: '「まったく支障ありません。料亭ではアルコールを出さず、緑茶やウーロン茶などのソフトドリンクのみでお迎えするためです。\nお酒が苦手な方や、翌朝早くから本業・学校の予定が入っている方でも安心してシフトを組めます。」',
    respondent: {
      name: 'あおい',
      role: '飛田新地ワーク 現場サポート担当（歴8年）',
      avatarEmoji: '🌸',
      badge: 'ノンアルコール'
    },
    highlight: '飲酒ゼロでお酒が苦手な方・昼職両立の方も安心'
  },
  {
    id: 'privacy-safety',
    category: 'safety',
    question: 'Q. 副業バレやプライバシー流出を防ぐ仕組みはしっかりしていますか？',
    answer: '「はい、複数の観点から秘密を守る運用を徹底しています。現場は完全源氏名で、WebやSNSへ顔写真を載せることは一切ありません。\n昼職と掛け持ちされる方には、確定申告で住民税を『普通徴収（自分で納付）』にする手順もお伝えし、職場へ通知が届かないようフォローしています。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用責任者・コンプライアンス担当（歴12年）',
      avatarEmoji: '👨‍💼',
      badge: '秘密保護体制'
    },
    highlight: '源氏名徹底・Web写真ゼロ・住民税普通徴収まで案内'
  },
  {
    id: 'trial-shift',
    category: 'interview',
    question: 'Q. まずは1日お試しだけ経験してみて、合わなければ見送っても平気ですか？',
    answer: '「もちろん問題ありません。実際の空気を肌で感じてから判断したいという方を歓迎しています。\nお試しの日も通常と同じ50%バック条件で、終了後に全額を現金でお渡しします。見送る場合も引き止めや後追い連絡は一切行いませんのでご安心ください。」',
    respondent: {
      name: '高橋',
      role: '飛田新地ワーク 採用責任者（管理歴12年）',
      avatarEmoji: '👨‍💼',
      badge: 'お試し勤務OK'
    },
    highlight: '1日体験のみで判断OK・当日全額支給・引き止め一切なし'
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
            直営料亭の採用担当スタッフに聞くQ&Aインタビュー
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
          直営店スタッフ監修・最新の現場情報を公開
        </span>
        <span className="hidden sm:inline text-zinc-300">|</span>
        <span>気になる点や個別の質問は、公式LINEから匿名・無料でいつでもお尋ねいただけます。</span>
      </div>
    </section>
  );
}

import blogArticlesJson from '../data/blogArticles.json';

export type BlogCategoryType =
  | 'job'
  | 'salary'
  | 'beginner'
  | 'experienced'
  | 'interview'
  | 'workstyle'
  | 'shops'
  | 'dorm'
  | 'safety'
  | 'beauty'
  | 'faq';

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  category: BlogCategoryType;
  categoryLabel: string;
  publishedAt: string;
  readTime: string;
  summary: string;
  eyeCatch: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  content: {
    type: 'p' | 'h2' | 'h3' | 'list' | 'cta' | 'qna';
    text?: string;
    items?: string[];
    question?: string;
    answer?: string;
  }[];
  tags: string[];
}

export interface AuthorProfile {
  name: string;
  role: string;
  avatar: string;
  badge: string;
  experienceTag: string;
  comment: string;
  bio: string;
}

export function getAuthorProfile(author?: { name?: string; role?: string; avatar?: string }): AuthorProfile {
  const name = author?.name || 'あおい';
  const role = author?.role || '飛田新地ワーク サポートスタッフ（歴8年）';
  const avatar = author?.avatar || '👩‍💼';

  // Specific profiles based on author name/role
  if (name.includes('高橋') || role.includes('採用') || role.includes('給料') || role.includes('給与')) {
    return {
      name: name || 'マネージャー高橋',
      role: role || '飛田新地ワーク 採用・給与管理担当',
      avatar: avatar || '👨‍💼',
      badge: '採用・給与管理責任者 監修',
      experienceTag: '給与・法令管理歴12年',
      comment: '料理組合のルールに沿ったわかりやすいお給料の仕組み（売上50%バック・その日に全額現金手渡し・天引きなし）と安心の応募条件を解説しています。',
      bio: '飛田新地エリアの直営料亭グループで12年にわたり採用・給与管理を担当。わかりやすい日払い精算、満20歳以上の年齢確認、オートロック個室マンション寮の管理まで、正直で正確な現場情報を発信しています。'
    };
  }

  if (name.includes('かえで') || role.includes('元キャスト・現相談員') || role.includes('相談員') || role.includes('サポートスタッフ')) {
    return {
      name: name || 'かえで',
      role: '飛田新地ワーク 直営専任スタッフ（元キャスト）',
      avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/advisor_illust_1798274663929.jpg',
      badge: '直営元キャストスタッフ執筆',
      experienceTag: '料亭勤務3年＋手厚いサポート歴4年',
      comment: '私自身が玄関に座って働いた実体験をもとに、身バレや体調管理、初日の緊張など女性が本当に気になる疑問へ率直にお答えします。',
      bio: '飛田新地の直営料亭で3年間キャストとして勤務したのち、現在は飛田新地ワークの専任スタッフとして応募相談・現場フォローを担当。経験者だからこそ寄り添える実践的なアドバイスを届けています。'
    };
  }

  if (name.includes('ちひろ') || role.includes('人気キャスト') || role.includes('オーナーサポート')) {
    return {
      name: name || 'ちひろ',
      role: role || '元・人気キャスト（現現場トレーナー）',
      avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/cast_illust_three_1798274666438.jpg',
      badge: '元人気キャスト・接客指導 監修',
      experienceTag: '主要通りトップ経験＋育成歴5年',
      comment: '玄関での自然な微笑み方や姿勢、仲居さんとの連携、短時間で心地よい空間をつくるおもてなしのコツを現場目線でお伝えします。',
      bio: '青春通り・メイン通りの直営料亭で長年活躍した元トップキャスト。現在は新人女性向けのマナー案内や現場フォローを担当し、容姿だけに頼らず笑顔と愛嬌で安定して稼ぐポイントを伝えています。'
    };
  }

  if (name.includes('のぞみ') || role.includes('昼職と掛け持ち') || role.includes('Wワーク')) {
    return {
      name: name || 'のぞみ',
      role: role || '現役キャスト（2年目・昼職Wワーク）',
      avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/cast_illust_one_1798274663575.jpg',
      badge: '現役Wワークキャスト 体験レポ',
      experienceTag: '平日会社員×週末シフト 2年目',
      comment: '昼職に知られないための住民税普通徴収や、無理のない週末スケジュール調整など、掛け持ち勤務のリアルな工夫をまとめています。',
      bio: '平日は一般企業で勤務しながら、週末や連休を中心に飛田新地ワークの直営料亭で働く現役キャスト2年目。本業との両立やプライベートを守りながら着実に貯金する実体験を発信しています。'
    };
  }

  if (name.includes('菜々子') || (role.includes('現役キャスト') && role.includes('23歳'))) {
    return {
      name: name || '菜々子',
      role: role || '現役キャスト（歴2年・23歳）',
      avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/cast_illust_two_1798274666445.jpg',
      badge: '20代現役キャスト リアル体験談',
      experienceTag: '地方から来阪・勤務2年目（23歳）',
      comment: '未経験のまま地方から大阪へ移り住んだ経験をもとに、個室マンション寮での暮らしや日々の働き方をありのままに書いています。',
      bio: '21歳で地方から来阪し、未経験から飛田新地ワークでスタートした現役キャスト。家具家電付き個室寮の住み心地や持ち物、初出勤のリアルな印象など同世代の疑問に答えています。'
    };
  }

  if (name.includes('みお') || role.includes('天王寺在住')) {
    return {
      name: name || 'みお',
      role: role || '現役キャスト（22歳・大阪在住）',
      avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/cast_illust_three_1798274666438.jpg',
      badge: '現役キャスト 等身大レポート',
      experienceTag: '勤務歴1年半（22歳）',
      comment: 'ドレスや浴衣の選び方、仲居さんとの和やかなやり取り、待機時間の過ごし方や休日のリフレッシュ法まで等身大でお伝えします。',
      bio: '大阪エリア在住の20代現役キャスト。衣装コーディネートやヘアメイクの工夫、無理なく続けるための体調ケアなど、日々の現場の雰囲気を親しみやすく発信しています。'
    };
  }

  if (name.includes('ほのか') || role.includes('生活支援') || role.includes('寮案内')) {
    return {
      name: name || 'ほのか',
      role: role || '飛田新地ワーク 専任スタッフ（生活・寮サポート担当）',
      avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/cast_illust_one_1798274663575.jpg',
      badge: '生活支援・個室寮サポート担当',
      experienceTag: '住居・出稼ぎサポート歴5年',
      comment: '地方からの短期出稼ぎや一人暮らしの立ち上げでも不安がないよう、初期費用ゼロの個室寮や往復交通費支給の手順を分かりやすくご案内します。',
      bio: '飛田新地ワークの生活支援担当として、遠方からの応募者や個室マンション寮の入居準備をフォロー。防犯性の高いお部屋選びから大阪到着時のお迎えまで細やかにサポートしています。'
    };
  }

  if (name.includes('こはる') || role.includes('カウンセラー') || role.includes('応募相談')) {
    return {
      name: name || 'こはる',
      role: role || '飛田新地ワーク 相談担当担当',
      avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/cast_illust_two_1798274666445.jpg',
      badge: 'LINE事前相談・初心者担当',
      experienceTag: '女性応募カウンセリング歴4年',
      comment: '「まずは話だけ聞きたい」という段階の小さな不安にも丁寧に寄り添い、安心して一歩を踏み出せる情報をお届けします。',
      bio: '飛田新地ワーク公式LINEでの事前相談や未経験者向けの不安解消を担当。強引な勧誘は一切せず、一人ひとりの希望ペースに合わせた働き方をご提案しています。'
    };
  }

  // Default: あおい (サポートスタッフ歴8年)
  return {
    name: name || 'あおい',
    role: role || '飛田新地ワーク 手厚いサポート統括（歴8年）',
    avatar: avatar && !avatar.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/) ? avatar : '/images/advisor_illust_1798274663929.jpg',
    badge: '記事監修・直営スタッフ執筆',
    experienceTag: '相談窓口歴8年 / のべ1,000名以上対応',
    comment: 'ネット上の憶測や誇張ではなく、飛田新地ワーク直営料亭の実際の募集条件・報酬ルール・安全管理基準にもとづく確かな情報だけをまとめています。',
    bio: '飛田新地エリアでの手厚いサポート歴8年。未経験の方から短期出稼ぎ・Wワーク希望の方まで、のべ1,000名以上の相談と面談を担当。給与・身バレ対策・個室寮・衛生管理の最新情報を発信しています。'
  };
}

export const BLOG_CATEGORIES: { id: string; label: string; emoji?: string }[] = [
  { id: 'all', label: 'すべて', emoji: '✨' },
  { id: 'job', label: '仕事内容', emoji: '🍵' },
  { id: 'salary', label: '給料・待遇', emoji: '💰' },
  { id: 'beginner', label: '未経験', emoji: '🔰' },
  { id: 'experienced', label: '経験者', emoji: '👑' },
  { id: 'interview', label: '応募・面接', emoji: '🌸' },
  { id: 'workstyle', label: '働き方', emoji: '⏰' },
  { id: 'shops', label: 'お店選び', emoji: '🏮' },
  { id: 'dorm', label: '寮・出稼ぎ', emoji: '🏠' },
  { id: 'safety', label: '身バレ・安全', emoji: '🤫' },
  { id: 'beauty', label: 'その他', emoji: '💄' },
  { id: 'faq', label: 'FAQ', emoji: '💡' }
];

export const BLOG_ARTICLES: BlogArticle[] = blogArticlesJson as BlogArticle[];

export function getValidArticleEyeCatch(art: { id?: string | number; category?: string; eyeCatch?: string }): string {
  // If art matches a default article ID, prioritize the curated default image to avoid duplicates
  if (art && art.id !== undefined) {
    const defaultMatch = BLOG_ARTICLES.find(d => String(d.id) === String(art.id));
    if (defaultMatch && defaultMatch.eyeCatch) {
      const filename = defaultMatch.eyeCatch.split('/').pop()?.split('?')[0];
      if (filename) {
        return `/images/${filename}`;
      }
    }
  }

  if (art && art.eyeCatch) {
    const ec = art.eyeCatch.trim();
    if (ec.startsWith('http://') || ec.startsWith('https://') || ec.startsWith('data:')) {
      return ec;
    }
    if (ec.includes('.jpg') || ec.includes('.png') || ec.includes('.webp') || ec.includes('.svg')) {
      const filename = ec.split('/').pop()?.split('?')[0];
      if (filename) {
        return `/images/${filename}`;
      }
    }
  }

  // Find fallback from category
  const categoryMatch = BLOG_ARTICLES.find(d => d.category === art?.category);
  if (categoryMatch && categoryMatch.eyeCatch) {
    return getValidArticleEyeCatch({ eyeCatch: categoryMatch.eyeCatch });
  }

  return '/images/advisor_illust_1798274663929.jpg';
}

export function mergeWithDefaultArticles(incomingArticles: BlogArticle[]): { merged: BlogArticle[]; hasChanges: boolean } {
  const incoming = incomingArticles || [];
  const defaultSlugs = new Map(BLOG_ARTICLES.map(d => [d.slug, d]));
  const defaultIds = new Map(BLOG_ARTICLES.map(d => [String(d.id), d]));
  let hasChanges = false;
  
  const updatedIncoming = incoming.map(art => {
    const match = defaultSlugs.get(art.slug) || defaultIds.get(String(art.id));
    if (match) {
      hasChanges = true;
      return match;
    }
    const validEyeCatch = getValidArticleEyeCatch(art);
    if (validEyeCatch !== art.eyeCatch) {
      hasChanges = true;
      return { ...art, eyeCatch: validEyeCatch };
    }
    return art;
  });

  const existingSlugs = new Set(updatedIncoming.map(a => a.slug));
  const merged = [...updatedIncoming];
  for (const defaultArt of BLOG_ARTICLES) {
    if (!existingSlugs.has(defaultArt.slug)) {
      merged.push(defaultArt);
      hasChanges = true;
    }
  }

  merged.sort((a, b) => {
    const idA = parseInt(a.id, 10) || 0;
    const idB = parseInt(b.id, 10) || 0;
    return idA - idB;
  });

  return { merged, hasChanges };
}

const BLOG_DATA_VERSION = '20261226_tobitashinchiwork_v23';

export function getStoredArticles(): BlogArticle[] {
  if (typeof window === 'undefined') return BLOG_ARTICLES;
  try {
    if (localStorage.getItem('custom_blog_articles_version') !== BLOG_DATA_VERSION) {
      localStorage.setItem('custom_blog_articles_version', BLOG_DATA_VERSION);
      localStorage.setItem('custom_blog_articles', JSON.stringify(BLOG_ARTICLES));
      return BLOG_ARTICLES;
    }
    const stored = localStorage.getItem('custom_blog_articles');
    if (!stored) {
      return BLOG_ARTICLES;
    }
    const rawArticles = JSON.parse(stored) as BlogArticle[];
    if (rawArticles.length === 0) return BLOG_ARTICLES;

    const { merged, hasChanges } = mergeWithDefaultArticles(rawArticles);
    if (hasChanges) {
      localStorage.setItem('custom_blog_articles', JSON.stringify(merged));
    }
    return merged;
  } catch (e) {
    console.error('Error parsing custom blog articles:', e);
    return BLOG_ARTICLES;
  }
}

export function saveArticles(articles: BlogArticle[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('custom_blog_articles', JSON.stringify(articles));
  } catch (e) {
    console.error('Error saving blog articles to localStorage:', e);
  }
}

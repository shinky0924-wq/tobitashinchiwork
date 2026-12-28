/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import topicClustersJson from '../data/topicClusters.json';

export interface TopicClusterSection {
  title: string;
  description: string;
  points?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    type: 'info' | 'warning' | 'success';
    title: string;
    text: string;
  };
}

export interface TopicClusterData {
  id: string;
  path: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  emoji: string;
  icon: string;
  badge: string;
  badgeColor: string;
  heroImage: string;
  tagline: string;
  llmDirectAnswer: string;
  stats: {
    label: string;
    value: string;
    desc: string;
  }[];
  keyPoints: string[];
  overview: string;
  sections: TopicClusterSection[];
  faqs: {
    q: string;
    a: string;
  }[];
  relatedTopicIds: string[];
  featuredArticleSlugs: string[];
}

export const TOPIC_CLUSTERS: Record<string, TopicClusterData> =
  topicClustersJson as unknown as Record<string, TopicClusterData>;

/**
 * 12 Topic Cluster nodes defined for navigation
 */
export const ALL_CLUSTER_NODES = [
  { id: 'recruit', path: '/', title: '飛田新地ワーク（トップ）', emoji: '🏢', desc: '売上50%即日手渡し・老舗料亭グループ直営の公式求人ハブ', badge: '総合ハブ' },
  { id: 'job', path: '/work-guide', title: '仕事内容', emoji: '🍵', desc: '玄関で笑顔を向けるシンプル接客・飲酒なし・1日の流れ', badge: '座ってお出迎え' },
  { id: 'salary', path: '/pay-system', title: '給料・待遇', emoji: '💰', desc: '売上50%バック・退勤時全額現金手渡し・収入試算', badge: '即日日払い' },
  { id: 'beginner', path: '/first-time', title: '未経験', emoji: '🔰', desc: '在籍女性の約9割が夜職未経験・専任スタッフがやさしくサポート', badge: '初心者歓迎' },
  { id: 'experienced', path: '/transfer', title: '経験者', emoji: '👑', desc: '他業種からの移籍に選ばれる高稼働・営業連絡ゼロ環境', badge: '移籍歓迎' },
  { id: 'requirements', path: '/entry-rules', title: '募集要項', emoji: '📋', desc: '満20歳以上の女性限定・わかりやすい直営店の応募条件', badge: '満20歳以上' },
  { id: 'flow', path: '/trial-flow', title: '面接・体入の流れ', emoji: '🌸', desc: '履歴書不要・私服見学・即日お試し勤務・全額現金手渡し', badge: '手ぶらOK' },
  { id: 'workstyle', path: '/shift-style', title: '働き方', emoji: '⏰', desc: '週1日〜・短時間・昼シフト（10:00〜17:00）歓迎の自由出勤', badge: '自由出勤' },
  { id: 'shops', path: '/area-guide', title: 'お店選び', emoji: '🏮', desc: '青春・メイン・大門通りの特徴と安心のグループ直営店舗', badge: '直営安心' },
  { id: 'dorm', path: '/living-support', title: '寮・出稼ぎ', emoji: '🏠', desc: '家具家電付き個室マンション寮・全国からの往復交通費支給', badge: '個室寮完備' },
  { id: 'safety', path: '/privacy-safety', title: '身バレ・安全', emoji: '🤫', desc: 'Web写真掲載ゼロ・完全源氏名・住民税普通徴収ガイド', badge: '秘密厳守' },
  { id: 'faq', path: '/questions', title: 'よくある質問 FAQ', emoji: '💡', desc: '応募前の疑問119問を8テーマ別に現場目線で本音回答', badge: '全119問' },
  { id: 'blog', path: '/column', title: 'お仕事コラム', emoji: '📚', desc: '170本以上のオリジナル解説記事・現場ノウハウと体験談', badge: '170本超' }
];

// Fallback alias for benefits -> salary (給料・待遇)
if (!TOPIC_CLUSTERS.benefits) {
  TOPIC_CLUSTERS.benefits = TOPIC_CLUSTERS.salary;
}

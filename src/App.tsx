/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Concerns from './components/Concerns';
import Reasons from './components/Reasons';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import JobDetails from './components/JobDetails';
import Flow from './components/Flow';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';
import BlogSection from './components/BlogSection';
import RecruitHub from './components/RecruitHub';
import MobileStickyCta from './components/MobileStickyCta';
import AboutPage from './components/AboutPage';
import ComparisonPage from './components/ComparisonPage';
import FAQPage from './components/FAQPage';
import TopicClusterPage from './components/TopicClusterPage';
import { TOPIC_CLUSTERS } from './topicClusterData';
import { TARGET_JOB_CATEGORIES } from './compareData';
import LucideIcon from './components/LucideIcon';
import { getStoredArticles, BlogArticle, BLOG_ARTICLES, getValidArticleEyeCatch, mergeWithDefaultArticles } from './blogData';
import { getStoredSiteContent, DEFAULT_SITE_CONTENT, SiteContent } from './siteContent';

const AdminPanel = lazy(() => import('./components/AdminPanel'));

export default function App() {
  const [path, setPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.hash;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname + window.location.hash);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | null>(null);

  const scrollToElementById = (sectionId: string) => {
    const cleanId = sectionId.startsWith('#') ? sectionId.substring(1) : sectionId;
    const target = document.getElementById(cleanId);
    if (target) {
      const offsetHeader = 70;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offsetHeader;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });
      return true;
    }
    return false;
  };

  const navigate = (newPath: string, skipScrollTop = false) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', newPath);
      setPath(newPath);
      if (newPath.includes('#')) {
        const hash = newPath.split('#')[1];
        setTimeout(() => {
          scrollToElementById(hash);
        }, 120);
      } else if (!skipScrollTop) {
        window.scrollTo(0, 0);
      }
    }
  };

  let currentTab: 'recruit' | 'blog' | 'admin' | 'about' | 'compare' | 'faq' | 'cluster' = 'recruit';
  let clusterTopic = 'job';
  let selectedSlug: string | null = null;
  let selectedCategorySlug: string | null = null;
  let selectedFaqCategory: string | null = null;

  const rawPath = path.split('#')[0].split('?')[0];
  const cleanPath = (rawPath.length > 1 && rawPath.endsWith('/')) ? rawPath.slice(0, -1) : rawPath;

  const clusterPathMap: Record<string, string> = {
    '/work-guide': 'job',
    '/pay-system': 'salary',
    '/first-time': 'beginner',
    '/transfer': 'experienced',
    '/entry-rules': 'requirements',
    '/perks': 'benefits',
    '/treatment': 'salary',
    '/trial-flow': 'flow',
    '/interview': 'flow',
    '/shift-style': 'workstyle',
    '/area-guide': 'shops',
    '/living-support': 'dorm',
    '/privacy-safety': 'safety',
  };

  if (cleanPath in clusterPathMap) {
    currentTab = 'cluster';
    clusterTopic = clusterPathMap[cleanPath];
  } else if (cleanPath.startsWith('/cluster/')) {
    currentTab = 'cluster';
    const sub = cleanPath.replace('/cluster/', '');
    clusterTopic = clusterPathMap[`/${sub}`] || sub || 'job';
  } else if (cleanPath === '/admin') {
    currentTab = 'admin';
  } else if (cleanPath === '/company') {
    currentTab = 'about';
  } else if (
    cleanPath === '/diagnosis' || 
    cleanPath === '/comparison' || 
    cleanPath.startsWith('/diagnosis/') ||
    cleanPath.startsWith('/categories/') ||
    cleanPath.startsWith('/target-categories/') ||
    cleanPath.startsWith('/target-jobs/') ||
    cleanPath === '/target-jobs' ||
    cleanPath === '/target-categories' ||
    cleanPath === '/categories'
  ) {
    currentTab = 'compare';
    const match = cleanPath.match(/^\/(?:diagnosis|compare)\/([^/]+)/);
    if (match) {
      selectedCategorySlug = match[1];
    }
  } else if (cleanPath === '/questions' || cleanPath.startsWith('/questions/')) {
    currentTab = 'faq';
    const match = cleanPath.match(/^\/questions\/([^/?]+)/);
    if (match) {
      selectedFaqCategory = match[1];
    }
  } else if (cleanPath.startsWith('/column')) {
    currentTab = 'blog';
    const match = cleanPath.match(/^\/column\/([^/]+)/);
    if (match) {
      selectedSlug = match[1];
    }
  }

  // Parse query params for category selection in compare and faq
  try {
    const queryIdx = path.indexOf('?');
    const searchStr = queryIdx !== -1 ? path.substring(queryIdx) : (typeof window !== 'undefined' ? window.location.search : '');
    if (searchStr) {
      const sp = new URLSearchParams(searchStr);
      const cat = sp.get('category');
      if (cat) {
        if (currentTab === 'faq') {
          selectedFaqCategory = cat;
        } else {
          selectedCategorySlug = cat;
        }
      }
    }
  } catch {}

  const resolveTopicPath = (tid: string): string => {
    if (tid.startsWith('/')) {
      return tid;
    }
    return TOPIC_CLUSTERS[tid]?.path || '/work-guide';
  };

  const setCurrentTab = (tab: 'recruit' | 'blog' | 'admin' | 'about' | 'compare' | 'faq' | 'cluster') => {
    if (tab === 'recruit') {
      navigate('/');
    } else if (tab === 'compare') {
      navigate('/diagnosis');
    } else if (tab === 'faq') {
      navigate('/questions');
    } else if (tab === 'blog') {
      navigate('/column');
    } else if (tab === 'about') {
      navigate('/company');
    } else if (tab === 'admin') {
      navigate('/admin');
    }
  };

  // Soft 404 Resolution: Redirect legacy/deprecated slugs to their correct current equivalents
  useEffect(() => {
    const slugRedirectMap: Record<string, string> = {};
    if (selectedSlug && slugRedirectMap[selectedSlug]) {
      navigate(slugRedirectMap[selectedSlug], true);
    }
  }, [selectedSlug]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    let pageTitle = '飛田新地ワーク｜料亭グループ直営の公式求人・未経験歓迎・即日全額日払い';
    let pageDesc = '【飛田新地ワーク公式】老舗料亭グループの直接採用窓口。未経験歓迎・日給3万〜10万円以上の即日全額日払い。仕事内容・給与計算・20歳以上の応募基準・見学や体験入店の流れ・家具家電付き個室寮まで専任スタッフが丁寧にご案内します。';
    let canonicalUrl = 'https://tobitashinchiwork.com/';

    if (currentTab === 'cluster') {
      const topic = TOPIC_CLUSTERS[clusterTopic];
      if (topic) {
        pageTitle = topic.seoTitle;
        pageDesc = topic.metaDescription;
        canonicalUrl = `https://tobitashinchiwork.com${topic.path}`;
      }
    } else if (currentTab === 'compare') {
      if (selectedCategorySlug) {
        const cat = TARGET_JOB_CATEGORIES.find(c => c.slug === selectedCategorySlug);
        if (cat) {
          pageTitle = `${cat.title}｜飛田新地ワーク【料亭直営公式】`;
          pageDesc = cat.summary;
          canonicalUrl = `https://tobitashinchiwork.com/diagnosis/${cat.slug}`;
        } else {
          pageTitle = '飛田新地ワーク 応募ルート比較＆目的別ガイド【2026年最新】｜未経験・高収入・Wワーク';
          pageDesc = '老舗料亭グループ直営の公式採用と外部スカウト・外部サイト・他業種ナイトワークの違いを比較。直営採用ならではの即日全額日払い・身バレ防止体制を解説します。';
          canonicalUrl = 'https://tobitashinchiwork.com/diagnosis';
        }
      } else {
        pageTitle = '飛田新地ワーク 応募ルート比較＆目的別ガイド【2026年最新】｜未経験・高収入・Wワーク';
        pageDesc = '老舗料亭グループ直営の公式採用と外部スカウト・外部サイト・他業種ナイトワークの違いを比較。直営採用ならではの即日全額日払い・身バレ防止体制を解説します。';
        canonicalUrl = 'https://tobitashinchiwork.com/diagnosis';
      }
    } else if (currentTab === 'about') {
      pageTitle = '飛田新地ワークについて｜運営者情報・料亭直営体制・情報発信方針【公式】';
      pageDesc = '飛田新地料理組合加盟の老舗料亭グループが直接運営する公式採用窓口「飛田新地ワーク」の運営体制、手厚いサポート方針、安心の情報公開基準をご案内します。';
      canonicalUrl = 'https://tobitashinchiwork.com/company';
    } else if (currentTab === 'blog') {
      if (!selectedSlug) {
        pageTitle = '飛田新地お仕事コラム・給与・面接ガイド一覧｜飛田新地ワーク【公式】';
        pageDesc = '飛田新地の仕事内容、給与計算、見学・体験入店の流れ、個室寮、身バレ防止策など、直営料亭の専任スタッフによる最新ガイド記事一覧。';
        canonicalUrl = 'https://tobitashinchiwork.com/column';
      }
    } else if (currentTab === 'faq') {
      pageTitle = '飛田新地ワーク よくある質問（全119問・8大テーマ別Q&A）｜未経験・給料・身バレ・面接';
      pageDesc = '飛田新地で働く前に気になる疑問と回答を全119問収録。応募条件、見学・面接、即日日払い、個室寮、プライバシー保護までテーマ別に詳しく解説します。';
      canonicalUrl = selectedFaqCategory ? `https://tobitashinchiwork.com/questions/${selectedFaqCategory}` : 'https://tobitashinchiwork.com/questions';
    } else if (currentTab === 'recruit') {
      pageTitle = '飛田新地ワーク｜料亭グループ直営の公式求人・未経験歓迎・即日全額日払い';
      pageDesc = '【飛田新地ワーク公式】老舗料亭グループの直接採用窓口。未経験歓迎・日給3万〜10万円以上の即日全額日払い。仕事内容・給与計算・20歳以上の応募基準・見学や体験入店の流れ・家具家電付き個室寮まで専任スタッフが丁寧にご案内します。';
      canonicalUrl = 'https://tobitashinchiwork.com/';
    } else if (currentTab === 'admin') {
      pageTitle = '管理パネル｜飛田新地ワーク';
    }

    // Only update if not on a blog detail page (BlogSection handles its own)
    if (currentTab !== 'blog' || !selectedSlug) {
      document.title = pageTitle;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', pageDesc);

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
      if (ogTitle) ogTitle.setAttribute('content', pageTitle);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', pageDesc);
      const ogImage = document.querySelector('meta[property="og:image"]');
      if (ogImage) ogImage.setAttribute('content', 'https://tobitashinchiwork.com/images/ryotei_lantern_illust_1798274666599.jpg');
      const ogType = document.querySelector('meta[property="og:type"]');
      if (ogType) ogType.setAttribute('content', 'website');

      const twCard = document.querySelector('meta[name="twitter:card"]');
      if (twCard) twCard.setAttribute('content', 'summary_large_image');
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', pageTitle);
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', pageDesc);
      const twImg = document.querySelector('meta[name="twitter:image"]');
      if (twImg) twImg.setAttribute('content', 'https://tobitashinchiwork.com/images/ryotei_lantern_illust_1798274666599.jpg');
    }
  }, [currentTab, selectedSlug, clusterTopic, selectedCategorySlug, selectedFaqCategory]);

  const handleScrollToSection = (sectionId: string) => {
    const cleanId = sectionId.startsWith('#') ? sectionId.substring(1) : sectionId;
    if (cleanId === 'compare') {
      navigate('/diagnosis');
      return;
    }
    if (currentTab !== 'recruit') {
      setPendingScrollTarget(cleanId);
      navigate('/', true); // Navigate to home without overriding scroll
    } else {
      scrollToElementById(cleanId);
    }
  };

  // Perform pending scroll whenever entering recruit tab or when target updates
  useEffect(() => {
    if (currentTab === 'recruit' && pendingScrollTarget) {
      const targetId = pendingScrollTarget;
      let attempts = 0;
      const maxAttempts = 25; // Check for up to 1.25s to account for AnimatePresence transition
      const interval = setInterval(() => {
        attempts++;
        const scrolled = scrollToElementById(targetId);
        if (scrolled || attempts >= maxAttempts) {
          clearInterval(interval);
          setPendingScrollTarget(null);
        }
      }, 50);

      return () => clearInterval(interval);
    }
  }, [currentTab, pendingScrollTarget]);

  const [injectedMessage, setInjectedMessage] = useState<string>('');
  const [blogArticles, setBlogArticles] = useState<BlogArticle[]>(() => getStoredArticles());
  const [siteContent, setSiteContent] = useState<SiteContent>(getStoredSiteContent());
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('creator') === 'tobita' || params.get('admin') === 'true') {
        localStorage.setItem('show_admin_portal', 'true');
        setIsAdminMode(true);
      } else if (localStorage.getItem('show_admin_portal') === 'true') {
        setIsAdminMode(true);
      }
    } catch (e) {
      console.warn('localStorage or window.location not accessible', e);
    }
  }, []);

  const fetchArticles = async () => {
    try {
      const res = await fetch('/api/cms/articles');
      if (res.ok) {
        const data = await res.json();
        const { merged } = mergeWithDefaultArticles(data);
        setBlogArticles(merged);
      } else {
        setBlogArticles(getStoredArticles());
      }
    } catch {
      setBlogArticles(getStoredArticles());
    }
  };

  const fetchSiteContent = async () => {
    try {
      const res = await fetch('/api/cms/site');
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === 'object' && data.hero && data.reasons && data.jobs) {
          setSiteContent({
            ...DEFAULT_SITE_CONTENT,
            ...data,
            hero: { ...DEFAULT_SITE_CONTENT.hero, ...data.hero },
            concerns: { ...DEFAULT_SITE_CONTENT.concerns, ...(data.concerns || {}) },
            reasons: { ...DEFAULT_SITE_CONTENT.reasons, ...(data.reasons || {}) },
            jobs: { ...DEFAULT_SITE_CONTENT.jobs, ...(data.jobs || {}) },
            flow: { ...DEFAULT_SITE_CONTENT.flow, ...(data.flow || {}) },
            faq: { ...DEFAULT_SITE_CONTENT.faq, ...(data.faq || {}) },
            consultation: { ...DEFAULT_SITE_CONTENT.consultation, ...(data.consultation || {}) },
          });
        } else {
          setSiteContent(getStoredSiteContent());
        }
      } else {
        setSiteContent(getStoredSiteContent());
      }
    } catch {
      setSiteContent(getStoredSiteContent());
    }
  };

  useEffect(() => {
    fetchArticles();
    fetchSiteContent();
  }, []);

  const handleRefreshBlog = () => {
    fetchArticles();
  };

  const handleRefreshSiteContent = () => {
    fetchSiteContent();
  };

  const handleScrollToForm = () => {
    handleScrollToSection('consultation');
  };

  const handleInjectedScroll = (message: string) => {
    setInjectedMessage(message);
    handleScrollToSection('consultation');
  };

  const handleClearInjected = () => {
    setInjectedMessage('');
  };

  const handleScrollToSimulator = () => {
    handleScrollToSection('jobs');
  };

  return (
    <div className="min-h-screen bg-surface selection:bg-rose-100 selection:text-secondary flex flex-col font-sans antialiased text-[#1b1c1c]">
      {/* Navigation */}
      <Header 
        currentTab={currentTab}
        onChangeTab={setCurrentTab}
        onCtaclick={handleScrollToForm} 
        onScrollToSection={handleScrollToSection}
        onNavigateTopic={(tid) => {
          navigate(resolveTopicPath(tid));
          window.scrollTo(0, 0);
        }}
        isAdminMode={isAdminMode}
      />

      {/* Main Layout Area */}
      <main className="flex-grow pt-16 overflow-x-hidden pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          {currentTab === 'recruit' ? (
            /* ==========================================
               RECRUITING LANDING PAGE (TAB)
               ========================================== */
            <motion.div
              key="recruit-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Hero Section */}
              <Hero 
                content={siteContent.hero} 
                onCtaclick={handleScrollToForm} 
                onBlogClick={() => {
                  setCurrentTab('blog');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                articles={blogArticles}
                onArticleClick={(slug) => {
                  navigate(`/column/${slug}`);
                }}
              />

              {/* Category Hub & Comprehensive Recruitment Architecture */}
              <div id="recruit-hub">
                <div id="hub">
                  <RecruitHub 
                    onScrollToSection={handleScrollToSection}
                    onNavigateToArticle={(slug) => {
                      navigate(`/column/${slug}`);
                    }}
                    onNavigateToBlog={(category) => {
                      if (category && category !== 'all') {
                        navigate(`/column?category=${category}`);
                      } else {
                        navigate('/column');
                      }
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onNavigateCompare={(catSlug) => {
                      if (catSlug) {
                        navigate(`/diagnosis/${catSlug}`);
                      } else {
                        navigate('/diagnosis');
                      }
                    }}
                    onNavigateTopic={(topicId) => {
                      navigate(resolveTopicPath(topicId));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onNavigateFaq={() => {
                      navigate('/questions');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  />
                </div>
              </div>

              {/* Reasons Section - 選ばれる6つの理由 */}
              <div id="reasons">
                <Reasons content={siteContent.reasons} />
              </div>

              {/* Testimonials Quote Cards - 女性のリアル体験談 */}
              <div id="voice">
                <Testimonials />
              </div>

              {/* Consolidated 募集要項 / 給料 Section */}
              <div id="requirements">
                <JobDetails 
                  content={siteContent.jobs} 
                  onCtaclickWithData={handleInjectedScroll}
                  onNavigateRequirements={() => {
                    navigate('/entry-rules');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>

              {/* Onboarding steps list - お仕事までの流れ */}
              <div id="flow">
                <Flow content={siteContent.flow} />
              </div>

              {/* Action interactive consultation panel */}
              <div id="consultation">
                <ConsultationForm 
                  content={siteContent.consultation}
                  initialMessage={injectedMessage} 
                  onClearInitialMessage={handleClearInjected} 
                />
              </div>
            </motion.div>
          ) : currentTab === 'blog' ? (
            /* ==========================================
               INTEGRATED JOB BLOG & COLUMNS (TAB)
               ========================================== */
            <motion.div
              key="blog-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <BlogSection 
                articles={blogArticles}
                selectedSlug={selectedSlug}
                initialCategory={selectedCategorySlug}
                onSelectSlug={(slug) => {
                  if (slug) {
                    navigate(`/column/${slug}`);
                  } else {
                    navigate('/column');
                  }
                }}
                onCtaclick={handleScrollToForm} 
                onInjectedScroll={handleInjectedScroll}
                onSimulatorClick={handleScrollToSimulator}
                onNavigateAbout={() => setCurrentTab('about')}
              />
            </motion.div>
          ) : currentTab === 'compare' ? (
            /* ==========================================
               SITE COMPARISON & TARGET-SPECIFIC JOBS (TAB)
               ========================================== */
            <motion.div
              key="compare-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <ComparisonPage
                onNavigateHome={() => setCurrentTab('recruit')}
                onNavigateBlog={() => setCurrentTab('blog')}
                onCtaclick={handleScrollToForm}
                onInjectedScroll={handleInjectedScroll}
                initialCategorySlug={selectedCategorySlug}
                onSelectCategorySlug={(slug) => {
                  if (slug && slug !== 'all') {
                    navigate(`/diagnosis/${slug}`);
                  } else {
                    navigate('/diagnosis');
                  }
                }}
              />
            </motion.div>
          ) : currentTab === 'about' ? (
            /* ==========================================
               ABOUT & OPERATION CREDIBILITY (TAB)
               ========================================== */
            <motion.div
              key="about-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <AboutPage
                onNavigateHome={() => setCurrentTab('recruit')}
                onNavigateBlog={() => setCurrentTab('blog')}
                onCtaclick={handleScrollToForm}
              />
            </motion.div>
          ) : currentTab === 'faq' ? (
            /* ==========================================
               DEDICATED FAQ PAGE (8 THEMES, 119 QUESTIONS)
               ========================================== */
            <motion.div
              key="faq-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <FAQPage
                initialCategory={selectedFaqCategory}
                onNavigateHome={() => {
                  navigate('/');
                }}
                onCtaclick={handleScrollToForm}
              />
            </motion.div>
          ) : currentTab === 'cluster' ? (
            /* ==========================================
               TOPIC CLUSTER DEDICATED SPOKE PAGE (SEO & LLMO)
               ========================================== */
            <motion.div
              key={`cluster-${clusterTopic}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <TopicClusterPage
                topicId={clusterTopic}
                onNavigateHome={() => {
                  navigate('/');
                }}
                onNavigateTopic={(tid) => {
                  navigate(resolveTopicPath(tid));
                }}
                onNavigateBlog={(slug) => {
                  if (slug) {
                    navigate(`/column/${slug}`);
                  } else {
                    navigate('/column');
                  }
                }}
                onNavigateFaq={() => {
                  navigate('/questions');
                }}
                onCtaclick={handleScrollToForm}
                onInjectedScroll={handleInjectedScroll}
              />
            </motion.div>
          ) : (
            /* ==========================================
               CMS ADMIN PANEL (TAB)
               ========================================== */
            <motion.div
              key="admin-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <Suspense fallback={
                <div className="min-h-[60vh] flex flex-col items-center justify-center text-on-surface-variant gap-3">
                  <div className="w-8 h-8 border-3 border-secondary/30 border-t-secondary rounded-full animate-spin" />
                  <p className="text-sm font-sans">管理パネルを読み込み中...</p>
                </div>
              }>
                <AdminPanel 
                  onClose={() => setCurrentTab('blog')}
                  onRefreshBlog={handleRefreshBlog}
                  onRefreshSite={handleRefreshSiteContent}
                />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer 
        currentTab={currentTab}
        onChangeTab={(tab) => setCurrentTab(tab)}
        onNavigateCompare={(slug) => {
          if (slug && slug !== 'all') {
            navigate(`/diagnosis/${slug}`);
          } else {
            navigate('/diagnosis');
          }
        }}
        onNavigateTopic={(tid) => {
          navigate(resolveTopicPath(tid));
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onScrollToSection={handleScrollToSection}
        onOpenAdmin={() => { setCurrentTab('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
        isAdminMode={isAdminMode}
      />

      {/* Mobile Sticky Floating CTA Bar (Thumb-zone optimization for smartphone users) */}
      {currentTab !== 'admin' && (
        <MobileStickyCta onScrollToForm={handleScrollToForm} />
      )}

    </div>
  );
}

import fs from 'fs';
import path from 'path';
import { injectSeoMetadata } from '../src/seoHelper';

async function runPrerender() {
  const distDir = path.join(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('Error: dist/index.html not found! Run vite build before prerendering.');
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');

  // Load articles
  const articlesPath = path.join(process.cwd(), 'data', 'blogArticles.json');
  let articles: any[] = [];
  if (fs.existsSync(articlesPath)) {
    try {
      articles = JSON.parse(fs.readFileSync(articlesPath, 'utf-8'));
    } catch (e) {
      console.error('Failed to parse blogArticles.json:', e);
    }
  }

  console.log(`[Prerender] Starting full pre-rendering using injectSeoMetadata for ${articles.length} articles and all routes...`);

  const writeHtml = (filePath: string, htmlContent: string) => {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, htmlContent, 'utf-8');
  };

  let count = 0;

  // 1. Top page
  const home = injectSeoMetadata(template, '/');
  writeHtml(path.join(distDir, 'index.html'), home.html);
  count++;

  // 2. Pre-render every column article
  for (const article of articles) {
    if (!article.slug) continue;
    const url = `/column/${article.slug}`;
    const { html } = injectSeoMetadata(template, url);
    writeHtml(path.join(distDir, 'column', article.slug, 'index.html'), html);
    writeHtml(path.join(distDir, 'column', `${article.slug}.html`), html);
    count++;
  }

  // 3. Pre-render Column Index
  const columnList = injectSeoMetadata(template, '/column');
  writeHtml(path.join(distDir, 'column', 'index.html'), columnList.html);
  writeHtml(path.join(distDir, 'column.html'), columnList.html);
  count++;

  // 4. Pre-render Company (About)
  const company = injectSeoMetadata(template, '/company');
  writeHtml(path.join(distDir, 'company', 'index.html'), company.html);
  writeHtml(path.join(distDir, 'company.html'), company.html);
  count++;

  // 5. Pre-render Questions (FAQ) Index & all 8 Category pages
  const faq = injectSeoMetadata(template, '/questions');
  writeHtml(path.join(distDir, 'questions', 'index.html'), faq.html);
  writeHtml(path.join(distDir, 'questions.html'), faq.html);
  count++;

  const faqCategories = [
    'recruit', 'salary', 'beginner', 'hours',
    'privacy', 'dorm', 'wwork', 'leaving'
  ];
  for (const cat of faqCategories) {
    const faqCatPage = injectSeoMetadata(template, `/questions/${cat}`);
    writeHtml(path.join(distDir, 'questions', cat, 'index.html'), faqCatPage.html);
    writeHtml(path.join(distDir, 'questions', `${cat}.html`), faqCatPage.html);
    count++;
  }

  // 6. Pre-render Diagnosis (Compare) Main & all 8 Category pages
  const compare = injectSeoMetadata(template, '/diagnosis');
  writeHtml(path.join(distDir, 'diagnosis', 'index.html'), compare.html);
  writeHtml(path.join(distDir, 'diagnosis.html'), compare.html);
  count++;

  const compareSlugs = [
    'inexperienced', 'high-income', 'weekly-1', 'short-term',
    'dormitory', 'double-work', 'age-20s', 'age-30s'
  ];
  for (const slug of compareSlugs) {
    const compPage = injectSeoMetadata(template, `/diagnosis/${slug}`);
    writeHtml(path.join(distDir, 'diagnosis', slug, 'index.html'), compPage.html);
    writeHtml(path.join(distDir, 'diagnosis', `${slug}.html`), compPage.html);
    count++;
  }

  // 7. Pre-render Topic Clusters (11 new guide routes)
  const topics = [
    'work-guide', 'pay-system', 'first-time', 'transfer',
    'entry-rules', 'perks', 'trial-flow', 'shift-style',
    'area-guide', 'living-support', 'privacy-safety'
  ];
  for (const t of topics) {
    const topicPage = injectSeoMetadata(template, `/${t}`);
    writeHtml(path.join(distDir, t, 'index.html'), topicPage.html);
    writeHtml(path.join(distDir, `${t}.html`), topicPage.html);
    count++;
  }

  // 8. Ensure sitemap, robots, llms, _redirects in dist
  for (const fname of ['sitemap.xml', 'robots.txt', 'llms.txt', '_redirects']) {
    const src = path.join(process.cwd(), 'public', fname);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(distDir, fname));
    }
  }

  console.log(`[Prerender] Successfully generated pre-rendered static HTML for ${count} paths!`);
}

runPrerender().catch(err => {
  console.error('[Prerender] Error during prerendering:', err);
  process.exit(1);
});

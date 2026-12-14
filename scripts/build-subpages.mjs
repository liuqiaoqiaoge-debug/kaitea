import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CULTIVAR_PROFILES,
  EIGHT_CHAPTERS,
  SPRING_HARVEST_WAVES,
  WATER_VESSEL_MATRIX,
  BUDGET_PLANS
} from '../js/data.js';
import { FAMOUS_TEAS, UNESCO_44_ITEMS } from '../js/catalog-data.js';
import {
  CHAPTER_DEEP_CONTENT,
  CATEGORY_TEA_GUIDES,
  TEA_BRAND_RECS
} from '../js/chapter-deep-content.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BASE_URL = 'https://main.d2pum8lsjje1y9.amplifyapp.com';
const TODAY = '2026-12-09';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderShell({ title, description, canonicalPath, bodyAttrs, activeNav, contentHtml, jsonLd }) {
  const canonical = `${BASE_URL}${canonicalPath}`;
  const footerLinks = EIGHT_CHAPTERS.map(
    (c) => `<a href="/${c.slug}/">${c.step}. ${escapeHtml(c.shortName)}</a>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta name="theme-color" content="#12281D" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="品茶" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${BASE_URL}/assets/hero-tea-mountain.jpg" />
  <link rel="stylesheet" href="/css/styles.css?v=6" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body ${bodyAttrs}>
  <header class="site-header is-solid" id="site-header">
    <div class="container header-inner">
      <a href="/" class="brand-wordmark">品茶</a>
      <nav class="site-nav" id="site-nav" aria-label="主导航">
        <a href="/#picker">今天喝什么</a>
        <a href="/#catalog" class="${activeNav === 'catalog' ? 'is-active' : ''}">名茶图鉴</a>
        <a href="/#journey">八阶茶旅</a>
        <a href="/#six-teas">一叶六茶</a>
        <a href="/#customs">柴米茶俗</a>
        <a href="/geography/" class="${activeNav === 'chapter' ? 'is-active' : ''}">权威百科</a>
      </nav>
      <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="展开导航菜单">
        <span></span>
        <span></span>
      </button>
    </div>
  </header>

  <main class="chapter-view">
    ${contentHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <a href="/" class="brand-wordmark brand-wordmark-footer">品茶</a>
        <p>从地理到种植，从树木到树叶，从树叶到茶叶，从叶子到文化，从茶树到茶人，柴米油盐酱醋茶。</p>
      </div>
      <nav class="footer-links" aria-label="八阶目录索引">${footerLinks}</nav>
    </div>
    <div class="container footer-bottom">
      <p>权威数据参考：中国茶叶流通协会（CTMA）2024 至 2025 年度产销报告、国家标准 GB/T 30766 与 GB/T 23776、中国农科院茶叶研究所水质与种质研究、中国非物质文化遗产网（ihchina.cn）UNESCO 44 项官方名录。</p>
    </div>
  </footer>

  <script type="module" src="/js/subpage.js?v=6"></script>
</body>
</html>
`;
}

function renderInitialChapterWidget(chapter) {
  if (chapter.interactiveType === 'cultivar-compare') {
    return `
      <section class="knowledge-widget" aria-label="六大当家茶树良种档案">
        <h2>六大当家茶树良种基因档案</h2>
        <p class="widget-lead">如同认识葡萄酒的赤霞珠与霞多丽，看懂这 6 个核心茶树基因，便能读懂半壁中国名茶。</p>
        <div class="cultivar-grid">
          ${CULTIVAR_PROFILES.map(
            (c) => `
            <article class="cultivar-card">
              <h3>${escapeHtml(c.name)}</h3>
              <p class="wave-time">${escapeHtml(c.treeType)} · ${escapeHtml(c.leafGrade)}</p>
              <p><strong>产地与来源：</strong>${escapeHtml(c.origin)}</p>
              <p><strong>代表名茶：</strong>${escapeHtml(c.bestFor)}</p>
              <p>${escapeHtml(c.note)}</p>
            </article>
          `
          ).join('')}
        </div>
      </section>
    `;
  }

  if (chapter.interactiveType === 'leaf-calc') {
    return `
      <section class="knowledge-widget" aria-label="茶树叶面积定量计算器">
        <h2>叶片大小国标公式计算器（叶长 × 叶宽 × 0.7）</h2>
        <div class="leaf-calc-grid">
          <div class="leaf-calc-inputs">
            <div class="calc-slider-row">
              <label for="leaf-len"><span>成熟真叶长度（不含叶柄与叶尖）</span><span class="tabular" id="leaf-len-val">10.5 cm</span></label>
              <input type="range" id="leaf-len" min="4" max="22" step="0.5" value="10.5" />
            </div>
            <div class="calc-slider-row">
              <label for="leaf-wid"><span>叶片最宽处宽度</span><span class="tabular" id="leaf-wid-val">4.2 cm</span></label>
              <input type="range" id="leaf-wid" min="1.5" max="9" step="0.2" value="4.2" />
            </div>
          </div>
          <div class="leaf-calc-output" id="leaf-calc-output">
            <p class="leaf-calc-value tabular">30.9 cm² · 中叶种</p>
            <p>全国分布最广的均衡叶型，兼顾高香与甜醇，常见于白茶、乌龙与工夫红茶。</p>
          </div>
        </div>
      </section>
    `;
  }

  if (chapter.interactiveType === 'heritage') {
    return `
      <section class="knowledge-widget" aria-label="UNESCO 44项人类非遗完整官方名录">
        <h2>UNESCO 2022 人类非遗全部 44 项官方名录（逐条核验）</h2>
        <p class="widget-lead">严格依据中国非物质文化遗产网（ihchina.cn）核实收录：39 项传统制茶及相关制作技艺 + 5 项相关习俗，覆盖全国 15 省区市。</p>
        <ul class="heritage-list tabular">
          ${UNESCO_44_ITEMS.map(
            (item) => `<li><span>${item.id}. ${escapeHtml(item.name)}</span><span class="heritage-meta">${escapeHtml(item.province)} · ${item.year}</span></li>`
          ).join('')}
        </ul>
      </section>
    `;
  }

  if (chapter.interactiveType === 'harvest-timeline') {
    const wave = SPRING_HARVEST_WAVES[1];
    return `
      <section class="knowledge-widget" aria-label="全国春茶三波开采时间轴">
        <h2>全国春茶三波开采时间线（实测纠偏版）</h2>
        <p class="widget-lead">${escapeHtml(wave.solarTerms)}：${escapeHtml(wave.summary)}</p>
        <div class="wave-grid">
          ${wave.zones
            .map(
              (z) => `<div class="wave-item"><h3>${escapeHtml(z.place)} · ${escapeHtml(z.tea)}</h3><p class="wave-time tabular">${escapeHtml(z.time)}</p><p>${escapeHtml(z.note)}</p></div>`
            )
            .join('')}
        </div>
      </section>
    `;
  }

  if (chapter.interactiveType === 'water-vessel') {
    const res = WATER_VESSEL_MATRIX.advice['spring|delicate'];
    return `
      <section class="knowledge-widget" aria-label="泡茶水质与茶具科学速配">
        <h2>中茶所水质“三低原则”与茶具速配</h2>
        <div class="water-result">
          <h3>${escapeHtml(res.verdict)}</h3>
          <p><strong>建议杯具：</strong>${escapeHtml(res.vessel)}</p>
          <p><strong>科学原理：</strong>${escapeHtml(res.detail)}</p>
        </div>
      </section>
    `;
  }

  if (chapter.interactiveType === 'budget-builder') {
    const plan = BUDGET_PLANS['200'];
    return `
      <section class="knowledge-widget" aria-label="家庭日常口粮茶预算配置清单">
        <h2>家庭口粮茶预算参考清单</h2>
        <div class="budget-result">
          <h3>${escapeHtml(plan.title)}</h3>
          <p class="budget-cost tabular">${escapeHtml(plan.costPerCup)}</p>
          <ul class="budget-items">
            ${plan.items.map((it) => `<li><strong>${escapeHtml(it.slot)}（${escapeHtml(it.tea)}）：</strong>${escapeHtml(it.usage)}</li>`).join('')}
          </ul>
        </div>
      </section>
    `;
  }

  if (chapter.interactiveType === 'regions') {
    const r = chapter.regionsData[2];
    return `
      <section class="knowledge-widget" aria-label="中国四大茶区风土交互图">
        <h2>中国四大茶区风土交互图</h2>
        <div class="region-detail-box">
          <p><strong>${escapeHtml(r.name)}：</strong>${escapeHtml(r.provinces)}。${escapeHtml(r.climate)}，代表名茶包括 ${escapeHtml(r.teas)}。</p>
        </div>
      </section>
    `;
  }

  return '';
}

function buildChapterPages() {
  const urls = [];
  for (let i = 0; i < EIGHT_CHAPTERS.length; i++) {
    const ch = EIGHT_CHAPTERS[i];
    const deep = CHAPTER_DEEP_CONTENT[ch.slug];
    const prev = i > 0 ? EIGHT_CHAPTERS[i - 1] : null;
    const next = i < EIGHT_CHAPTERS.length - 1 ? EIGHT_CHAPTERS[i + 1] : null;
    const imgPath = ch.image.replace(/^\.\//, '/');

    const stripHtml = EIGHT_CHAPTERS.map(
      (c) => `<a href="/${c.slug}/" class="${c.slug === ch.slug ? 'is-current' : ''}">${c.step}. ${escapeHtml(c.shortName)}</a>`
    ).join('');

    const relatedIds = deep ? deep.relatedTeaIds : FAMOUS_TEAS.slice(0, 6).map((t) => t.id);
    const relatedTeas = relatedIds
      .map((id) => FAMOUS_TEAS.find((t) => t.id === id))
      .filter(Boolean);

    const deepArticlesHtml = deep
      ? `
      <section class="chapter-section-block">
        <h2>深度精读：把「${escapeHtml(ch.shortName)}」真正讲透</h2>
        <div class="deep-articles-grid">
          ${deep.articles
            .map(
              (a) => `
            <article class="deep-article-card">
              <h3>${escapeHtml(a.heading)}</h3>
              <p>${escapeHtml(a.body)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>`
      : '';

    const mythsHtml = deep
      ? `
      <section class="chapter-section-block">
        <h2>常见误区与科学真相对照</h2>
        <div class="myth-pairs-grid">
          ${deep.myths
            .map(
              (m) => `
            <article class="myth-pair-card">
              <p class="myth-claim"><strong>常见误区：</strong>${escapeHtml(m.myth)}</p>
              <p class="myth-truth"><strong>真实结论：</strong>${escapeHtml(m.truth)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>`
      : '';

    const faqsHtml = deep
      ? `
      <section class="chapter-section-block">
        <h2>本阶读者最常问的 3 个问题</h2>
        <div class="accordion-list">
          ${deep.faqs
            .map(
              (f, idx) => `
            <details class="accordion-item" ${idx === 0 ? 'open' : ''}>
              <summary>
                <span>${escapeHtml(f.q)}</span>
                <span class="accordion-plus" aria-hidden="true">+</span>
              </summary>
              <p>${escapeHtml(f.a)}</p>
            </details>
          `
            )
            .join('')}
        </div>
      </section>`
      : '';

    const contentHtml = `
      <div class="chapter-subnav-bar">
        <div class="container chapter-subnav-inner">
          <a href="/" class="back-home-link">← 返回品茶首页</a>
          <nav class="chapter-strip" aria-label="八阶权威知识分页切换">${stripHtml}</nav>
        </div>
      </div>
      <div class="container chapter-body">
        <div class="chapter-hero-grid">
          <div>
            <h1 class="chapter-page-title">${escapeHtml(ch.title)}</h1>
            <p class="result-category tabular">第 ${ch.step} 阶（共 8 阶）· ${escapeHtml(ch.shortName)}权威子网</p>
            <p class="chapter-page-teaser">${escapeHtml(ch.teaser)}</p>
            <p class="chapter-bridge-note">${escapeHtml(ch.trafficBridge)}</p>
            <p class="chapter-metric-line tabular">${escapeHtml(ch.heroMetric)}</p>
          </div>
          <figure>
            <div class="editorial-frame">
              <img src="${imgPath}" alt="${escapeHtml(ch.title)}" width="1100" height="737" decoding="async" />
            </div>
            <figcaption class="chapter-figure-caption">${escapeHtml(ch.imageCaption)}</figcaption>
          </figure>
        </div>

        <div id="chapter-widget-root">${renderInitialChapterWidget(ch)}</div>

        ${deepArticlesHtml}

        ${mythsHtml}

        <section class="chapter-section-block">
          <h2>${escapeHtml(ch.factsTable.caption)}</h2>
          <div class="table-scroll">
            <table class="authority-table tabular">
              <thead>
                <tr>${ch.factsTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${ch.factsTable.rows
                  .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="chapter-section-block">
          <h2>权威溯源与深度要点</h2>
          <ul class="authority-notes-list">
            ${ch.authorityNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join('')}
          </ul>
        </section>

        ${faqsHtml}

        <section class="chapter-section-block">
          <h2>与「${escapeHtml(ch.shortName)}」相关的代表名茶与擅长品牌</h2>
          <ul class="subpage-tea-links">
            ${relatedTeas
              .map((t) => {
                const brands = (TEA_BRAND_RECS[t.id] || []).slice(0, 2).map((b) => b.brand).join(' / ');
                return `<li><a href="/teas/${t.id}/"><strong>${escapeHtml(t.name)}</strong><span>${escapeHtml(t.category)} · ${escapeHtml(t.region)}</span>${brands ? `<span class="subpage-brand-hint">口碑品牌：${escapeHtml(brands)}</span>` : ''}</a></li>`;
              })
              .join('')}
          </ul>
        </section>

        <nav class="chapter-pager" aria-label="相邻章节导航">
          ${
            prev
              ? `<a href="/${prev.slug}/" class="pager-link"><span class="pager-dir">← 上一阶</span><span class="pager-title">第 ${prev.step} 阶 · ${escapeHtml(prev.shortName)}</span></a>`
              : `<a href="/" class="pager-link"><span class="pager-dir">← 回到首页</span><span class="pager-title">30 秒日常选茶与 26 名茶图鉴</span></a>`
          }
          ${
            next
              ? `<a href="/${next.slug}/" class="pager-link pager-link-next"><span class="pager-dir">下一阶 →</span><span class="pager-title">第 ${next.step} 阶 · ${escapeHtml(next.shortName)}</span></a>`
              : `<a href="/" class="pager-link pager-link-next"><span class="pager-dir">完成八阶旅程 →</span><span class="pager-title">回到首页挑选今天这杯茶</span></a>`
          }
        </nav>
      </div>
    `;

    const graph = [
      {
        '@type': 'Article',
        headline: ch.title,
        description: ch.teaser,
        inLanguage: 'zh-CN',
        url: `${BASE_URL}/${ch.slug}/`,
        publisher: { '@type': 'Organization', name: '品茶' }
      }
    ];
    if (deep && deep.faqs) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: deep.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }

    const html = renderShell({
      title: `${ch.shortName} · ${ch.title} · 品茶`,
      description: `${ch.teaser} ${ch.trafficBridge}`,
      canonicalPath: `/${ch.slug}/`,
      bodyAttrs: `data-chapter-slug="${ch.slug}"`,
      activeNav: 'chapter',
      contentHtml,
      jsonLd: { '@context': 'https://schema.org', '@graph': graph }
    });

    const outDir = path.join(ROOT, ch.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    urls.push({ loc: `${BASE_URL}/${ch.slug}/`, priority: '0.9' });
  }
  return urls;
}

function buildTeaPages() {
  const urls = [];
  for (let i = 0; i < FAMOUS_TEAS.length; i++) {
    const tea = FAMOUS_TEAS[i];
    const prev = i > 0 ? FAMOUS_TEAS[i - 1] : null;
    const next = i < FAMOUS_TEAS.length - 1 ? FAMOUS_TEAS[i + 1] : null;
    const peers = FAMOUS_TEAS.filter((t) => t.id !== tea.id && (t.category === tea.category || t.region === tea.region)).slice(0, 6);
    const brands = TEA_BRAND_RECS[tea.id] || [];
    const guide = CATEGORY_TEA_GUIDES[tea.category] || CATEGORY_TEA_GUIDES['绿茶'];
    const linkedChapter = EIGHT_CHAPTERS.find((c) => c.slug === guide.chapterSlug) || EIGHT_CHAPTERS[4];

    const chenpiZonesHtml =
      tea.id === 'xinhui-chenpi'
        ? `
        <section class="chapter-section-block">
          <h2>新会陈皮五大一线核心产区风味对照（银洲湖三水融通生态）</h2>
          <div class="table-scroll">
            <table class="authority-table">
              <thead>
                <tr><th>核心村落产区</th><th>核心风土特点</th><th>油胞与香气风味指纹</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>梅江</strong></td><td>一线核心中的核心，盐碱冲积沃土</td><td>油胞最密集饱满，香气霸道层次足，带花蜜果木香或淡梅味，收藏首选</td></tr>
                <tr><td><strong>天马</strong></td><td>毗邻小鸟天堂，生态与产量兼备</td><td>皮薄肉爽、清甜回甘、香气平衡度极佳，日常口粮市场接受度最高</td></tr>
                <tr><td><strong>茶坑</strong></td><td>梁启超故里、非遗炮制传承地</td><td>清雅果香与沉稳药香并重，冲泡后茶汤含香持久</td></tr>
                <tr><td><strong>东甲</strong></td><td>传统贡柑名村，以圈枝柑闻名</td><td>香气浓于天马，偏向纯正冰糖甜、回甘绵长</td></tr>
                <tr><td><strong>西甲</strong></td><td>与东甲隔江相望，纯正果园稀缺</td><td>油胞饱满、香气强劲、长周期陈化潜力大</td></tr>
              </tbody>
            </table>
          </div>
        </section>`
        : '';

    const brandsHtml = brands.length
      ? `
      <section class="chapter-section-block">
        <h2>买「${escapeHtml(tea.name)}」，看准这些牌子的看家王牌</h2>
        <p class="brand-note">没有哪家茶企能把所有茶类都做到第一。以下仅列出业内公认最擅长「${escapeHtml(tea.name)}」的代表老字号与口碑型号，中立参考、无商业广推。</p>
        <div class="brand-rec-grid">
          ${brands
            .map(
              (b) => `
            <article class="brand-rec-card">
              <h3>${escapeHtml(b.brand)}</h3>
              <p class="brand-flagship"><strong>擅长王牌：</strong>${escapeHtml(b.flagship)}</p>
              <p class="brand-strength">${escapeHtml(b.strength)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>`
      : '';

    const contentHtml = `
      <div class="chapter-subnav-bar">
        <div class="container chapter-subnav-inner">
          <a href="/#catalog" class="back-home-link">← 返回 26 款名茶图鉴</a>
          <nav class="chapter-strip" aria-label="快捷切换茶学维度">
            <a href="/geography/">1. 地理</a>
            <a href="/cultivation/">2. 种植</a>
            <a href="/tree/">3. 茶树</a>
            <a href="/leaf/">4. 树叶</a>
            <a href="/tea/">5. 茶叶</a>
            <a href="/culture/">6. 文化</a>
            <a href="/people/">7. 茶人</a>
            <a href="/everyday/">8. 柴米油盐酱醋茶</a>
          </nav>
        </div>
      </div>

      <div class="container chapter-body">
        <div class="tea-page-hero">
          <h1 class="chapter-page-title">${escapeHtml(tea.name)}</h1>
          <p class="result-category">${escapeHtml(tea.category)} · ${escapeHtml(tea.region)} · 执行标准 ${escapeHtml(tea.standard)}</p>
          <p class="chapter-page-teaser">${escapeHtml(tea.flavor)}</p>
          <p class="chapter-bridge-note">${escapeHtml(tea.priceGuide)}</p>
        </div>

        <div class="tea-page-grid">
          <section class="surface-sheet">
            <h2 class="subpage-h2">产地风土与工艺档案</h2>
            <div class="drawer-kv" style="margin-top:1rem;">
              <p><strong>核心地标产区：</strong>${escapeHtml(tea.origin)}</p>
              <p><strong>所属一级茶区：</strong>${escapeHtml(tea.region)}</p>
              <p><strong>当家原料/品种：</strong>${escapeHtml(tea.cultivar)}</p>
              <p><strong>标志加工工艺：</strong>${escapeHtml(tea.craft)}</p>
              <p><strong>冷泡适配度：</strong>${tea.coldBrew ? '极适合矿泉水冷泡（清甜零苦涩）' : '更推荐热泡或煮饮激发香气与厚度'}</p>
            </div>
            <div class="drawer-scores tabular" style="margin-top:1.25rem;">
              <div>
                <div class="metric-label-line" style="color:var(--ink-muted);"><span>鲜爽度</span><span>${tea.scores.fresh}%</span></div>
                <div class="drawer-score-track"><div class="drawer-score-fill" style="width:${tea.scores.fresh}%"></div></div>
              </div>
              <div>
                <div class="metric-label-line" style="color:var(--ink-muted);"><span>香气扬度</span><span>${tea.scores.aroma}%</span></div>
                <div class="drawer-score-track"><div class="drawer-score-fill" style="width:${tea.scores.aroma}%"></div></div>
              </div>
              <div>
                <div class="metric-label-line" style="color:var(--ink-muted);"><span>醇厚耐泡</span><span>${tea.scores.mellow}%</span></div>
                <div class="drawer-score-track"><div class="drawer-score-fill" style="width:${tea.scores.mellow}%"></div></div>
              </div>
              <div>
                <div class="metric-label-line" style="color:var(--ink-muted);"><span>暖胃温和</span><span>${tea.scores.gentle}%</span></div>
                <div class="drawer-score-track"><div class="drawer-score-fill" style="width:${tea.scores.gentle}%"></div></div>
              </div>
            </div>
          </section>

          <section class="surface-sheet">
            <h2 class="subpage-h2">科学冲泡与一键计时</h2>
            <p class="widget-lead" style="margin-bottom:1rem;">自由切换手边器具，直接按量化水温与秒数冲泡。</p>
            <div id="tea-brew-interactive">
              <div class="drawer-brew-panel tabular">
                <p><strong>工夫盖碗泡：</strong>水温 ${escapeHtml(tea.brew.gongfu.temp)}，茶水比 ${escapeHtml(tea.brew.gongfu.ratio)}，${escapeHtml(tea.brew.gongfu.time)}。</p>
                <p style="margin-top:0.5rem;"><strong>马克杯懒人泡：</strong>水温 ${escapeHtml(tea.brew.mug.temp)}，茶水比 ${escapeHtml(tea.brew.mug.ratio)}，${escapeHtml(tea.brew.mug.time)}。</p>
                <p style="margin-top:0.5rem;"><strong>冷泡/冰饮法：</strong>${escapeHtml(tea.brew.cold.temp)}，${escapeHtml(tea.brew.cold.ratio)}，${escapeHtml(tea.brew.cold.time)}。</p>
              </div>
            </div>
            <div style="margin-top:1.35rem; padding-top:1rem; border-top:1px solid var(--hairline);">
              <p style="font-size:var(--text-sm); color:var(--ink-muted);">深入理解这款茶背后的风土与科学原理：</p>
              <a href="/${linkedChapter.slug}/" class="inline-link" style="margin-top:0.5rem;">进入「第 ${linkedChapter.step} 阶 · ${escapeHtml(linkedChapter.shortName)}」深度子网 →</a>
            </div>
          </section>
        </div>

        ${brandsHtml}

        ${chenpiZonesHtml}

        <section class="chapter-section-block">
          <h2>家庭存茶保鲜、水质与搭餐指南</h2>
          <div class="tea-guide-grid">
            <article class="deep-article-card">
              <h3>买回家怎么存不走味</h3>
              <p>${escapeHtml(guide.storage)}</p>
            </article>
            <article class="deep-article-card">
              <h3>水温与水质细节</h3>
              <p>${escapeHtml(guide.waterTip)}</p>
            </article>
            <article class="deep-article-card">
              <h3>饮用时机与搭餐建议</h3>
              <p>${escapeHtml(guide.pairing)}</p>
            </article>
          </div>
        </section>

        <section class="chapter-section-block">
          <h2>同茶类或同产区延伸对照</h2>
          <ul class="subpage-tea-links">
            ${peers
              .map((p) => {
                const pBrands = (TEA_BRAND_RECS[p.id] || []).slice(0, 2).map((b) => b.brand).join(' / ');
                return `<li><a href="/teas/${p.id}/"><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.category)} · ${escapeHtml(p.region)}</span>${pBrands ? `<span class="subpage-brand-hint">口碑品牌：${escapeHtml(pBrands)}</span>` : ''}</a></li>`;
              })
              .join('')}
          </ul>
        </section>

        <nav class="chapter-pager" aria-label="相邻名茶导航">
          ${
            prev
              ? `<a href="/teas/${prev.id}/" class="pager-link"><span class="pager-dir">← 上一款名茶</span><span class="pager-title">${escapeHtml(prev.name)}</span></a>`
              : `<a href="/#catalog" class="pager-link"><span class="pager-dir">← 返回图鉴</span><span class="pager-title">查看全部 26 款中国代表名茶</span></a>`
          }
          ${
            next
              ? `<a href="/teas/${next.id}/" class="pager-link pager-link-next"><span class="pager-dir">下一款名茶 →</span><span class="pager-title">${escapeHtml(next.name)}</span></a>`
              : `<a href="/everyday/" class="pager-link pager-link-next"><span class="pager-dir">回到日常 →</span><span class="pager-title">柴米油盐酱醋茶与家庭口粮清单</span></a>`
          }
        </nav>
      </div>
    `;

    const html = renderShell({
      title: `${tea.name} · 擅长品牌、产地工艺与冲泡指南 · 品茶`,
      description: `${tea.name}（${tea.origin}，${tea.standard}）：${tea.flavor} 含公认擅长品牌王牌型号推荐、存茶与科学冲泡。`,
      canonicalPath: `/teas/${tea.id}/`,
      bodyAttrs: `data-tea-id="${tea.id}"`,
      activeNav: 'catalog',
      contentHtml,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${tea.name}：产地、擅长品牌王牌、工艺与科学冲泡`,
        description: tea.flavor,
        inLanguage: 'zh-CN',
        url: `${BASE_URL}/teas/${tea.id}/`,
        publisher: { '@type': 'Organization', name: '品茶' }
      }
    });

    const outDir = path.join(ROOT, 'teas', tea.id);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    urls.push({ loc: `${BASE_URL}/teas/${tea.id}/`, priority: '0.8' });
  }
  return urls;
}

function buildSitemap(subUrls) {
  const all = [{ loc: `${BASE_URL}/`, priority: '1.0' }, ...subUrls];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf-8');
  return all.length;
}

const chapterUrls = buildChapterPages();
const teaUrls = buildTeaPages();
const total = buildSitemap([...chapterUrls, ...teaUrls]);
console.log(`Generated ${chapterUrls.length} chapter pages + ${teaUrls.length} tea pages. Sitemap total: ${total} URLs.`);

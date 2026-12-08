import {
  TEA_SCENARIOS,
  TEA_FLAVORS,
  TEA_VESSELS,
  TEA_PICKS,
  SIX_TEAS,
  EVERYDAY_CUSTOMS,
  MYTH_BUSTERS,
  EIGHT_CHAPTERS
} from './data.js';

const state = {
  scenario: 'desk',
  flavor: 'floral',
  vessel: 'mug',
  activeTeaId: 'oolong',
  activeCustomId: 'chaoshan',
  activeRegionId: 'jiangnan',
  activeHeritageIdx: 0,
  leafLength: 10.5,
  leafWidth: 4.2,
  timerInterval: null,
  timerRemaining: 0
};

const els = {
  header: document.getElementById('site-header'),
  nav: document.getElementById('site-nav'),
  navToggle: document.getElementById('nav-toggle'),
  homeView: document.getElementById('home-view'),
  chapterView: document.getElementById('chapter-view'),
  scenarioGroup: document.getElementById('scenario-group'),
  flavorGroup: document.getElementById('flavor-group'),
  vesselGroup: document.getElementById('vessel-group'),
  pickerResult: document.getElementById('picker-result'),
  chapterLedger: document.getElementById('chapter-ledger'),
  sixTeaTabs: document.getElementById('six-tea-tabs'),
  fermentationSlider: document.getElementById('fermentation-slider'),
  sliderReadout: document.getElementById('slider-readout'),
  fermentationStage: document.getElementById('fermentation-stage'),
  customsSelector: document.getElementById('customs-selector'),
  customsDetail: document.getElementById('customs-detail'),
  mythList: document.getElementById('myth-list'),
  chapterStrip: document.getElementById('chapter-strip'),
  chapterBody: document.getElementById('chapter-body'),
  footerLinks: document.getElementById('footer-links')
};

function clearTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateHeaderSurface() {
  const isChapter = !els.chapterView.hidden;
  const shouldSolid = isChapter || window.scrollY > 48;
  els.header.classList.toggle('is-solid', shouldSolid);
}

function closeMobileNav() {
  els.nav.classList.remove('is-open');
  els.navToggle.setAttribute('aria-expanded', 'false');
}

/* 1. Daily Tea Picker */
function renderRadioGroup(container, name, items, selectedId, onChange) {
  container.innerHTML = items
    .map(
      (item) => `
      <label class="seg-option">
        <input type="radio" name="${name}" value="${item.id}" ${item.id === selectedId ? 'checked' : ''} />
        <span>${item.label}</span>
      </label>
    `
    )
    .join('');

  container.addEventListener('change', (e) => {
    if (e.target && e.target.name === name) {
      onChange(e.target.value);
    }
  });
}

function selectBestTea() {
  let best = TEA_PICKS[0];
  let bestScore = -1;
  for (const tea of TEA_PICKS) {
    let score = 0;
    if (tea.scenarios.includes(state.scenario)) score += 3;
    if (tea.flavors.includes(state.flavor)) score += 2;
    if (state.vessel === 'bottle' && tea.scenarios.includes('cold')) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = tea;
    }
  }
  return best;
}

function renderPickerResult() {
  clearTimer();
  const tea = selectBestTea();
  const brew = tea.brewByVessel[state.vessel];
  const chapter = EIGHT_CHAPTERS.find((c) => c.slug === tea.chapterSlug) || EIGHT_CHAPTERS[4];
  state.timerRemaining = brew.seconds;

  els.pickerResult.innerHTML = `
    <h3 class="result-title">${tea.name}</h3>
    <p class="result-category">${tea.category} · 日常顺口推荐</p>
    <p class="result-desc">${tea.everydayNote}</p>
    <dl class="brew-specs tabular">
      <div class="brew-spec-item">
        <dt>建议水温</dt>
        <dd>${brew.temp}</dd>
      </div>
      <div class="brew-spec-item">
        <dt>茶水比例</dt>
        <dd>${brew.ratio}</dd>
      </div>
      <div class="brew-spec-item">
        <dt>推荐出汤</dt>
        <dd>${state.vessel === 'bottle' ? '冷藏 4至6 小时' : brew.seconds + ' 秒'}</dd>
      </div>
    </dl>
    <div class="brew-timer-row">
      <span class="timer-text" id="timer-status">${brew.time}</span>
      ${
        state.vessel !== 'bottle'
          ? `<button type="button" class="timer-btn tabular" id="start-timer-btn">开始 ${brew.seconds} 秒泡茶计时</button>`
          : ''
      }
    </div>
    <div class="result-meta">
      <p><strong>透明口粮参考：</strong>${tea.priceGuide}</p>
      <p><strong>避坑提示：</strong>${tea.avoidPitfall}</p>
    </div>
    <a href="#chapter/${chapter.slug}" class="inline-link" data-route="chapter">深入「${chapter.shortName}」权威知识分页 →</a>
  `;

  const timerBtn = document.getElementById('start-timer-btn');
  if (timerBtn) {
    timerBtn.addEventListener('click', () => {
      if (state.timerInterval) {
        clearTimer();
        state.timerRemaining = brew.seconds;
        timerBtn.textContent = `开始 ${brew.seconds} 秒泡茶计时`;
        return;
      }
      state.timerRemaining = brew.seconds;
      timerBtn.textContent = `倒计时 ${state.timerRemaining} 秒（点击重置）`;
      state.timerInterval = setInterval(() => {
        state.timerRemaining -= 1;
        if (state.timerRemaining <= 0) {
          clearTimer();
          timerBtn.textContent = '时间到，可以出汤饮用（重新计时）';
          return;
        }
        timerBtn.textContent = `倒计时 ${state.timerRemaining} 秒（点击重置）`;
      }, 1000);
    });
  }
}

/* 2. Eight-Stage Ledger */
function renderChapterLedger() {
  els.chapterLedger.innerHTML = EIGHT_CHAPTERS.map(
    (ch) => `
    <li class="chapter-item">
      <a href="#chapter/${ch.slug}" class="chapter-link" data-route="chapter">
        <span class="chapter-step-num tabular">第${ch.step}阶</span>
        <div>
          <h3 class="chapter-item-name">${ch.shortName} · ${ch.title}</h3>
          <p class="chapter-item-teaser">${ch.teaser}</p>
          <p class="chapter-item-metric tabular">${ch.heroMetric}</p>
        </div>
        <span class="chapter-arrow" aria-hidden="true">→</span>
      </a>
    </li>
  `
  ).join('');
}

/* 3. Six Teas Fermentation Studio */
function findTeaBySlider(val) {
  let closest = SIX_TEAS[0];
  let minDiff = Infinity;
  for (const t of SIX_TEAS) {
    const diff = Math.abs(t.sliderValue - val);
    if (diff < minDiff) {
      minDiff = diff;
      closest = t;
    }
  }
  return closest;
}

function renderSixTeaTabs() {
  els.sixTeaTabs.innerHTML = SIX_TEAS.map(
    (t) => `
    <button type="button" class="tea-tab" role="tab" aria-selected="${t.id === state.activeTeaId}" data-tea-id="${t.id}">
      ${t.name}
    </button>
  `
  ).join('');
}

function renderSixTeaStage() {
  const tea = SIX_TEAS.find((t) => t.id === state.activeTeaId) || SIX_TEAS[0];
  els.sliderReadout.textContent = tea.fermentationLabel;
  renderSixTeaTabs();

  const stepsHtml = tea.process
    .map(
      (step, idx) =>
        `<span>${step}${idx < tea.process.length - 1 ? '<span class="process-step-arrow" aria-hidden="true">→</span>' : ''}</span>`
    )
    .join('');

  els.fermentationStage.innerHTML = `
    <div class="cup-visual-wrap">
      <div class="porcelain-cup">
        <div class="tea-liquor" style="background: radial-gradient(circle at 38% 34%, ${tea.liquorStart} 0%, ${tea.liquorEnd} 100%);"></div>
      </div>
      <p class="cup-caption">标准茶汤色泽：${tea.liquorName}</p>
    </div>
    <div class="fermentation-info">
      <h3>${tea.name}（${tea.fermentationLabel}）</h3>
      <p class="fermentation-mech">${tea.mechanism}</p>
      <div class="process-line">${stepsHtml}</div>
      <div class="tea-metrics-grid tabular">
        <div class="metric-row">
          <div class="metric-label-line"><span>鲜爽度</span><span>${tea.metrics.fresh}%</span></div>
          <div class="metric-bar-track"><div class="metric-bar-fill" style="width:${tea.metrics.fresh}%"></div></div>
        </div>
        <div class="metric-row">
          <div class="metric-label-line"><span>花果香扬度</span><span>${tea.metrics.floral}%</span></div>
          <div class="metric-bar-track"><div class="metric-bar-fill" style="width:${tea.metrics.floral}%"></div></div>
        </div>
        <div class="metric-row">
          <div class="metric-label-line"><span>醇厚甜润度</span><span>${tea.metrics.mellow}%</span></div>
          <div class="metric-bar-track"><div class="metric-bar-fill" style="width:${tea.metrics.mellow}%"></div></div>
        </div>
        <div class="metric-row">
          <div class="metric-label-line"><span>暖胃温和度</span><span>${tea.metrics.gentle}%</span></div>
          <div class="metric-bar-track"><div class="metric-bar-fill" style="width:${tea.metrics.gentle}%"></div></div>
        </div>
      </div>
      <p class="ctma-strip tabular">
        <strong>2025 CTMA 盘面：</strong>全国干毛茶产量占比 <strong>${tea.prodShare}</strong>，传统茶国内内销量 <strong>${tea.salesVolume}</strong>（占比 ${tea.salesShare}）。代表名茶：${tea.representatives}。
      </p>
      <a href="#chapter/tea" class="inline-link inline-link-dark" data-route="chapter">查看 GB/T 30766 茶叶分类与审评权威分页 →</a>
    </div>
  `;
}

/* 4. Everyday Customs */
function renderCustoms() {
  els.customsSelector.innerHTML = EVERYDAY_CUSTOMS.map(
    (item) => `
    <button type="button" class="custom-tab" role="tab" aria-selected="${item.id === state.activeCustomId}" data-custom-id="${item.id}">
      ${item.title}
    </button>
  `
  ).join('');

  const current = EVERYDAY_CUSTOMS.find((c) => c.id === state.activeCustomId) || EVERYDAY_CUSTOMS[0];
  els.customsDetail.innerHTML = `
    <h3 class="customs-title">${current.title}：${current.nickname}</h3>
    <p class="customs-region">${current.region}</p>
    <p class="customs-vessel">核心器物与风味：${current.vessel}</p>
    <p class="customs-body">${current.wisdom}</p>
    <p class="customs-tip"><strong>在家低门槛复刻：</strong>${current.homeTip}</p>
    <a href="#chapter/everyday" class="inline-link" data-route="chapter">打开「柴米油盐酱醋茶」完整口粮分页 →</a>
  `;
}

/* 5. Myths Accordion */
function renderMyths() {
  els.mythList.innerHTML = MYTH_BUSTERS.map(
    (item, index) => `
    <details class="accordion-item" ${index === 0 ? 'open' : ''}>
      <summary>
        <span>${item.q}</span>
        <span class="accordion-plus" aria-hidden="true">+</span>
      </summary>
      <p>${item.a}</p>
    </details>
  `
  ).join('');
}

/* 6. Dedicated 8-Stage Knowledge Subpages */
function renderRegionsWidget(chapter) {
  const region = chapter.regionsData.find((r) => r.id === state.activeRegionId) || chapter.regionsData[2];
  const colorMap = {
    jiangbei: state.activeRegionId === 'jiangbei' ? '#A95718' : '#7D9687',
    jiangnan: state.activeRegionId === 'jiangnan' ? '#A95718' : '#4C735C',
    southwest: state.activeRegionId === 'southwest' ? '#A95718' : '#2E5640',
    south: state.activeRegionId === 'south' ? '#A95718' : '#618970'
  };

  return `
    <section class="knowledge-widget" aria-label="中国四大茶区风土交互图">
      <h2>中国四大茶区风土交互图</h2>
      <div class="region-explorer">
        <svg class="china-tea-svg" viewBox="0 0 460 300" role="img" aria-label="中国四大一级茶区地理分布示意图">
          <rect x="0" y="0" width="460" height="300" rx="4" fill="#F6F8F6" />
          <path class="region-shape" data-region-pick="jiangbei" d="M185,48 L360,42 L392,98 L215,112 Z" fill="${colorMap.jiangbei}" />
          <path class="region-shape" data-region-pick="jiangnan" d="M210,118 L392,106 L372,192 L222,195 Z" fill="${colorMap.jiangnan}" />
          <path class="region-shape" data-region-pick="southwest" d="M56,115 L204,118 L214,236 L86,246 L48,182 Z" fill="${colorMap.southwest}" />
          <path class="region-shape" data-region-pick="south" d="M222,202 L370,198 L344,264 L212,262 Z" fill="${colorMap.south}" />
          <text x="278" y="84" fill="#FFFFFF" font-size="14" font-weight="600" text-anchor="middle" pointer-events="none">江北茶区</text>
          <text x="304" y="158" fill="#FFFFFF" font-size="14" font-weight="600" text-anchor="middle" pointer-events="none">江南茶区</text>
          <text x="132" y="185" fill="#FFFFFF" font-size="14" font-weight="600" text-anchor="middle" pointer-events="none">西南茶区</text>
          <text x="288" y="236" fill="#FFFFFF" font-size="14" font-weight="600" text-anchor="middle" pointer-events="none">华南茶区</text>
        </svg>
        <div>
          <div class="region-tabs" role="tablist" aria-label="切换四大茶区">
            ${chapter.regionsData
              .map(
                (r) =>
                  `<button type="button" class="region-tab" role="tab" aria-selected="${r.id === region.id}" data-region-pick="${r.id}">${r.name}</button>`
              )
              .join('')}
          </div>
          <div class="region-detail-box">
            <p><strong>涵盖省区：</strong>${region.provinces}</p>
            <p><strong>气候与土壤：</strong>${region.climate}</p>
            <p><strong>主力茶树：</strong>${region.treeType}</p>
            <p><strong>代表名茶：</strong>${region.teas}</p>
            <p><strong>风味指纹：</strong>${region.flavorNote}</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function classifyLeafArea(area) {
  if (area >= 60) return { label: '特大叶种', desc: '常见于云南原始野生或古乔木茶树，茶多酚浓厚，极适制普洱茶与浓强红茶。' };
  if (area >= 40) return { label: '大叶种', desc: '主产西南与华南热带/亚热带产区，耐泡度高、汤感饱满厚重。' };
  if (area >= 20) return { label: '中叶种', desc: '全国分布最广的均衡叶型，兼顾高香与甜醇，常见于白茶、乌龙与工夫红茶。' };
  return { label: '小叶种', desc: '多为江南与江北抗寒灌木茶树，氨基酸相对丰富，极适制鲜爽名优绿茶。' };
}

function renderLeafCalcWidget() {
  const area = Number((state.leafLength * state.leafWidth * 0.7).toFixed(1));
  const grade = classifyLeafArea(area);
  return `
    <section class="knowledge-widget" aria-label="茶树叶面积定量计算器">
      <h2>叶片大小国标公式计算器（叶长 × 叶宽 × 0.7）</h2>
      <div class="leaf-calc-grid">
        <div class="leaf-calc-inputs">
          <div class="calc-slider-row">
            <label for="leaf-len"><span>成熟真叶长度（不含叶柄与叶尖）</span><span class="tabular" id="leaf-len-val">${state.leafLength.toFixed(1)} cm</span></label>
            <input type="range" id="leaf-len" min="4" max="22" step="0.5" value="${state.leafLength}" />
          </div>
          <div class="calc-slider-row">
            <label for="leaf-wid"><span>叶片最宽处宽度</span><span class="tabular" id="leaf-wid-val">${state.leafWidth.toFixed(1)} cm</span></label>
            <input type="range" id="leaf-wid" min="1.5" max="9" step="0.2" value="${state.leafWidth}" />
          </div>
        </div>
        <div class="leaf-calc-output" id="leaf-calc-output">
          <p class="leaf-calc-value tabular">${area} cm² · ${grade.label}</p>
          <p>${grade.desc}</p>
        </div>
      </div>
    </section>
  `;
}

function renderHeritageWidget(chapter) {
  const group = chapter.heritageGroups[state.activeHeritageIdx] || chapter.heritageGroups[0];
  return `
    <section class="knowledge-widget" aria-label="UNESCO 人类非遗项目检视">
      <h2>UNESCO 人类非遗 44 项核心代表名录检视</h2>
      <div class="heritage-tabs" role="tablist" aria-label="非遗类目筛选">
        ${chapter.heritageGroups
          .map(
            (g, i) =>
              `<button type="button" class="region-tab" role="tab" aria-selected="${i === state.activeHeritageIdx}" data-heritage-idx="${i}">${g.category}</button>`
          )
          .join('')}
      </div>
      <ul class="heritage-list">
        ${group.items.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </section>
  `;
}

function renderChapterPage(slug) {
  const idx = EIGHT_CHAPTERS.findIndex((c) => c.slug === slug);
  const chapter = EIGHT_CHAPTERS[idx >= 0 ? idx : 0];
  const prevChapter = idx > 0 ? EIGHT_CHAPTERS[idx - 1] : null;
  const nextChapter = idx < EIGHT_CHAPTERS.length - 1 ? EIGHT_CHAPTERS[idx + 1] : null;

  els.chapterStrip.innerHTML = EIGHT_CHAPTERS.map(
    (c) =>
      `<a href="#chapter/${c.slug}" class="${c.slug === chapter.slug ? 'is-current' : ''}" data-route="chapter">${c.step}. ${c.shortName}</a>`
  ).join('');

  let interactiveHtml = '';
  if (chapter.interactiveType === 'regions') interactiveHtml = renderRegionsWidget(chapter);
  if (chapter.interactiveType === 'leaf-calc') interactiveHtml = renderLeafCalcWidget();
  if (chapter.interactiveType === 'heritage') interactiveHtml = renderHeritageWidget(chapter);

  els.chapterBody.innerHTML = `
    <div class="chapter-hero-grid">
      <div>
        <h1 class="chapter-page-title">${chapter.title}</h1>
        <p class="result-category tabular">第 ${chapter.step} 阶（共 8 阶）· ${chapter.shortName}权威分页</p>
        <p class="chapter-page-teaser">${chapter.teaser}</p>
        <p class="chapter-bridge-note">${chapter.trafficBridge}</p>
        <p class="chapter-metric-line tabular">${chapter.heroMetric}</p>
      </div>
      <figure>
        <div class="editorial-frame">
          <img src="${chapter.image}" alt="${chapter.title}" />
        </div>
        <figcaption class="chapter-figure-caption">${chapter.imageCaption}</figcaption>
      </figure>
    </div>

    ${interactiveHtml}

    <section class="chapter-section-block">
      <h2>${chapter.factsTable.caption}</h2>
      <div class="table-scroll">
        <table class="authority-table tabular">
          <thead>
            <tr>${chapter.factsTable.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${chapter.factsTable.rows
              .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
              .join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="chapter-section-block">
      <h2>权威溯源与深度要点</h2>
      <ul class="authority-notes-list">
        ${chapter.authorityNotes.map((note) => `<li>${note}</li>`).join('')}
      </ul>
    </section>

    <nav class="chapter-pager" aria-label="相邻章节导航">
      ${
        prevChapter
          ? `<a href="#chapter/${prevChapter.slug}" class="pager-link" data-route="chapter">
              <span class="pager-dir">← 上一阶</span>
              <span class="pager-title">第 ${prevChapter.step} 阶 · ${prevChapter.shortName}</span>
            </a>`
          : `<a href="#home" class="pager-link" data-route="home">
              <span class="pager-dir">← 回到首页</span>
              <span class="pager-title">30 秒日常选茶入口</span>
            </a>`
      }
      ${
        nextChapter
          ? `<a href="#chapter/${nextChapter.slug}" class="pager-link pager-link-next" data-route="chapter">
              <span class="pager-dir">下一阶 →</span>
              <span class="pager-title">第 ${nextChapter.step} 阶 · ${nextChapter.shortName}</span>
            </a>`
          : `<a href="#home" class="pager-link pager-link-next" data-route="home">
              <span class="pager-dir">完成八阶旅程 →</span>
              <span class="pager-title">回到首页挑选今天这杯茶</span>
            </a>`
      }
    </nav>
  `;

  bindChapterInteractions(chapter);
}

function bindChapterInteractions(chapter) {
  if (chapter.interactiveType === 'regions') {
    els.chapterBody.querySelectorAll('[data-region-pick]').forEach((node) => {
      node.addEventListener('click', () => {
        state.activeRegionId = node.getAttribute('data-region-pick');
        renderChapterPage(chapter.slug);
      });
    });
  }

  if (chapter.interactiveType === 'leaf-calc') {
    const lenInput = document.getElementById('leaf-len');
    const widInput = document.getElementById('leaf-wid');
    const lenVal = document.getElementById('leaf-len-val');
    const widVal = document.getElementById('leaf-wid-val');
    const output = document.getElementById('leaf-calc-output');

    const updateCalc = () => {
      state.leafLength = parseFloat(lenInput.value);
      state.leafWidth = parseFloat(widInput.value);
      lenVal.textContent = `${state.leafLength.toFixed(1)} cm`;
      widVal.textContent = `${state.leafWidth.toFixed(1)} cm`;
      const area = Number((state.leafLength * state.leafWidth * 0.7).toFixed(1));
      const grade = classifyLeafArea(area);
      output.innerHTML = `<p class="leaf-calc-value tabular">${area} cm² · ${grade.label}</p><p>${grade.desc}</p>`;
    };

    lenInput.addEventListener('input', updateCalc);
    widInput.addEventListener('input', updateCalc);
  }

  if (chapter.interactiveType === 'heritage') {
    els.chapterBody.querySelectorAll('[data-heritage-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeHeritageIdx = Number(btn.getAttribute('data-heritage-idx'));
        renderChapterPage(chapter.slug);
      });
    });
  }
}

/* Routing */
function syncRoute() {
  const hash = window.location.hash || '#home';
  closeMobileNav();

  if (hash.startsWith('#chapter/')) {
    const slug = hash.replace('#chapter/', '').trim();
    els.homeView.hidden = true;
    els.chapterView.hidden = false;
    renderChapterPage(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  } else {
    els.chapterView.hidden = true;
    els.homeView.hidden = false;
    const sectionId = hash.replace('#', '');
    if (sectionId && sectionId !== 'home') {
      const target = document.getElementById(sectionId);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }));
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  els.nav.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href');
    const active = hash.startsWith('#chapter/')
      ? href === '#chapter/geography'
      : href === hash;
    a.classList.toggle('is-active', active);
  });

  updateHeaderSurface();
}

function init() {
  renderRadioGroup(els.scenarioGroup, 'scenario', TEA_SCENARIOS, state.scenario, (val) => {
    state.scenario = val;
    renderPickerResult();
  });
  renderRadioGroup(els.flavorGroup, 'flavor', TEA_FLAVORS, state.flavor, (val) => {
    state.flavor = val;
    renderPickerResult();
  });
  renderRadioGroup(els.vesselGroup, 'vessel', TEA_VESSELS, state.vessel, (val) => {
    state.vessel = val;
    renderPickerResult();
  });
  renderPickerResult();
  renderChapterLedger();
  renderSixTeaStage();
  renderCustoms();
  renderMyths();

  els.footerLinks.innerHTML = EIGHT_CHAPTERS.map(
    (c) => `<a href="#chapter/${c.slug}">${c.step}. ${c.shortName}</a>`
  ).join('');

  els.sixTeaTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tea-id]');
    if (!btn) return;
    state.activeTeaId = btn.getAttribute('data-tea-id');
    const found = SIX_TEAS.find((t) => t.id === state.activeTeaId);
    if (found) els.fermentationSlider.value = found.sliderValue;
    renderSixTeaStage();
  });

  els.fermentationSlider.addEventListener('input', (e) => {
    const tea = findTeaBySlider(Number(e.target.value));
    if (tea.id !== state.activeTeaId) {
      state.activeTeaId = tea.id;
      renderSixTeaStage();
    }
  });

  els.customsSelector.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-custom-id]');
    if (!btn) return;
    state.activeCustomId = btn.getAttribute('data-custom-id');
    renderCustoms();
  });

  els.navToggle.addEventListener('click', () => {
    const open = els.nav.classList.toggle('is-open');
    els.navToggle.setAttribute('aria-expanded', String(open));
  });

  window.addEventListener('scroll', updateHeaderSurface, { passive: true });
  window.addEventListener('hashchange', syncRoute);
  syncRoute();
}

init();

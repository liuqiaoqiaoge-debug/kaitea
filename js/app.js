import {
  TEA_SCENARIOS,
  TEA_FLAVORS,
  TEA_VESSELS,
  TEA_PICKS,
  SIX_TEAS,
  EVERYDAY_CUSTOMS,
  MYTH_BUSTERS,
  CULTIVAR_PROFILES,
  SPRING_HARVEST_WAVES,
  WATER_VESSEL_MATRIX,
  BUDGET_PLANS,
  EIGHT_CHAPTERS
} from './data.js';
import {
  FAMOUS_TEAS,
  UNESCO_44_ITEMS,
  SOLAR_TERMS_TEA
} from './catalog-data.js';
import { TEA_BRAND_RECS } from './chapter-deep-content.js';

function detectCurrentSolarTermId() {
  const month = new Date().getMonth() + 1;
  const day = new Date().getDate();
  if (month === 2) return 'lichun';
  if (month === 3) return 'jingzhe';
  if (month === 4) return day < 18 ? 'qingming' : 'guyu';
  if (month === 5) return day < 18 ? 'lixia' : 'xiaoman';
  if (month === 6 || month === 7) return 'xiaoshu';
  if (month === 8) return 'liqiu';
  if (month === 9) return 'bailu';
  if (month === 10) return 'hanlu';
  if (month === 11) return 'lidong';
  return 'daxue';
}

const state = {
  scenario: 'desk',
  flavor: 'floral',
  vessel: 'mug',
  solarTermId: detectCurrentSolarTermId(),
  catalogCat: '全部',
  catalogRegion: 'all',
  catalogColdOnly: false,
  catalogQuery: '',
  drawerTeaId: null,
  drawerBrewMode: 'gongfu',
  activeTeaId: 'oolong',
  activeCustomId: 'chaoshan',
  activeRegionId: 'jiangnan',
  activeWaveId: 'wave2',
  activeHeritageGroup: '全部',
  activeHeritageProvince: '全部',
  activeWaterId: 'spring',
  activeWaterTeaId: 'delicate',
  activeBudget: '200',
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
  solarTodayHint: document.getElementById('solar-today-hint'),
  solarTabs: document.getElementById('solar-tabs'),
  solarDetail: document.getElementById('solar-detail'),
  catalogSearch: document.getElementById('catalog-search'),
  catalogCatTabs: document.getElementById('catalog-cat-tabs'),
  catalogRegionSelect: document.getElementById('catalog-region-select'),
  catalogColdOnly: document.getElementById('catalog-cold-only'),
  catalogCount: document.getElementById('catalog-count'),
  catalogGrid: document.getElementById('catalog-grid'),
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
  footerLinks: document.getElementById('footer-links'),
  drawerBackdrop: document.getElementById('tea-drawer-backdrop'),
  drawerClose: document.getElementById('drawer-close'),
  drawerBody: document.getElementById('tea-drawer-body')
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

function bindCountdown(btnId, seconds) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (state.timerInterval) {
      clearTimer();
      state.timerRemaining = seconds;
      btn.textContent = `开始 ${seconds} 秒泡茶计时`;
      return;
    }
    state.timerRemaining = seconds;
    btn.textContent = `倒计时 ${state.timerRemaining} 秒（点击重置）`;
    state.timerInterval = setInterval(() => {
      state.timerRemaining -= 1;
      if (state.timerRemaining <= 0) {
        clearTimer();
        btn.textContent = '时间到，可以出汤饮用（重新计时）';
        return;
      }
      btn.textContent = `倒计时 ${state.timerRemaining} 秒（点击重置）`;
    }, 1000);
  });
}

function renderPickerResult() {
  clearTimer();
  const tea = selectBestTea();
  const brew = tea.brewByVessel[state.vessel];
  const chapter = EIGHT_CHAPTERS.find((c) => c.slug === tea.chapterSlug) || EIGHT_CHAPTERS[4];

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
      <span class="timer-text">${brew.time}</span>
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
    <div class="result-links-row">
      <a href="/teas/${tea.famousTeaId}/" class="inline-link">打开这款名茶独立子页 →</a>
      <a href="/${chapter.slug}/" class="inline-link">深入「${chapter.shortName}」维度子页 →</a>
    </div>
  `;

  bindCountdown('start-timer-btn', brew.seconds);
  const openBtn = els.pickerResult.querySelector('[data-open-tea]');
  if (openBtn) {
    openBtn.addEventListener('click', () => openTeaDrawer(openBtn.getAttribute('data-open-tea')));
  }
}

/* 1b. Solar Terms Strip */
function renderSolarTerms() {
  const currentAuto = SOLAR_TERMS_TEA.find((s) => s.id === detectCurrentSolarTermId());
  if (currentAuto) {
    els.solarTodayHint.textContent = `当前时令建议：${currentAuto.name}（${currentAuto.season} · ${currentAuto.range}）`;
  }

  els.solarTabs.innerHTML = SOLAR_TERMS_TEA.map(
    (term) => `
    <button type="button" class="solar-tab" role="tab" aria-selected="${term.id === state.solarTermId}" data-solar-id="${term.id}">
      ${term.name}
    </button>
  `
  ).join('');

  const active = SOLAR_TERMS_TEA.find((s) => s.id === state.solarTermId) || SOLAR_TERMS_TEA[0];
  els.solarDetail.innerHTML = `
    <dl class="solar-detail-col">
      <dt>${active.name} · 茶园农时（${active.range}）</dt>
      <dd>${active.farmNote}</dd>
    </dl>
    <dl class="solar-detail-col">
      <dt>当季顺口茶单</dt>
      <dd><strong>${active.pickTea}</strong></dd>
    </dl>
    <dl class="solar-detail-col">
      <dt>居家日常饮法</dt>
      <dd>${active.drinkTip}</dd>
    </dl>
  `;
}

/* 2. 24 Famous Teas Catalog & Drawer */
const CATALOG_CATS = ['全部', '绿茶', '白茶', '黄茶', '乌龙茶（青茶）', '红茶', '黑茶', '再加工花茶', '新会陈皮'];

function renderCatalog() {
  els.catalogCatTabs.innerHTML = CATALOG_CATS.map(
    (cat) => `
    <button type="button" class="filter-tab" role="tab" aria-selected="${cat === state.catalogCat}" data-cat="${cat}">
      ${cat}
    </button>
  `
  ).join('');

  const q = state.catalogQuery.trim().toLowerCase();
  const filtered = FAMOUS_TEAS.filter((t) => {
    if (state.catalogCat !== '全部' && t.category !== state.catalogCat) return false;
    if (state.catalogRegion !== 'all' && t.region !== state.catalogRegion) return false;
    if (state.catalogColdOnly && !t.coldBrew) return false;
    if (q) {
      const brandStr = (TEA_BRAND_RECS[t.id] || []).map((b) => `${b.brand} ${b.flagship}`).join(' ');
      const hay = `${t.name} ${t.category} ${t.region} ${t.origin} ${t.cultivar} ${t.craft} ${t.flavor} ${t.standard} ${brandStr} ${t.coldBrew ? '冷泡' : ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  els.catalogCount.textContent = `当前显示 ${filtered.length} / ${FAMOUS_TEAS.length} 款代表名茶`;

  if (!filtered.length) {
    els.catalogGrid.innerHTML = `<li class="catalog-empty">没有匹配的名茶，试试清空关键词或切换全部茶类。</li>`;
    return;
  }

  els.catalogGrid.innerHTML = filtered
    .map((tea) => {
      const brandNames = (TEA_BRAND_RECS[tea.id] || []).slice(0, 2).map((b) => b.brand).join(' · ');
      return `
    <li>
      <div class="tea-card">
        <button type="button" class="tea-card-main" data-open-tea="${tea.id}">
          <h3 class="tea-card-name">${tea.name}</h3>
          <p class="tea-card-meta">${tea.category} · ${tea.region} · ${tea.standard}</p>
          <p class="tea-card-flavor">${tea.flavor}</p>
          ${brandNames ? `<p class="tea-card-brands">口碑擅长：${brandNames}</p>` : ''}
        </button>
        <div class="tea-card-foot tabular">
          <span>${tea.brew.gongfu.temp} · ${tea.coldBrew ? '支持冷泡' : '推荐热泡'}</span>
          <a href="/teas/${tea.id}/" class="tea-card-more">进入子页 →</a>
        </div>
      </div>
    </li>
  `;
    })
    .join('');
}

function openTeaDrawer(teaId) {
  const tea = FAMOUS_TEAS.find((t) => t.id === teaId);
  if (!tea) return;
  state.drawerTeaId = teaId;
  state.drawerBrewMode = 'gongfu';
  els.drawerBackdrop.hidden = false;
  document.body.classList.add('drawer-open');
  renderTeaDrawer();
}

function closeTeaDrawer() {
  clearTimer();
  els.drawerBackdrop.hidden = true;
  document.body.classList.remove('drawer-open');
  state.drawerTeaId = null;
}

function renderTeaDrawer() {
  clearTimer();
  const tea = FAMOUS_TEAS.find((t) => t.id === state.drawerTeaId);
  if (!tea) return;
  const modeMap = { gongfu: '工夫盖碗泡', mug: '马克杯懒人泡', cold: '矿泉水冷泡' };
  const activeBrew = tea.brew[state.drawerBrewMode];
  const brands = TEA_BRAND_RECS[tea.id] || [];
  const drawerBrandsHtml = brands.length
    ? `
    <div class="drawer-brands">
      <p class="drawer-brands-title">公认擅长品牌与王牌参考（中立无广）</p>
      <ul>
        ${brands.map((b) => `<li><strong>${b.brand}（${b.flagship}）：</strong>${b.strength}</li>`).join('')}
      </ul>
    </div>`
    : '';

  els.drawerBody.innerHTML = `
    <div>
      <h2 class="drawer-title" id="drawer-tea-title">${tea.name}</h2>
      <p class="result-category">${tea.category} · ${tea.region} · ${tea.standard}</p>
    </div>

    <div class="drawer-kv">
      <p><strong>核心地标产区：</strong>${tea.origin}</p>
      <p><strong>当家原料/品种：</strong>${tea.cultivar}</p>
      <p><strong>标志制茶工艺：</strong>${tea.craft}</p>
      <p><strong>感官风味画像：</strong>${tea.flavor}</p>
      <p><strong>透明口粮参考：</strong>${tea.priceGuide}</p>
    </div>

    ${drawerBrandsHtml}

    <div>
      <div class="drawer-brew-tabs" role="tablist" aria-label="切换冲泡方式">
        ${Object.entries(modeMap)
          .map(
            ([k, label]) =>
              `<button type="button" class="region-tab" role="tab" aria-selected="${k === state.drawerBrewMode}" data-brew-mode="${k}">${label}</button>`
          )
          .join('')}
      </div>
      <div class="drawer-brew-panel tabular" style="margin-top:0.85rem;">
        <p><strong>水温：</strong>${activeBrew.temp}　<strong>茶水比：</strong>${activeBrew.ratio}</p>
        <p style="margin-top:0.4rem;"><strong>实操要点：</strong>${activeBrew.time}</p>
        ${
          state.drawerBrewMode !== 'cold'
            ? `<button type="button" class="timer-btn tabular" id="drawer-timer-btn" style="margin-top:0.75rem;">开始 ${tea.seconds} 秒泡茶计时</button>`
            : ''
        }
      </div>
    </div>

    <div class="drawer-scores tabular">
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

    <a href="/teas/${tea.id}/" class="btn-primary" style="margin-top:0.5rem;">打开「${tea.name}」独立子页面 →</a>
  `;

  els.drawerBody.querySelectorAll('[data-brew-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.drawerBrewMode = btn.getAttribute('data-brew-mode');
      renderTeaDrawer();
    });
  });

  bindCountdown('drawer-timer-btn', tea.seconds);
}

/* 3. Eight-Stage Ledger */
function renderChapterLedger() {
  els.chapterLedger.innerHTML = EIGHT_CHAPTERS.map(
    (ch) => `
    <li class="chapter-item">
      <a href="/${ch.slug}/" class="chapter-link">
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

/* 4. Six Teas Fermentation Studio */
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
      <a href="/tea/" class="inline-link inline-link-dark">进入「茶叶与国标审评」子页 →</a>
    </div>
  `;
}

/* 5. Everyday Customs */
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
    <a href="/everyday/" class="inline-link" style="margin-top:1.25rem;">进入「柴米油盐酱醋茶」完整子页 →</a>
  `;
}

/* 6. Myths Accordion */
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

/* 7. Dedicated 8-Stage Knowledge Subpages */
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

function renderHarvestTimelineWidget() {
  const wave = SPRING_HARVEST_WAVES.find((w) => w.id === state.activeWaveId) || SPRING_HARVEST_WAVES[1];
  return `
    <section class="knowledge-widget" aria-label="全国春茶三波开采时间轴">
      <h2>全国春茶三波开采时间线（实测纠偏版）</h2>
      <p class="widget-lead">${wave.solarTerms}：${wave.summary}</p>
      <div class="wave-tabs" role="tablist" aria-label="切换春茶波次">
        ${SPRING_HARVEST_WAVES.map(
          (w) =>
            `<button type="button" class="region-tab" role="tab" aria-selected="${w.id === wave.id}" data-wave-id="${w.id}">${w.label}</button>`
        ).join('')}
      </div>
      <div class="wave-grid">
        ${wave.zones
          .map(
            (z) => `
          <div class="wave-item">
            <h3>${z.place} · ${z.tea}</h3>
            <p class="wave-time tabular">${z.time}</p>
            <p>${z.note}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderCultivarShowcase() {
  return `
    <section class="knowledge-widget" aria-label="六大当家茶树良种档案">
      <h2>六大当家茶树良种基因档案</h2>
      <p class="widget-lead">如同认识葡萄酒的赤霞珠与霞多丽，看懂这 6 个核心茶树基因，便能读懂半壁中国名茶。</p>
      <div class="cultivar-grid">
        ${CULTIVAR_PROFILES.map(
          (c) => `
          <article class="cultivar-card">
            <h3>${c.name}</h3>
            <p class="wave-time">${c.treeType} · ${c.leafGrade}</p>
            <p><strong>产地与来源：</strong>${c.origin}</p>
            <p><strong>代表名茶：</strong>${c.bestFor}</p>
            <p>${c.note}</p>
          </article>
        `
        ).join('')}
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

function renderHeritageWidget() {
  const groups = ['全部', '5 项相关茶俗', '绿茶技艺', '红茶技艺', '乌龙茶技艺', '白茶与黄茶技艺', '黑茶与普洱技艺', '花茶与其他技艺'];
  const provinces = ['全部', '浙江', '福建', '云南', '安徽', '江苏', '江西', '湖南', '湖北', '北京', '四川', '广西', '河南', '陕西', '贵州', '广东'];
  const items = UNESCO_44_ITEMS.filter((item) => {
    if (state.activeHeritageGroup !== '全部' && item.group !== state.activeHeritageGroup) return false;
    if (state.activeHeritageProvince !== '全部' && item.province !== state.activeHeritageProvince) return false;
    return true;
  });

  return `
    <section class="knowledge-widget" aria-label="UNESCO 44项人类非遗完整官方名录">
      <h2>UNESCO 2022 人类非遗全部 44 项官方名录（逐条核验）</h2>
      <p class="widget-lead">严格依据中国非物质文化遗产网（ihchina.cn）核实收录：39 项传统制茶及相关制作技艺 + 5 项相关习俗，覆盖全国 15 省区市。</p>
      <div class="heritage-controls">
        <div class="filter-bar" role="tablist" aria-label="按非遗类目筛选">
          ${groups
            .map(
              (g) =>
                `<button type="button" class="filter-tab" role="tab" aria-selected="${g === state.activeHeritageGroup}" data-heritage-group="${g}">${g}</button>`
            )
            .join('')}
        </div>
        <div class="filter-subrow">
          <label class="select-inline">
            <span>按所属省区市</span>
            <select id="heritage-province-select" aria-label="按所属省区市筛选">
              ${provinces
                .map((p) => `<option value="${p}" ${p === state.activeHeritageProvince ? 'selected' : ''}>${p === '全部' ? '全部 15 个省区市' : p}</option>`)
                .join('')}
            </select>
          </label>
          <p class="catalog-count tabular">共匹配 ${items.length} / 44 项</p>
        </div>
      </div>
      <ul class="heritage-list tabular">
        ${items
          .map(
            (item) => `
          <li>
            <span>${item.id}. ${item.name}</span>
            <span class="heritage-meta">${item.province} · ${item.year}</span>
          </li>
        `
          )
          .join('')}
      </ul>
    </section>
  `;
}

function renderWaterVesselWidget() {
  const key = `${state.activeWaterId}|${state.activeWaterTeaId}`;
  const res = WATER_VESSEL_MATRIX.advice[key];
  return `
    <section class="knowledge-widget" aria-label="泡茶水质与茶具科学速配">
      <h2>中茶所水质“三低原则”与茶具速配</h2>
      <p class="widget-lead">选定你家的日常水源和准备泡的茶，看看怎样搭配才不会把好茶泡暗泡涩。</p>
      <div class="water-grid">
        <fieldset class="control-group">
          <legend>你家的泡茶水源</legend>
          <div class="segmented-grid" style="grid-template-columns:1fr;">
            ${WATER_VESSEL_MATRIX.waterTypes
              .map(
                (w) => `
              <label class="seg-option">
                <input type="radio" name="water-type" value="${w.id}" ${w.id === state.activeWaterId ? 'checked' : ''} />
                <span>${w.label}</span>
              </label>
            `
              )
              .join('')}
          </div>
        </fieldset>
        <fieldset class="control-group">
          <legend>准备冲泡的茶类</legend>
          <div class="segmented-grid" style="grid-template-columns:1fr;">
            ${WATER_VESSEL_MATRIX.teaGroups
              .map(
                (g) => `
              <label class="seg-option">
                <input type="radio" name="water-tea" value="${g.id}" ${g.id === state.activeWaterTeaId ? 'checked' : ''} />
                <span>${g.label}</span>
              </label>
            `
              )
              .join('')}
          </div>
        </fieldset>
      </div>
      <div class="water-result">
        <h3>${res.verdict}</h3>
        <p><strong>建议杯具：</strong>${res.vessel}</p>
        <p><strong>科学原理：</strong>${res.detail}</p>
      </div>
    </section>
  `;
}

function renderBudgetWidget() {
  const plan = BUDGET_PLANS[state.activeBudget] || BUDGET_PLANS['200'];
  return `
    <section class="knowledge-widget" aria-label="家庭日常口粮茶预算配置清单">
      <h2>家庭口粮茶预算参考清单</h2>
      <p class="widget-lead">告别买错吃灰：按你的年度口粮预算切换，看看最务实的高质价比四季搭配。</p>
      <div class="budget-tabs" role="tablist" aria-label="切换预算档位">
        <button type="button" class="region-tab" role="tab" aria-selected="${state.activeBudget === '100'}" data-budget="100">100 元极简入门</button>
        <button type="button" class="region-tab" role="tab" aria-selected="${state.activeBudget === '200'}" data-budget="200">200 元四季四罐</button>
        <button type="button" class="region-tab" role="tab" aria-selected="${state.activeBudget === '500'}" data-budget="500">500 元风土进阶</button>
      </div>
      <div class="budget-result">
        <h3>${plan.title}</h3>
        <p class="budget-cost tabular">${plan.costPerCup}</p>
        <ul class="budget-items">
          ${plan.items
            .map((it) => `<li><strong>${it.slot}（${it.tea}）：</strong>${it.usage}</li>`)
            .join('')}
        </ul>
      </div>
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

  let moduleHtml = '';
  if (chapter.interactiveType === 'regions') moduleHtml = renderRegionsWidget(chapter);
  if (chapter.interactiveType === 'harvest-timeline') moduleHtml = renderHarvestTimelineWidget();
  if (chapter.interactiveType === 'cultivar-compare') moduleHtml = renderCultivarShowcase();
  if (chapter.interactiveType === 'leaf-calc') moduleHtml = renderLeafCalcWidget();
  if (chapter.interactiveType === 'heritage') moduleHtml = renderHeritageWidget();
  if (chapter.interactiveType === 'water-vessel') moduleHtml = renderWaterVesselWidget();
  if (chapter.interactiveType === 'budget-builder') moduleHtml = renderBudgetWidget();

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
          <img src="${chapter.image}" alt="${chapter.title}" width="1100" height="737" decoding="async" />
        </div>
        <figcaption class="chapter-figure-caption">${chapter.imageCaption}</figcaption>
      </figure>
    </div>

    ${moduleHtml}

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
              <span class="pager-title">30 秒日常选茶与 24 名茶图鉴</span>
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

  if (chapter.interactiveType === 'harvest-timeline') {
    els.chapterBody.querySelectorAll('[data-wave-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeWaveId = btn.getAttribute('data-wave-id');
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
    els.chapterBody.querySelectorAll('[data-heritage-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeHeritageGroup = btn.getAttribute('data-heritage-group');
        renderChapterPage(chapter.slug);
      });
    });
    const provSelect = document.getElementById('heritage-province-select');
    if (provSelect) {
      provSelect.addEventListener('change', (e) => {
        state.activeHeritageProvince = e.target.value;
        renderChapterPage(chapter.slug);
      });
    }
  }

  if (chapter.interactiveType === 'water-vessel') {
    els.chapterBody.querySelectorAll('input[name="water-type"]').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        state.activeWaterId = e.target.value;
        renderChapterPage(chapter.slug);
      });
    });
    els.chapterBody.querySelectorAll('input[name="water-tea"]').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        state.activeWaterTeaId = e.target.value;
        renderChapterPage(chapter.slug);
      });
    });
  }

  if (chapter.interactiveType === 'budget-builder') {
    els.chapterBody.querySelectorAll('[data-budget]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeBudget = btn.getAttribute('data-budget');
        renderChapterPage(chapter.slug);
      });
    });
  }
}

/* Routing */
function syncRoute() {
  const hash = window.location.hash || '#home';
  closeMobileNav();
  closeTeaDrawer();

  if (hash.startsWith('#chapter/')) {
    const slug = hash.replace('#chapter/', '').trim();
    if (EIGHT_CHAPTERS.some((c) => c.slug === slug)) {
      window.location.replace(`/${slug}/`);
      return;
    }
  }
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
  renderSolarTerms();
  renderCatalog();
  renderChapterLedger();
  renderSixTeaStage();
  renderCustoms();
  renderMyths();

  els.footerLinks.innerHTML = EIGHT_CHAPTERS.map(
    (c) => `<a href="/${c.slug}/">${c.step}. ${c.shortName}</a>`
  ).join('');

  els.solarTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-solar-id]');
    if (!btn) return;
    state.solarTermId = btn.getAttribute('data-solar-id');
    renderSolarTerms();
  });

  els.catalogCatTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    state.catalogCat = btn.getAttribute('data-cat');
    renderCatalog();
  });

  els.catalogRegionSelect.addEventListener('change', (e) => {
    state.catalogRegion = e.target.value;
    renderCatalog();
  });

  els.catalogColdOnly.addEventListener('change', (e) => {
    state.catalogColdOnly = e.target.checked;
    renderCatalog();
  });

  els.catalogSearch.addEventListener('input', (e) => {
    state.catalogQuery = e.target.value;
    renderCatalog();
  });

  els.catalogGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-open-tea]');
    if (!card) return;
    openTeaDrawer(card.getAttribute('data-open-tea'));
  });

  els.drawerClose.addEventListener('click', closeTeaDrawer);
  els.drawerBackdrop.addEventListener('click', (e) => {
    if (e.target === els.drawerBackdrop) closeTeaDrawer();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.drawerBackdrop.hidden) closeTeaDrawer();
  });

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

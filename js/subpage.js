import {
  SPRING_HARVEST_WAVES,
  WATER_VESSEL_MATRIX,
  BUDGET_PLANS,
  EIGHT_CHAPTERS
} from './data.js';
import { FAMOUS_TEAS, UNESCO_44_ITEMS } from './catalog-data.js';

const nav = document.getElementById('site-nav');
const navToggle = document.getElementById('nav-toggle');
if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

let timerInterval = null;
function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function bindTimerButton(btn, seconds) {
  if (!btn) return;
  let remaining = seconds;
  btn.addEventListener('click', () => {
    if (timerInterval) {
      clearTimer();
      remaining = seconds;
      btn.textContent = `开始 ${seconds} 秒泡茶计时`;
      return;
    }
    remaining = seconds;
    btn.textContent = `倒计时 ${remaining} 秒（点击重置）`;
    timerInterval = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearTimer();
        btn.textContent = '时间到，可以出汤饮用（重新计时）';
        return;
      }
      btn.textContent = `倒计时 ${remaining} 秒（点击重置）`;
    }, 1000);
  });
}

/* Chapter subpage hydration */
const chapterSlug = document.body.dataset.chapterSlug;
if (chapterSlug) {
  const chapter = EIGHT_CHAPTERS.find((c) => c.slug === chapterSlug);
  const widgetRoot = document.getElementById('chapter-widget-root');

  if (chapter && widgetRoot) {
    if (chapter.interactiveType === 'regions') {
      let activeRegionId = 'jiangnan';
      const render = () => {
        const region = chapter.regionsData.find((r) => r.id === activeRegionId) || chapter.regionsData[2];
        const colorMap = {
          jiangbei: activeRegionId === 'jiangbei' ? '#A95718' : '#7D9687',
          jiangnan: activeRegionId === 'jiangnan' ? '#A95718' : '#4C735C',
          southwest: activeRegionId === 'southwest' ? '#A95718' : '#2E5640',
          south: activeRegionId === 'south' ? '#A95718' : '#618970'
        };
        widgetRoot.innerHTML = `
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
        widgetRoot.querySelectorAll('[data-region-pick]').forEach((el) => {
          el.addEventListener('click', () => {
            activeRegionId = el.getAttribute('data-region-pick');
            render();
          });
        });
      };
      render();
    }

    if (chapter.interactiveType === 'harvest-timeline') {
      let activeWaveId = 'wave2';
      const render = () => {
        const wave = SPRING_HARVEST_WAVES.find((w) => w.id === activeWaveId) || SPRING_HARVEST_WAVES[1];
        widgetRoot.innerHTML = `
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
        widgetRoot.querySelectorAll('[data-wave-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeWaveId = btn.getAttribute('data-wave-id');
            render();
          });
        });
      };
      render();
    }

    if (chapter.interactiveType === 'leaf-calc') {
      const lenInput = document.getElementById('leaf-len');
      const widInput = document.getElementById('leaf-wid');
      const lenVal = document.getElementById('leaf-len-val');
      const widVal = document.getElementById('leaf-wid-val');
      const output = document.getElementById('leaf-calc-output');
      const classify = (area) => {
        if (area >= 60) return { label: '特大叶种', desc: '常见于云南原始野生或古乔木茶树，茶多酚浓厚，极适制普洱茶与浓强红茶。' };
        if (area >= 40) return { label: '大叶种', desc: '主产西南与华南热带/亚热带产区，耐泡度高、汤感饱满厚重。' };
        if (area >= 20) return { label: '中叶种', desc: '全国分布最广的均衡叶型，兼顾高香与甜醇，常见于白茶、乌龙与工夫红茶。' };
        return { label: '小叶种', desc: '多为江南与江北抗寒灌木茶树，氨基酸相对丰富，极适制鲜爽名优绿茶。' };
      };
      if (lenInput && widInput) {
        const update = () => {
          const l = parseFloat(lenInput.value);
          const w = parseFloat(widInput.value);
          lenVal.textContent = `${l.toFixed(1)} cm`;
          widVal.textContent = `${w.toFixed(1)} cm`;
          const area = Number((l * w * 0.7).toFixed(1));
          const g = classify(area);
          output.innerHTML = `<p class="leaf-calc-value tabular">${area} cm² · ${g.label}</p><p>${g.desc}</p>`;
        };
        lenInput.addEventListener('input', update);
        widInput.addEventListener('input', update);
      }
    }

    if (chapter.interactiveType === 'heritage') {
      let activeGroup = '全部';
      let activeProvince = '全部';
      const groups = ['全部', '5 项相关茶俗', '绿茶技艺', '红茶技艺', '乌龙茶技艺', '白茶与黄茶技艺', '黑茶与普洱技艺', '花茶与其他技艺'];
      const provinces = ['全部', '浙江', '福建', '云南', '安徽', '江苏', '江西', '湖南', '湖北', '北京', '四川', '广西', '河南', '陕西', '贵州', '广东'];
      const render = () => {
        const items = UNESCO_44_ITEMS.filter((item) => {
          if (activeGroup !== '全部' && item.group !== activeGroup) return false;
          if (activeProvince !== '全部' && item.province !== activeProvince) return false;
          return true;
        });
        widgetRoot.innerHTML = `
          <section class="knowledge-widget" aria-label="UNESCO 44项人类非遗完整官方名录">
            <h2>UNESCO 2022 人类非遗全部 44 项官方名录（逐条核验）</h2>
            <p class="widget-lead">严格依据中国非物质文化遗产网（ihchina.cn）核实收录：39 项传统制茶及相关制作技艺 + 5 项相关习俗，覆盖全国 15 省区市。</p>
            <div class="heritage-controls">
              <div class="filter-bar" role="tablist" aria-label="按非遗类目筛选">
                ${groups
                  .map(
                    (g) =>
                      `<button type="button" class="filter-tab" role="tab" aria-selected="${g === activeGroup}" data-heritage-group="${g}">${g}</button>`
                  )
                  .join('')}
              </div>
              <div class="filter-subrow">
                <label class="select-inline">
                  <span>按所属省区市</span>
                  <select id="heritage-province-select" aria-label="按所属省区市筛选">
                    ${provinces
                      .map((p) => `<option value="${p}" ${p === activeProvince ? 'selected' : ''}>${p === '全部' ? '全部 15 个省区市' : p}</option>`)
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
        widgetRoot.querySelectorAll('[data-heritage-group]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeGroup = btn.getAttribute('data-heritage-group');
            render();
          });
        });
        const sel = document.getElementById('heritage-province-select');
        if (sel) {
          sel.addEventListener('change', (e) => {
            activeProvince = e.target.value;
            render();
          });
        }
      };
      render();
    }

    if (chapter.interactiveType === 'water-vessel') {
      let activeWaterId = 'spring';
      let activeWaterTeaId = 'delicate';
      const render = () => {
        const res = WATER_VESSEL_MATRIX.advice[`${activeWaterId}|${activeWaterTeaId}`];
        widgetRoot.innerHTML = `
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
                      <input type="radio" name="water-type" value="${w.id}" ${w.id === activeWaterId ? 'checked' : ''} />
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
                      <input type="radio" name="water-tea" value="${g.id}" ${g.id === activeWaterTeaId ? 'checked' : ''} />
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
        widgetRoot.querySelectorAll('input[name="water-type"]').forEach((inp) => {
          inp.addEventListener('change', (e) => {
            activeWaterId = e.target.value;
            render();
          });
        });
        widgetRoot.querySelectorAll('input[name="water-tea"]').forEach((inp) => {
          inp.addEventListener('change', (e) => {
            activeWaterTeaId = e.target.value;
            render();
          });
        });
      };
      render();
    }

    if (chapter.interactiveType === 'budget-builder') {
      let activeBudget = '200';
      const render = () => {
        const plan = BUDGET_PLANS[activeBudget] || BUDGET_PLANS['200'];
        widgetRoot.innerHTML = `
          <section class="knowledge-widget" aria-label="家庭日常口粮茶预算配置清单">
            <h2>家庭口粮茶预算参考清单</h2>
            <p class="widget-lead">告别买错吃灰：按你的年度口粮预算切换，看看最务实的高质价比四季搭配。</p>
            <div class="budget-tabs" role="tablist" aria-label="切换预算档位">
              <button type="button" class="region-tab" role="tab" aria-selected="${activeBudget === '100'}" data-budget="100">100 元极简入门</button>
              <button type="button" class="region-tab" role="tab" aria-selected="${activeBudget === '200'}" data-budget="200">200 元四季四罐</button>
              <button type="button" class="region-tab" role="tab" aria-selected="${activeBudget === '500'}" data-budget="500">500 元风土进阶</button>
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
        widgetRoot.querySelectorAll('[data-budget]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeBudget = btn.getAttribute('data-budget');
            render();
          });
        });
      };
      render();
    }
  }
}

/* Tea detail subpage hydration */
const teaId = document.body.dataset.teaId;
if (teaId) {
  const tea = FAMOUS_TEAS.find((t) => t.id === teaId);
  const brewRoot = document.getElementById('tea-brew-interactive');
  if (tea && brewRoot) {
    let mode = 'gongfu';
    const modeMap = { gongfu: '工夫盖碗泡', mug: '马克杯懒人泡', cold: '矿泉水冷泡' };
    const renderBrew = () => {
      clearTimer();
      const active = tea.brew[mode];
      brewRoot.innerHTML = `
        <div class="drawer-brew-tabs" role="tablist" aria-label="切换冲泡方式">
          ${Object.entries(modeMap)
            .map(
              ([k, label]) =>
                `<button type="button" class="region-tab" role="tab" aria-selected="${k === mode}" data-brew-mode="${k}">${label}</button>`
            )
            .join('')}
        </div>
        <div class="drawer-brew-panel tabular" style="margin-top:0.9rem;">
          <p><strong>建议水温：</strong>${active.temp}　<strong>茶水比例：</strong>${active.ratio}</p>
          <p style="margin-top:0.45rem;"><strong>实操要点：</strong>${active.time}</p>
          ${
            mode !== 'cold'
              ? `<button type="button" class="timer-btn tabular" id="subpage-timer-btn" style="margin-top:0.85rem;">开始 ${tea.seconds} 秒泡茶计时</button>`
              : ''
          }
        </div>
      `;
      brewRoot.querySelectorAll('[data-brew-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.getAttribute('data-brew-mode');
          renderBrew();
        });
      });
      bindTimerButton(document.getElementById('subpage-timer-btn'), tea.seconds);
    };
    renderBrew();
  }
}

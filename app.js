import {
  I18N, TAXONOMY, EXCLUSIONS, PROVENANCE_TABS, LIT_FREQ,
  PLATFORMS, MATRIX_ROWS, PIPELINE_STAGES, FIGURES, DUAL_TRACKS,
  TIMELINE, BIBTEX, SOURCES_HTML
} from "./data/content.js";

const CLASSES = ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "A1"];
const CLASS_NAMES = Object.fromEntries(TAXONOMY.map(t => [t.code, t.name]));

const state = {
  lang: localStorage.getItem("gw-lang") === "en" ? "en" : "zh",
  taxCat: "all",
  taxMat: "all",
  expandedTax: new Set(["D1", "D3", "A1"]),
  provTab: "cn_std",
  litMode: "merged",
  simPlatform: "ground_closeup",
  stageId: "s3",
  ablationMetric: "auroc",
  perClassMetric: "auroc",
  figFilter: "all",
  expSearch: "",
  expProv: "all",
  expMat: "all",
  expSort: "d1",
  expPage: 1,
  selectedSegId: null,
  lbIndex: 0,
  research: null,
  segments: [],
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const T = (obj) => (typeof obj === "string" ? obj : obj?.[state.lang] ?? obj?.zh ?? "");

function showToast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

function probStyle(val) {
  if (val == null || Number.isNaN(val)) return { bg: "#f0ece4", fg: "#8f897e" };
  if (val >= 0.65) return { bg: "rgba(166, 75, 42, 0.22)", fg: "#843417" };
  if (val >= 0.40) return { bg: "rgba(179, 120, 32, 0.20)", fg: "#7b4f0b" };
  if (val >= 0.20) return { bg: "rgba(20, 83, 67, 0.14)", fg: "#12493b" };
  return { bg: "rgba(20, 83, 67, 0.06)", fg: "#52665f" };
}

function heatStyle(val) {
  const v = Math.max(0, Math.min(0.68, val || 0)) / 0.68;
  const alpha = 0.08 + v * 0.78;
  const fg = v > 0.56 ? "#ffffff" : "#152824";
  return `background: rgba(166, 75, 42, ${alpha.toFixed(2)}); color: ${fg};`;
}

function applyI18n() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = dict.pageTitle;
  $$("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] != null) el.innerHTML = dict[key];
  });
  $$(".lang-opt").forEach(el => el.classList.toggle("active", el.dataset.lang === state.lang));
  const search = $("#exp-search");
  if (search) search.placeholder = dict.searchPlaceholder;
  $("#bibtex-box").textContent = BIBTEX;
  $("#source-list").innerHTML = SOURCES_HTML[state.lang];
}

/* ---------------- Section 1: Taxonomy ---------------- */
function renderTaxonomyFilters() {
  const cats = [
    { id: "all", zh: "全部 10 类", en: "All (10)" },
    { id: "structural", zh: "一、结构坍损", en: "I. Structural" },
    { id: "cracking", zh: "二、开裂冲蚀", en: "II. Cracking & Erosion" },
    { id: "surface", zh: "三、表层劣化", en: "III. Surface Decay" },
    { id: "bio", zh: "四、生物与人为", en: "IV. Bio & Anthro" },
  ];
  const mats = [
    { id: "all", zh: "全部材质", en: "All Materials" },
    { id: "earthen", zh: "夯土适用", en: "Earthen" },
    { id: "masonry", zh: "砖石适用", en: "Brick/Stone" },
  ];
  $("#tax-cat-filters").innerHTML = cats.map(c =>
    `<button type="button" class="filter-btn ${state.taxCat === c.id ? "active" : ""}" data-cat="${c.id}">${T(c)}</button>`
  ).join("");
  $("#tax-mat-filters").innerHTML = mats.map(m =>
    `<button type="button" class="filter-btn ${state.taxMat === m.id ? "active" : ""}" data-mat="${m.id}">${T(m)}</button>`
  ).join("");

  $$("#tax-cat-filters button").forEach(btn => btn.onclick = () => {
    state.taxCat = btn.dataset.cat;
    renderTaxonomyFilters();
    renderTaxonomyGrid();
  });
  $$("#tax-mat-filters button").forEach(btn => btn.onclick = () => {
    state.taxMat = btn.dataset.mat;
    renderTaxonomyFilters();
    renderTaxonomyGrid();
  });
}

function renderTaxonomyGrid() {
  const m6 = state.research?.models?.find(m => m.id === "M6")?.per_class || {};
  const list = TAXONOMY.filter(item => {
    const catOk = state.taxCat === "all" || item.cat === state.taxCat;
    const matOk = state.taxMat === "all" || item.matKey === "all" || item.matKey === state.taxMat;
    return catOk && matOk;
  });

  $("#taxonomy-grid").innerHTML = list.map(item => {
    const stats = m6[item.code];
    const expanded = state.expandedTax.has(item.code);
    let chipHtml = "";
    if (item.is3d) {
      chipHtml = `<span class="metric-chip lidar">${state.lang === "zh" ? "3D 几何支线" : "3D Track"}</span>`;
    } else if (item.coldStart) {
      chipHtml = `<span class="metric-chip cold">${state.lang === "zh" ? "冷启动→精标中" : "Cold-Start → Labeling"}</span>`;
    } else if (stats) {
      chipHtml = `<span class="metric-chip">AUROC ${stats.auroc.toFixed(3)}<br><small>AP ${stats.ap.toFixed(3)}</small></span>`;
    }

    const cls = ["tax-card", item.isAux ? "is-aux" : "", item.is3d ? "is-3d" : "", expanded ? "expanded" : ""].join(" ");
    const statsLine = stats
      ? (state.lang === "zh"
          ? `纯长城严格 5 折 M6 实测：AUROC <strong>${stats.auroc.toFixed(4)}</strong> [95% CI ${stats.ci_auroc[0].toFixed(3)}–${stats.ci_auroc[1].toFixed(3)}] · AP <strong>${stats.ap.toFixed(4)}</strong> · F1 <strong>${stats.f1.toFixed(4)}</strong>（评估样本 n=${stats.n_eval}，正例 ${stats.n_pos}）。`
          : `Pure-GW 5-fold M6 OOF: AUROC <strong>${stats.auroc.toFixed(4)}</strong> [95% CI ${stats.ci_auroc[0].toFixed(3)}–${stats.ci_auroc[1].toFixed(3)}] · AP <strong>${stats.ap.toFixed(4)}</strong> · F1 <strong>${stats.f1.toFixed(4)}</strong> (n=${stats.n_eval}, pos=${stats.n_pos}).`)
      : "";

    return `
      <article class="${cls}" data-tax="${item.code}" tabindex="0">
        <div class="tax-top">
          <div class="tax-title-wrap">
            <span class="code-badge">${item.code}</span>
            <div>
              <h3 class="tax-name">${T(item.name)}</h3>
              <span class="tax-en">${item.slug} · ${T(item.catLabel)}</span>
            </div>
          </div>
          ${chipHtml}
        </div>
        <p class="tax-summary">${T(item.summary)}</p>
        <div class="tax-tags">
          <span class="tag">${T(item.mat)}</span>
          <span class="tag tag-sensor">${T(item.sensors)}</span>
          ${item.litCount ? `<span class="tag tag-lit">${state.lang === "zh" ? `文献 ${item.litCount} 条` : `${item.litCount} lit records`}</span>` : ""}
        </div>
        <div class="tax-expand">
          <div class="tax-expand-row"><strong>${state.lang === "zh" ? "对标标准：" : "Standards: "}</strong>${T(item.standards)}</div>
          <div class="tax-expand-row"><strong>${state.lang === "zh" ? "文献/样本依据：" : "Evidence: "}</strong>${T(item.litDetail)}</div>
          <div class="tax-expand-row"><strong>${state.lang === "zh" ? "边界与验证：" : "Boundary & Audit: "}</strong>${T(item.boundary)}</div>
          ${statsLine ? `<div class="tax-expand-row">${statsLine}</div>` : ""}
        </div>
        <div class="expand-hint">${expanded ? I18N[state.lang].expandLess : I18N[state.lang].expandMore}</div>
      </article>
    `;
  }).join("");

  $$("#taxonomy-grid .tax-card").forEach(card => {
    const toggle = () => {
      const code = card.dataset.tax;
      if (state.expandedTax.has(code)) state.expandedTax.delete(code);
      else state.expandedTax.add(code);
      renderTaxonomyGrid();
    };
    card.onclick = toggle;
    card.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } };
  });

  $("#exclusion-grid").innerHTML = EXCLUSIONS.map(ex => `
    <div class="discipline-item">
      <strong>${T(ex.title)}</strong>
      <span>${T(ex.desc)}</span>
    </div>
  `).join("");
}

/* ---------------- Section 2: Provenance & Literature ---------------- */
function renderProvenance() {
  $("#prov-tabs").innerHTML = PROVENANCE_TABS.map(tab =>
    `<button type="button" class="tab-btn ${state.provTab === tab.id ? "active" : ""}" data-tab="${tab.id}">${T(tab.label)}</button>`
  ).join("");
  $$("#prov-tabs button").forEach(btn => btn.onclick = () => {
    state.provTab = btn.dataset.tab;
    renderProvenance();
  });

  const active = PROVENANCE_TABS.find(t => t.id === state.provTab) || PROVENANCE_TABS[0];
  $("#prov-panel").innerHTML = active.items.map(it => `
    <div class="prov-item">
      <div class="prov-item-head">
        <strong>${T(it.title)}</strong>
        <span class="prov-code">${it.code}</span>
      </div>
      <p>${T(it.desc)}</p>
    </div>
  `).join("");

  const modes = [
    { id: "merged", zh: "归并标准类 (771)", en: "Merged (771)" },
    { id: "earthen", zh: "夯土 (556)", en: "Earthen (556)" },
    { id: "masonry", zh: "砖石 (111)", en: "Masonry (111)" },
  ];
  $("#lit-mode-toggle").innerHTML = modes.map(m =>
    `<button type="button" class="${state.litMode === m.id ? "active" : ""}" data-mode="${m.id}">${T(m)}</button>`
  ).join("");
  $$("#lit-mode-toggle button").forEach(btn => btn.onclick = () => {
    state.litMode = btn.dataset.mode;
    renderProvenance();
  });

  const rows = LIT_FREQ[state.litMode];
  const maxV = Math.max(...rows.map(r => r.val));
  $("#lit-bars").innerHTML = rows.map(r => `
    <div class="hbar-row">
      <span class="hbar-label" title="${T(r)}">${T(r)}</span>
      <div class="hbar-track">
        <div class="hbar-fill ${r.type === "driver" ? "driver" : r.type === "accent" ? "accent" : ""}" style="width:${(r.val / maxV * 100).toFixed(1)}%"></div>
      </div>
      <span class="hbar-val">${r.val}</span>
    </div>
  `).join("");
}

/* ---------------- Section 3: Modality Simulator & Matrix ---------------- */
function renderModality() {
  $("#sim-platform-btns").innerHTML = PLATFORMS.map(p => `
    <button type="button" class="sim-tab ${state.simPlatform === p.id ? "active" : ""}" data-plat="${p.id}">
      <strong>${T(p.name)}</strong>
      <small>${T(p.spec)}</small>
    </button>
  `).join("");
  $$("#sim-platform-btns button").forEach(btn => btn.onclick = () => {
    state.simPlatform = btn.dataset.plat;
    renderModality();
  });

  const cur = PLATFORMS.find(p => p.id === state.simPlatform) || PLATFORMS[0];
  const platScores = state.research?.by_platform?.[cur.id]?.per_class || {};
  const visLabels = {
    on: { zh: "ACTIVE", en: "ACTIVE" },
    aux: { zh: "AUX", en: "AUX" },
    off: { zh: "MASKED", en: "MASKED" }
  };

  $("#sim-body").innerHTML = `
    <div class="sim-meta-row">
      <div>
        <div class="sim-vec">${state.lang === "zh" ? "物理可见向量 V =" : "Visibility Vector V ="} ${T(cur.vec)}</div>
        <p class="muted-sm">${T(cur.role)}</p>
      </div>
      <div class="sim-score-pill">${T(cur.scoreSummary)}</div>
    </div>
    <div class="sim-cards">
      ${TAXONOMY.map(t => {
        const [st, noteZh, noteEn] = cur.cells[t.code];
        const sc = platScores[t.code];
        const scText = sc ? ` · AUROC ${sc.auroc.toFixed(3)}` : "";
        return `
          <div class="sim-cell vis-${st}">
            <div class="sim-cell-head">
              <span class="sim-cell-code">${t.code}</span>
              <span class="sim-pill">${T(visLabels[st])}</span>
            </div>
            <div class="sim-cell-name">${T(t.name)}</div>
            <div class="sim-cell-note">${state.lang === "zh" ? noteZh : noteEn}${scText}</div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  const cellHtml = ([lv, zh, en]) => {
    const sym = lv === "full" ? "●" : lv === "half" ? "◐" : "○";
    const cls = lv === "full" ? "obs-full" : lv === "half" ? "obs-half" : "obs-none";
    return `<td class="cell-center"><span class="obs-dot ${cls}">${sym} ${state.lang === "zh" ? zh : en}</span></td>`;
  };

  const ths = state.lang === "zh"
    ? ["标准病害", "亚米卫星 (0.5m)", "无人机 DOM (3–30cm)", "倾斜原图 (1–2.5cm)", "地面小站近景", "3D LiDAR", "推荐主攻平台"]
    : ["Pathology", "Sub-m Sat (0.5m)", "UAV DOM (3–30cm)", "UAV Oblique (1–2.5cm)", "Ground Closeup", "3D LiDAR", "Recommended Primary"];

  $("#obs-table").innerHTML = `
    <thead>
      <tr>
        <th>${ths[0]}</th>
        <th class="cell-center">${ths[1]}</th>
        <th class="cell-center">${ths[2]}</th>
        <th class="cell-center">${ths[3]}</th>
        <th class="cell-center">${ths[4]}</th>
        <th class="cell-center">${ths[5]}</th>
        <th>${ths[6]}</th>
      </tr>
    </thead>
    <tbody>
      ${MATRIX_ROWS.map(r => {
        const tax = TAXONOMY.find(t => t.code === r.code);
        return `
          <tr>
            <td><strong>${r.code}</strong> ${T(tax.name)}</td>
            ${cellHtml(r.sat)}
            ${cellHtml(r.dom)}
            ${cellHtml(r.obl)}
            ${cellHtml(r.gnd)}
            ${cellHtml(r.lid)}
            <td><strong>${T(r.rec)}</strong></td>
          </tr>
        `;
      }).join("")}
    </tbody>
  `;
}

/* ---------------- Section 4: Pipeline ---------------- */
function renderPipeline() {
  $("#pipeline-track").innerHTML = PIPELINE_STAGES.map(st => `
    <button type="button" class="stage-node ${state.stageId === st.id ? "active" : ""}" data-stage="${st.id}">
      <span class="stage-step">${st.step}</span>
      <strong>${T(st.title)}</strong>
      <p>${T(st.short)}</p>
    </button>
  `).join("");
  $$("#pipeline-track button").forEach(btn => btn.onclick = () => {
    state.stageId = btn.dataset.stage;
    renderPipeline();
  });

  const cur = PIPELINE_STAGES.find(s => s.id === state.stageId) || PIPELINE_STAGES[0];
  $("#stage-detail").innerHTML = `
    <div class="stage-detail-grid">
      <div>
        <span class="mini-tag">${cur.step} · ${state.lang === "zh" ? "核心数学与工程协议" : "MATHEMATICAL & ENGINEERING SPEC"}</span>
        <h3>${T(cur.title)}</h3>
        <pre class="formula-box">${cur.formula}</pre>
      </div>
      <div>
        <span class="mini-tag">${state.lang === "zh" ? "关键设计动机与验证结论" : "KEY DESIGN RATIONALE"}</span>
        <ul class="spec-list">
          ${cur.specs.map(sp => `<li><strong>${T(sp.k)}：</strong>${T(sp.v)}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

/* ---------------- Section 5: Empirical Charts & 1,201 Explorer ---------------- */
function renderBenchmarks() {
  if (!state.research) return;
  const models = state.research.models;

  const abMetrics = [
    { id: "auroc", label: "Macro-8 AUROC" },
    { id: "ap", label: "Macro-8 AP" },
    { id: "f1", label: "Macro-8 F1" }
  ];
  $("#ablation-metric-toggle").innerHTML = abMetrics.map(m =>
    `<button type="button" class="${state.ablationMetric === m.id ? "active" : ""}" data-m="${m.id}">${m.label}</button>`
  ).join("");
  $$("#ablation-metric-toggle button").forEach(btn => btn.onclick = () => {
    state.ablationMetric = btn.dataset.m;
    renderBenchmarks();
  });

  const mKey = state.ablationMetric;
  const maxM = Math.max(...models.map(m => m[mKey]));
  $("#ablation-bars").innerHTML = models.map(m => {
    const val = m[mKey];
    const isBest = val >= maxM - 1e-6;
    const isZero = m.id === "M1";
    return `
      <div class="ab-row ${isBest ? "is-best" : ""} ${isZero ? "is-zero" : ""}">
        <div class="ab-name">
          <strong>${m.id}</strong>${m.name}
          <span>${state.lang === "zh" ? m.train_zh : m.train_en}</span>
        </div>
        <div class="ab-track">
          <div class="ab-fill" style="width:${(val * 100).toFixed(1)}%"></div>
        </div>
        <span class="ab-val">${val.toFixed(4)}</span>
      </div>
    `;
  }).join("");

  const insightText = {
    auroc: {
      zh: "<strong>核心机制</strong>：DINOv3（0.9315）显著优于 OpenCLIP（0.8965）；<strong>M6 SV-MMLL Hybrid（0.9365）</strong>融合线性正则边界（M4）与非线性 MSD-Det 迁移（M5b），相对零样本净增 <strong>+0.2219</strong>。",
      en: "<strong>Mechanism</strong>: DINOv3 (0.9315) significantly leads OpenCLIP (0.8965); <strong>M6 SV-MMLL Hybrid (0.9365)</strong> unites linear stability (M4) and MSD-Det non-linear transfer (M5b), gaining <strong>+0.2219</strong> over Zero-Shot CLIP."
    },
    ap: {
      zh: "<strong>精确率跃升</strong>：M6 在 Macro-8 AP 上达到 <strong>0.8257</strong>（相对 M4 净增 <strong>+0.0272</strong>，相对 M1 净增 <strong>+0.3203</strong>），其中外部 MSD-Det 迁移对 D4 裂隙与 D6 剥落提升最为突出。",
      en: "<strong>Precision Gain</strong>: M6 reaches <strong>0.8257</strong> Macro-8 AP (<strong>+0.0272</strong> over M4, <strong>+0.3203</strong> over M1), led by MSD-Det gains on fine D4 cracks and D6 spalling."
    },
    f1: {
      zh: "<strong>不平衡稳健性</strong>：Asymmetric Loss（M5 0.7559 / M5b 0.7515）与 M6 混合集成（0.7481）在不平衡病害类别上保持高召回与精确率平衡，大幅超越零样本基线（0.5488）。",
      en: "<strong>Imbalance Robustness</strong>: Masked Asymmetric Loss (M5 0.7559 / M5b 0.7515) and M6 Hybrid (0.7481) maintain balanced precision-recall under severe class imbalance vs. M1 (0.5488)."
    }
  };
  $("#ablation-insight").innerHTML = T(insightText[mKey]);

  // Per-class comparison
  $("#perclass-metric-toggle").innerHTML = abMetrics.map(m =>
    `<button type="button" class="${state.perClassMetric === m.id ? "active" : ""}" data-m="${m.id}">${m.label.replace("Macro-8 ", "")}</button>`
  ).join("");
  $$("#perclass-metric-toggle button").forEach(btn => btn.onclick = () => {
    state.perClassMetric = btn.dataset.m;
    renderBenchmarks();
  });

  const pmKey = state.perClassMetric;
  const m1 = models.find(m => m.id === "M1").per_class;
  const m4 = models.find(m => m.id === "M4").per_class;
  const m6 = models.find(m => m.id === "M6").per_class;
  const evalCodes = ["D1", "D2", "D4", "D5", "D6", "D7", "D8", "A1"];

  $("#perclass-chart").innerHTML = `
    <div class="pc-legend">
      <span><i style="background:var(--terracotta)"></i>M6 SV-MMLL Hybrid</span>
      <span><i style="background:var(--pine);opacity:.72"></i>M4 Masked Linear</span>
      <span><i style="background:#b4ada1"></i>M1 Zero-Shot CLIP</span>
    </div>
    ${evalCodes.map(c => {
      const v6 = m6[c][pmKey], v4 = m4[c][pmKey], v1 = m1[c][pmKey];
      return `
        <div class="pc-row">
          <div class="pc-head">
            <strong>${c} ${T(CLASS_NAMES[c])}</strong>
            <span class="pc-nums">M6 ${v6.toFixed(3)} · M4 ${v4.toFixed(3)} · M1 ${v1.toFixed(3)}</span>
          </div>
          <div class="pc-bars">
            <div class="pc-track"><div class="pc-fill m6" style="width:${(v6*100).toFixed(1)}%"></div></div>
            <div class="pc-track"><div class="pc-fill m4" style="width:${(v4*100).toFixed(1)}%"></div></div>
            <div class="pc-track"><div class="pc-fill m1" style="width:${(v1*100).toFixed(1)}%"></div></div>
          </div>
        </div>
      `;
    }).join("")}
  `;

  // 3D LiDAR validation
  const lidarMeta = [
    { code: "D1", zh: "D1 坍塌断失（LiDAR Non-Cut ≥15%）", en: "D1 Collapse Breach (LiDAR Non-Cut ≥15%)", pos: "157 / 1,201" },
    { code: "D8", zh: "D8 植被入侵（LiDAR Canopy ≥15%）", en: "D8 Vegetation (LiDAR Canopy ≥15%)", pos: "37 / 1,201" },
    { code: "A1", zh: "A1 人为切割（Road / Crop Cut）", en: "A1 Anthropogenic Cut (Road / Crop)", pos: "145 / 1,201" }
  ];
  const modeNames = [
    { k: "fused_svmmll", zh: "SV-MMLL 融合", en: "SV-MMLL Fused", fused: true },
    { k: "dom_only", zh: "仅 W80 DOM", en: "W80 DOM Only" },
    { k: "raw_uav_only", zh: "仅无人机倾斜", en: "Raw UAV Only" },
    { k: "ground_only", zh: "仅地面小站", en: "Ground Only" }
  ];
  $("#lidar-groups").innerHTML = lidarMeta.map(tm => {
    const lv = state.research.lidar_validation[tm.code];
    return `
      <div class="lidar-task">
        <div class="lidar-task-head">
          <strong>${T(tm)}</strong>
          <span>pos = ${tm.pos}</span>
        </div>
        ${modeNames.map(mn => {
          const item = lv[mn.k];
          if (!item) {
            return `
              <div class="lidar-row">
                <span>${T(mn)}</span>
                <span class="lidar-masked">${state.lang === "zh" ? "物理不可见 · 严格掩膜置 NaN" : "Physically Invisible · Masked (NaN)"}</span>
              </div>
            `;
          }
          return `
            <div class="lidar-row ${mn.fused ? "is-fused" : ""}">
              <span>${T(mn)}</span>
              <div class="lidar-bar-track">
                <div class="lidar-bar-fill" style="width:${(item.auroc * 100).toFixed(1)}%"></div>
              </div>
              <span class="lidar-val">${item.auroc.toFixed(4)} <small>[${item.ci[0].toFixed(2)},${item.ci[1].toFixed(2)}]</small></span>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }).join("");

  // Three-material heatmap
  const mats = [
    { key: "土墙", zh: "土墙 (727)", en: "Earthen (727)" },
    { key: "石墙", zh: "石墙 (409)", en: "Stone (409)" },
    { key: "砖墙", zh: "砖墙 (65)", en: "Brick (65)" }
  ];
  const hmCols = ["D1", "D2", "D4", "D5", "D6", "D7", "D8", "A1"];
  $("#material-heatmap").innerHTML = `
    <table class="hm-table">
      <thead>
        <tr>
          <th></th>
          ${hmCols.map(c => `<th title="${T(CLASS_NAMES[c])}">${c}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${mats.map(mt => {
          const means = state.research.material_means[mt.key].means;
          return `
            <tr>
              <th class="hm-row-lbl">${T(mt)}</th>
              ${hmCols.map(c => `<td class="hm-cell" style="${heatStyle(means[c])}" title="${T(mt)} · ${c} ${T(CLASS_NAMES[c])}: ${means[c].toFixed(3)}">${means[c].toFixed(2)}</td>`).join("")}
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;
}

/* ---------------- 1,201 Segment Explorer ---------------- */
function populateExplorerDropdowns() {
  const dict = I18N[state.lang];
  $("#exp-prov").innerHTML = `
    <option value="all">${dict.allProvs}</option>
    <option value="甘肃">${state.lang === "zh" ? "甘肃省 (691 段)" : "Gansu (691)"}</option>
    <option value="河北">${state.lang === "zh" ? "河北省 (474 段)" : "Hebei (474)"}</option>
    <option value="山西">${state.lang === "zh" ? "山西省 (36 段)" : "Shanxi (36)"}</option>
  `;
  $("#exp-prov").value = state.expProv;

  $("#exp-mat").innerHTML = `
    <option value="all">${dict.allMats}</option>
    <option value="土墙">${state.lang === "zh" ? "土墙 (727)" : "Earthen (727)"}</option>
    <option value="石墙">${state.lang === "zh" ? "石墙 (409)" : "Stone (409)"}</option>
    <option value="砖墙">${state.lang === "zh" ? "砖墙 (65)" : "Brick (65)"}</option>
  `;
  $("#exp-mat").value = state.expMat;

  $("#exp-sort").innerHTML = `
    <option value="d1">${dict.sortDefault}</option>
    <option value="a1">${dict.sortA1}</option>
    <option value="d5">${dict.sortD5}</option>
    <option value="d8">${dict.sortD8}</option>
    <option value="gap">${dict.sortGap}</option>
  `;
  $("#exp-sort").value = state.expSort;
}

function getFilteredSegments() {
  const q = state.expSearch.trim().toLowerCase();
  const list = state.segments.filter(s => {
    if (state.expProv !== "all" && s.p !== state.expProv) return false;
    if (state.expMat !== "all" && s.m !== state.expMat) return false;
    if (q && !(s.id.toLowerCase().includes(q) || s.c.toLowerCase().includes(q) || s.p.toLowerCase().includes(q))) return false;
    return true;
  });
  const sortIdx = { d1: s => s.f[0] ?? -1, a1: s => s.f[8] ?? -1, d5: s => s.f[4] ?? -1, d8: s => s.f[7] ?? -1, gap: s => s.gap ?? -1 };
  const fn = sortIdx[state.expSort] || sortIdx.d1;
  list.sort((a, b) => fn(b) - fn(a));
  return list;
}

function renderExplorer() {
  if (!state.segments.length) return;
  const list = getFilteredSegments();
  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  state.expPage = Math.min(state.expPage, totalPages);
  const start = (state.expPage - 1) * pageSize;
  const slice = list.slice(start, start + pageSize);

  $("#exp-count-pill").textContent = `${list.length.toLocaleString()} / ${state.segments.length.toLocaleString()}`;
  $("#exp-page-info").textContent = `${state.expPage} / ${totalPages}`;
  $("#exp-prev").disabled = state.expPage <= 1;
  $("#exp-next").disabled = state.expPage >= totalPages;

  if (!state.selectedSegId || !list.some(s => s.id === state.selectedSegId)) {
    state.selectedSegId = slice[0]?.id || list[0]?.id || null;
  }

  const matEn = { "土墙": "Earthen", "石墙": "Stone", "砖墙": "Brick" };
  const provEn = { "甘肃": "Gansu", "河北": "Hebei", "山西": "Shanxi" };
  const fmtLoc = (s) => state.lang === "zh" ? `${s.p} · ${s.c}` : `${provEn[s.p] || s.p} · ${s.c}`;
  const pill = v => {
    const { bg, fg } = probStyle(v);
    return `<span class="prob-pill" style="background:${bg};color:${fg}">${v == null ? "—" : v.toFixed(2)}</span>`;
  };

  $("#exp-tbody").innerHTML = slice.length ? slice.map(s => `
    <tr class="${s.id === state.selectedSegId ? "selected" : ""}" data-id="${s.id}">
      <td>
        <span class="seg-id-cell">${s.id}</span>
        <span class="seg-loc-sub">${fmtLoc(s)}</span>
      </td>
      <td>${state.lang === "zh" ? s.m : (matEn[s.m] || s.m)}</td>
      <td><code>${s.gap == null ? "—" : (s.gap * 100).toFixed(1) + "%"}</code></td>
      <td>${pill(s.f[0])}</td>
      <td>${pill(s.f[1])}</td>
      <td>${pill(s.f[4])}</td>
      <td>${pill(s.f[5])}</td>
      <td>${pill(s.f[7])}</td>
      <td>${pill(s.f[8])}</td>
    </tr>
  `).join("") : `<tr><td colspan="9" style="text-align:center;padding:24px;color:var(--ink-muted)">No matching segments</td></tr>`;

  $$("#exp-tbody tr[data-id]").forEach(tr => tr.onclick = () => {
    state.selectedSegId = tr.dataset.id;
    renderExplorer();
  });

  renderDossier();
}

function renderDossier() {
  const seg = state.segments.find(s => s.id === state.selectedSegId);
  if (!seg) {
    $("#dossier-panel").innerHTML = `<p class="muted-sm">Select a segment row to inspect multi-platform predictions.</p>`;
    return;
  }
  const matEn = { "土墙": "Earthen", "石墙": "Stone", "砖墙": "Brick" };
  const provEn = { "甘肃": "Gansu", "河北": "Hebei", "山西": "Shanxi" };
  const fmtS = (lbl, v) => v == null
    ? `<span class="dr-s masked">${lbl}: MASKED</span>`
    : `<span class="dr-s">${lbl}: ${v.toFixed(2)}</span>`;

  const displayIdx = [0, 1, 3, 4, 5, 6, 7, 8]; // D1, D2, D4, D5, D6, D7, D8, A1
  $("#dossier-panel").innerHTML = `
    <div class="dossier-head">
      <div>
        <div class="dossier-id">${seg.id}</div>
        <div class="dossier-loc">${state.lang === "zh" ? `${seg.p} · ${seg.c} · ${seg.m}` : `${provEn[seg.p] || seg.p} · ${seg.c} · ${matEn[seg.m]}`}</div>
        <div class="muted-sm">${state.lang === "zh"
          ? `输入视图：地面 ${seg.n[0]} 张 · 倾斜 ${seg.n[1]} 张 · DOM ${seg.n[2]} 幅`
          : `Inputs: Ground ${seg.n[0]} · Oblique ${seg.n[1]} · DOM ${seg.n[2]}`}</div>
      </div>
      <span class="tag tag-sensor">${seg.t[0] ? "LiDAR D1+" : seg.t[2] ? "Anthro Cut+" : "Intact Core"}</span>
    </div>
    <div class="dossier-lidar">
      <div class="dl-box"><span>LiDAR h_p10</span><strong>${seg.hp != null ? seg.hp.toFixed(2) + " m" : "—"}</strong></div>
      <div class="dl-box"><span>${state.lang === "zh" ? "自然缺口率" : "Non-Cut Gap"}</span><strong>${seg.gap != null ? (seg.gap * 100).toFixed(1) + "%" : "—"}</strong></div>
      <div class="dl-box"><span>${state.lang === "zh" ? "墙顶冠层率" : "Wall Canopy"}</span><strong>${seg.can != null ? (seg.can * 100).toFixed(1) + "%" : "—"}</strong></div>
    </div>
    <div class="dossier-rows">
      ${displayIdx.map(i => {
        const code = CLASSES[i];
        return `
          <div class="dr-item">
            <div class="dr-top">
              <strong>${code} ${T(CLASS_NAMES[code])}</strong>
              <span class="dr-fused">${state.lang === "zh" ? "融合" : "Fused"} ${seg.f[i] != null ? seg.f[i].toFixed(3) : "—"}</span>
            </div>
            <div class="dr-sensors">
              ${fmtS("GND", seg.g[i])}
              ${fmtS("OBL", seg.o[i])}
              ${fmtS("DOM", seg.d[i])}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

/* ---------------- Figures & Lightbox ---------------- */
function renderFigures() {
  const filters = [
    { id: "all", zh: "全部 6 图", en: "All (6)" },
    { id: "pathoml", zh: "主线 B · GW-PathoML", en: "Track B · GW-PathoML" },
    { id: "triview", zh: "主线 A · GW-TriView", en: "Track A · GW-TriView" }
  ];
  $("#fig-filter-toggle").innerHTML = filters.map(f =>
    `<button type="button" class="${state.figFilter === f.id ? "active" : ""}" data-f="${f.id}">${T(f)}</button>`
  ).join("");
  $$("#fig-filter-toggle button").forEach(btn => btn.onclick = () => {
    state.figFilter = btn.dataset.f;
    renderFigures();
  });

  const shown = FIGURES.filter(f => state.figFilter === "all" || f.track === state.figFilter);
  $("#figure-grid").innerHTML = shown.map(f => {
    const idx = FIGURES.findIndex(x => x.id === f.id);
    return `
      <article class="fig-card" data-lb="${idx}" tabindex="0">
        <div class="fig-thumb"><img src="${f.src}" alt="${T(f.title)}" loading="lazy"></div>
        <div class="fig-body">
          <span class="mini-tag">${T(f.trackLabel)}</span>
          <h4>${T(f.title)}</h4>
          <p>${T(f.caption)}</p>
        </div>
      </article>
    `;
  }).join("");

  $$("#figure-grid .fig-card").forEach(card => {
    const open = () => openLightbox(Number(card.dataset.lb));
    card.onclick = open;
    card.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } };
  });
}

function openLightbox(idx) {
  state.lbIndex = (idx + FIGURES.length) % FIGURES.length;
  const f = FIGURES[state.lbIndex];
  $("#lb-track").textContent = T(f.trackLabel);
  $("#lb-title").textContent = T(f.title);
  $("#lb-img").src = f.src;
  $("#lb-img").alt = T(f.title);
  $("#lb-caption").textContent = T(f.caption);
  const dlg = $("#lightbox");
  if (!dlg.open) dlg.showModal();
}

/* ---------------- Section 6: Dual-Track & Timeline ---------------- */
function renderRoadmap() {
  $("#dual-track-grid").innerHTML = DUAL_TRACKS.map(tr => `
    <article class="track-card ${tr.active ? "track-active" : ""}">
      <span class="track-status">${T(tr.status)}</span>
      <h3>${T(tr.title)}</h3>
      <p class="muted-sm" style="font-size:14.2px;color:var(--ink-soft)">${T(tr.desc)}</p>
      <ul>${tr.bullets[state.lang].map(b => `<li>${b}</li>`).join("")}</ul>
    </article>
  `).join("");

  $("#roadmap-timeline").innerHTML = TIMELINE.map(item => `
    <div class="tl-item ${item.state === "live" ? "is-live" : item.state === "next" ? "is-next" : ""}">
      <span class="tl-dot" aria-hidden="true"></span>
      <div class="tl-head">
        <span class="tl-stage">${item.stage}</span>
        <span class="tl-badge">${T(item.badge)}</span>
      </div>
      <h4>${T(item.title)}</h4>
      <p>${T(item.desc)}</p>
    </div>
  `).join("");
}

function renderAll() {
  applyI18n();
  renderTaxonomyFilters();
  renderTaxonomyGrid();
  renderProvenance();
  renderModality();
  renderPipeline();
  renderBenchmarks();
  populateExplorerDropdowns();
  renderExplorer();
  renderFigures();
  renderRoadmap();
}

/* ---------------- Event Wiring & Scroll-Spy ---------------- */
function initEvents() {
  $("#lang-toggle").onclick = () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("gw-lang", state.lang);
    renderAll();
  };

  const menuBtn = $("#menu-toggle");
  const drawer = $("#mobile-drawer");
  menuBtn.onclick = () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  $$("#mobile-drawer a").forEach(a => a.onclick = () => {
    drawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  });

  // Explorer inputs
  $("#exp-search").oninput = e => { state.expSearch = e.target.value; state.expPage = 1; renderExplorer(); };
  $("#exp-prov").onchange = e => { state.expProv = e.target.value; state.expPage = 1; renderExplorer(); };
  $("#exp-mat").onchange = e => { state.expMat = e.target.value; state.expPage = 1; renderExplorer(); };
  $("#exp-sort").onchange = e => { state.expSort = e.target.value; state.expPage = 1; renderExplorer(); };
  $("#exp-prev").onclick = () => { if (state.expPage > 1) { state.expPage--; renderExplorer(); } };
  $("#exp-next").onclick = () => { state.expPage++; renderExplorer(); };

  // Lightbox controls
  $("#lb-prev").onclick = () => openLightbox(state.lbIndex - 1);
  $("#lb-next").onclick = () => openLightbox(state.lbIndex + 1);
  $("#lb-close").onclick = () => $("#lightbox").close();
  $("#lightbox").addEventListener("click", e => { if (e.target === $("#lightbox")) $("#lightbox").close(); });
  document.addEventListener("keydown", e => {
    if (!$("#lightbox").open) return;
    if (e.key === "ArrowLeft") openLightbox(state.lbIndex - 1);
    if (e.key === "ArrowRight") openLightbox(state.lbIndex + 1);
  });

  // Citation & sources modals
  const openCite = () => $("#cite-modal").showModal();
  $("#btn-cite").onclick = openCite;
  $("#btn-cite-footer").onclick = openCite;
  $("#cite-close").onclick = () => $("#cite-modal").close();
  $("#cite-modal").addEventListener("click", e => { if (e.target === $("#cite-modal")) $("#cite-modal").close(); });
  $("#btn-copy-bib").onclick = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX);
      showToast(I18N[state.lang].copiedMsg);
    } catch {
      showToast("Copy failed — please select manually");
    }
  };

  $("#btn-sources").onclick = () => $("#source-modal").showModal();
  $("#src-close").onclick = () => $("#source-modal").close();
  $("#source-modal").addEventListener("click", e => { if (e.target === $("#source-modal")) $("#source-modal").close(); });

  // Scroll spy for sticky nav
  const navLinks = $$("#main-nav a");
  const sections = navLinks.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = "#" + en.target.id;
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
      }
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  sections.forEach(s => io.observe(s));
}

async function boot() {
  initEvents();
  renderAll();
  try {
    const [resData, segData] = await Promise.all([
      fetch("data/research_data.json").then(r => r.json()),
      fetch("data/w80_segments.json").then(r => r.json())
    ]);
    state.research = resData;
    state.segments = segData;
    renderAll();
  } catch (err) {
    console.error("Failed to load research datasets:", err);
  }
}

boot();

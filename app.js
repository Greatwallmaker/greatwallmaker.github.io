import {
  I18N, STORY_STEPS, BASIS_PILLS, TAXONOMY, BOUNDARY_NOTE,
  MODALITY_CARDS, FLOW_STEPS, MASK_PROOF, EVIDENCE_CARDS,
  CORE_FIGURES, TRIVIEW_FIGURES, ROADMAP, LIT_DATA,
  V2_ABLATION, FULL_MATRIX, BIBTEX, SOURCES_HTML
} from "./data/content.js";

const ALL_FIGS = [...CORE_FIGURES, ...TRIVIEW_FIGURES];

const state = {
  lang: localStorage.getItem("gw-lang") === "en" ? "en" : "zh",
  modId: "overhead",
  lbIdx: 0,
  segments: [],
  expSearch: "",
  expProv: "all",
  expMat: "all",
  expPage: 1,
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const T = (o) => (typeof o === "string" ? o : o?.[state.lang] ?? o?.zh ?? "");

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

function applyI18n() {
  const d = I18N[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = d.pageTitle;
  $$("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (d[k] != null) el.innerHTML = d[k];
  });
  $$(".lang-opt").forEach(el => el.classList.toggle("active", el.dataset.lang === state.lang));
  $("#exp-search").placeholder = d.searchPh;
  $("#bibtex-box").textContent = BIBTEX;
  $("#source-list").innerHTML = SOURCES_HTML[state.lang];
}

function renderStory() {
  $("#story-grid").innerHTML = STORY_STEPS.map(s => `
    <article class="story-card">
      <span class="story-num">${s.num}</span>
      <h3>${T(s.title)}</h3>
      <p>${T(s.desc)}</p>
    </article>
  `).join("");
}

function renderTaxonomy() {
  $("#basis-strip").innerHTML = BASIS_PILLS.map(b => `
    <div class="basis-pill">
      <strong>${T(b.title)}</strong>
      <span>${T(b.desc)}</span>
    </div>
  `).join("");

  $("#tax-grid").innerHTML = TAXONOMY.map(t => `
    <article class="tax-card ${t.isAux ? "is-aux" : ""} ${t.isNew ? "is-new" : ""}">
      <div class="tax-head">
        <div class="tax-left">
          <span class="code-pill">${t.code}</span>
          <h3>${T(t.name)}</h3>
        </div>
        <span class="tax-badge ${t.hi ? "hi" : ""}">${T(t.badge)}</span>
      </div>
      <p>${T(t.desc)}</p>
      <div class="tax-meta">
        <span class="mini-chip">${T(t.mat)}</span>
        <span class="mini-chip sensor">${T(t.sensor)}</span>
      </div>
    </article>
  `).join("");

  $("#boundary-note").innerHTML = T(BOUNDARY_NOTE);

  const maxN = Math.max(...LIT_DATA.map(x => x.n));
  $("#drawer-lit-body").innerHTML = `
    <div class="drawer-two-col">
      <div>
        <strong>${state.lang === "zh" ? "400 篇文献 771 条纯长城记录归并频次" : "Merged Frequency (771 Pure-GW Records)"}</strong>
        <div class="bar-list">
          ${LIT_DATA.map(r => `
            <div class="bar-row">
              <span>${T(r)}</span>
              <div class="bar-track"><div class="bar-fill ${r.acc ? "acc" : ""}" style="width:${(r.n/maxN*100).toFixed(1)}%"></div></div>
              <span class="bar-val">${r.n}</span>
            </div>
          `).join("")}
        </div>
      </div>
      <div>
        <strong>${state.lang === "zh" ? "核心对标标准与公开基准" : "Aligned Codes & Public Benchmarks"}</strong>
        <p style="font-size:13.5px;color:var(--ink-soft);margin:10px 0 0;line-height:1.75">
          ${state.lang === "zh"
            ? "• <strong>京标 DB11/T 2491—2025</strong>（长城专项：损伤、变形、生物、地质环境）<br>• <strong>行标 WW/T 0040—2012</strong>（土遗址：片状剥蚀、掏蚀、裂隙、冲沟、人为破坏）<br>• <strong>国标 GB/T 30688—2014 &amp; ICOMOS-ISCS (2008)</strong>（砖石残缺、剥落、酥碱泛盐、生物侵蚀）<br>• <strong>视觉基准衔接</strong>：山海关（361 图）、MSD-Det（1,082 迁移图，零测试泄漏）、自有 UAV V2.1（147 ROI）与长城小站（957 图）。"
            : "• <strong>DB11/T 2491—2025</strong> (Great Wall survey code)<br>• <strong>WW/T 0040—2012</strong> (Earthen heritage: scaling, undercutting, cracks, gullies)<br>• <strong>GB/T 30688 &amp; ICOMOS-ISCS</strong> (Masonry loss, spalling, salt decay, biocolonization)<br>• <strong>CV Benchmarks</strong>: Shanhaiguan (361), MSD-Det (1,082 train-only transfer), UAV V2.1 (147), Xiaozhan (957)."}
        </p>
      </div>
    </div>
  `;
}

function renderModality() {
  $("#mod-selector").innerHTML = MODALITY_CARDS.map(m => `
    <button type="button" class="mod-btn ${state.modId === m.id ? "active" : ""}" data-id="${m.id}">
      <strong>${T(m.title)}</strong>
      <small>${T(m.spec)}</small>
    </button>
  `).join("");
  $$("#mod-selector button").forEach(b => b.onclick = () => { state.modId = b.dataset.id; renderModality(); });

  const cur = MODALITY_CARDS.find(m => m.id === state.modId) || MODALITY_CARDS[0];
  $("#mod-stage").innerHTML = `
    <div class="mod-stage-top">
      <div>
        <h3>${T(cur.title)}</h3>
        <p>${T(cur.summary)}</p>
      </div>
      <span class="mod-stat">${T(cur.stat)}</span>
    </div>
    <div class="lightboard">
      ${TAXONOMY.map(t => {
        const isOn = cur.active.has(t.code);
        const [rz, re] = cur.reasons[t.code];
        return `
          <div class="lb-pill ${isOn ? "on" : "off"}">
            <div class="lb-pill-left">
              <strong>${t.code} ${T(t.name)}</strong>
              <span>${state.lang === "zh" ? rz : re}</span>
            </div>
            <span class="lb-status">${isOn ? (state.lang === "zh" ? "负责识别" : "ACTIVE") : (state.lang === "zh" ? "物理屏蔽" : "MASKED")}</span>
          </div>
        `;
      }).join("")}
    </div>
  `;

  const ths = state.lang === "zh"
    ? ["病害", "亚米卫星", "无人机 DOM", "无人机倾斜", "地面近景", "3D LiDAR"]
    : ["Class", "Sub-m Sat", "UAV DOM", "UAV Oblique", "Ground", "3D LiDAR"];
  $("#full-matrix-table").innerHTML = `
    <thead><tr>${ths.map((h, i) => `<th class="${i ? "num" : ""}">${h}</th>`).join("")}</tr></thead>
    <tbody>
      ${FULL_MATRIX.map(r => `<tr><td><strong>${r[0]}</strong></td>${r.slice(1).map(c => `<td class="num">${c}</td>`).join("")}</tr>`).join("")}
    </tbody>
  `;
}

function renderFramework() {
  $("#flow-steps").innerHTML = FLOW_STEPS.map(s => `
    <article class="flow-box ${s.core ? "core" : ""}">
      <span class="flow-tag">${s.tag}</span>
      <h3>${T(s.title)}</h3>
      <p>${T(s.desc)}</p>
      <div class="flow-foot">${T(s.foot)}</div>
    </article>
  `).join("");

  $("#mask-proof-banner").innerHTML = T(MASK_PROOF);

  $("#drawer-alg-body").innerHTML = `
    <pre class="code-box"># Dual Masking (Label × Physical Sensor Visibility)
M_{i,c} = 1(Y_{i,c} ∈ {0, 1}) · V_{platform(i), c},   V ∈ {0, 1}^{P × 9}
x_i = concat([L2_pool(DINOv3-L/16), L2_pool(OpenCLIP-L/14-336)]) ∈ ℝ^6144
# v1.0 Single-Image Best: M6 = 0.5·M4(Linear) + 0.5·M5b(FiLM MLP + ASL + MSD-Det) → AUROC 0.9365 / AP 0.8257
# v2.0 Segment Best:      S7 = SV-MMLL v2.0 Hybrid (Physical-Gated Attention)     → Macro-8 AUROC 0.8860 / AP 0.9327</pre>
    <div class="table-wrap">
      <table class="clean-table">
        <thead>
          <tr>
            <th>${state.lang === "zh" ? "v2.0 模型配置（26 空间块严格 5 折）" : "v2.0 Config (26-Block Strict 5-Fold)"}</th>
            <th class="num">Macro-8 AUROC</th>
            <th class="num">Macro-8 AP</th>
            <th>${state.lang === "zh" ? "核心结论" : "Takeaway"}</th>
          </tr>
        </thead>
        <tbody>
          ${V2_ABLATION.map(r => `
            <tr style="${r.best ? "background:var(--accent-soft);font-weight:700" : ""}">
              <td><code>${r.id}</code> ${state.lang === "zh" ? r.zh : r.en}</td>
              <td class="num">${r.auc8}</td>
              <td class="num">${r.ap8}</td>
              <td>${T(r.note)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderFigCards(el, figs) {
  el.innerHTML = figs.map(f => {
    const idx = ALL_FIGS.findIndex(x => x.id === f.id);
    return `
      <article class="fig-card" data-idx="${idx}" tabindex="0">
        <div class="fig-thumb"><img src="${f.src}" alt="${T(f.title)}" loading="lazy"></div>
        <div class="fig-body">
          <span class="mini-tag ${f.isNew ? "new" : ""}">${T(f.tag)}</span>
          <h4>${T(f.title)}</h4>
          <p>${T(f.cap)}</p>
        </div>
      </article>
    `;
  }).join("");
  $$(".fig-card", el).forEach(card => {
    const go = () => openLb(Number(card.dataset.idx));
    card.onclick = go;
    card.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } };
  });
}

function renderResults() {
  $("#evidence-grid").innerHTML = EVIDENCE_CARDS.map(e => `
    <article class="ev-card">
      <div class="ev-num">${e.num}</div>
      <h3>${T(e.title)}</h3>
      <p>${T(e.desc)}</p>
    </article>
  `).join("");

  renderFigCards($("#fig-grid"), CORE_FIGURES);
  renderFigCards($("#triview-fig-grid"), TRIVIEW_FIGURES);

  $("#roadmap-grid").innerHTML = ROADMAP.map(r => `
    <article class="rm-card ${r.live ? "live" : ""}">
      <span class="rm-status">${T(r.status)}</span>
      <h4>${T(r.title)}</h4>
      <p>${T(r.desc)}</p>
    </article>
  `).join("");
}

function renderExplorer() {
  const d = I18N[state.lang];
  $("#exp-prov").innerHTML = `
    <option value="all">${d.allProv}</option>
    <option value="甘肃">${state.lang === "zh" ? "甘肃 (691)" : "Gansu (691)"}</option>
    <option value="河北">${state.lang === "zh" ? "河北 (474)" : "Hebei (474)"}</option>
    <option value="山西">${state.lang === "zh" ? "山西 (36)" : "Shanxi (36)"}</option>
  `;
  $("#exp-prov").value = state.expProv;

  $("#exp-mat").innerHTML = `
    <option value="all">${d.allMat}</option>
    <option value="土墙">${state.lang === "zh" ? "土墙 (727)" : "Earthen (727)"}</option>
    <option value="石墙">${state.lang === "zh" ? "石墙 (409)" : "Stone (409)"}</option>
    <option value="砖墙">${state.lang === "zh" ? "砖墙 (65)" : "Brick (65)"}</option>
  `;
  $("#exp-mat").value = state.expMat;

  if (!state.segments.length) return;
  const q = state.expSearch.trim().toLowerCase();
  const rows = state.segments.filter(s =>
    (state.expProv === "all" || s.p === state.expProv) &&
    (state.expMat === "all" || s.m === state.expMat) &&
    (!q || s.id.toLowerCase().includes(q) || s.c.toLowerCase().includes(q))
  );
  const perPage = 8;
  const pages = Math.max(1, Math.ceil(rows.length / perPage));
  state.expPage = Math.min(state.expPage, pages);
  const slice = rows.slice((state.expPage - 1) * perPage, state.expPage * perPage);

  $("#exp-count").textContent = `${rows.length} / ${state.segments.length}`;
  $("#exp-page-info").textContent = `${state.expPage} / ${pages}`;
  $("#exp-prev").disabled = state.expPage <= 1;
  $("#exp-next").disabled = state.expPage >= pages;

  const matEn = { "土墙": "Earthen", "石墙": "Stone", "砖墙": "Brick" };
  const provEn = { "甘肃": "Gansu", "河北": "Hebei", "山西": "Shanxi" };
  const f = v => (v == null ? "—" : v.toFixed(2));

  $("#exp-tbody").innerHTML = slice.map(s => `
    <tr>
      <td><code>${s.id}</code><br><small style="color:var(--ink-muted)">${state.lang === "zh" ? `${s.p} · ${s.c}` : `${provEn[s.p] || s.p} · ${s.c}`}</small></td>
      <td>${state.lang === "zh" ? s.m : matEn[s.m]}</td>
      <td class="num">${f(s.f[0])}</td>
      <td class="num">${f(s.f[1])}</td>
      <td class="num">${f(s.f[4])}</td>
      <td class="num">${f(s.f[5])}</td>
      <td class="num">${f(s.f[7])}</td>
      <td class="num">${f(s.f[8])}</td>
      <td class="num">${s.gap == null ? "—" : (s.gap * 100).toFixed(1) + "%"}</td>
    </tr>
  `).join("");
}

function openLb(idx) {
  state.lbIdx = (idx + ALL_FIGS.length) % ALL_FIGS.length;
  const f = ALL_FIGS[state.lbIdx];
  $("#lb-tag").textContent = T(f.tag);
  $("#lb-title").textContent = T(f.title);
  $("#lb-img").src = f.src;
  $("#lb-img").alt = T(f.title);
  $("#lb-cap").textContent = T(f.cap);
  const dlg = $("#lightbox");
  if (!dlg.open) dlg.showModal();
}

function renderAll() {
  applyI18n();
  renderStory();
  renderTaxonomy();
  renderModality();
  renderFramework();
  renderResults();
  renderExplorer();
}

function init() {
  $("#lang-toggle").onclick = () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("gw-lang", state.lang);
    renderAll();
  };

  const menuBtn = $("#menu-toggle"), drawer = $("#mobile-drawer");
  menuBtn.onclick = () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  $$("#mobile-drawer a").forEach(a => a.onclick = () => { drawer.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); });

  $("#lb-prev").onclick = () => openLb(state.lbIdx - 1);
  $("#lb-next").onclick = () => openLb(state.lbIdx + 1);
  $("#lb-close").onclick = () => $("#lightbox").close();
  $("#lightbox").onclick = e => { if (e.target === $("#lightbox")) $("#lightbox").close(); };

  const openCite = () => $("#cite-modal").showModal();
  $("#btn-cite").onclick = openCite;
  $("#btn-cite-foot").onclick = openCite;
  $("#cite-close").onclick = () => $("#cite-modal").close();
  $("#cite-modal").onclick = e => { if (e.target === $("#cite-modal")) $("#cite-modal").close(); };
  $("#btn-copy-bib").onclick = async () => {
    try { await navigator.clipboard.writeText(BIBTEX); toast(I18N[state.lang].copied); } catch {}
  };

  $("#btn-sources").onclick = () => $("#source-modal").showModal();
  $("#src-close").onclick = () => $("#source-modal").close();
  $("#source-modal").onclick = e => { if (e.target === $("#source-modal")) $("#source-modal").close(); };

  $("#exp-search").oninput = e => { state.expSearch = e.target.value; state.expPage = 1; renderExplorer(); };
  $("#exp-prov").onchange = e => { state.expProv = e.target.value; state.expPage = 1; renderExplorer(); };
  $("#exp-mat").onchange = e => { state.expMat = e.target.value; state.expPage = 1; renderExplorer(); };
  $("#exp-prev").onclick = () => { if (state.expPage > 1) { state.expPage--; renderExplorer(); } };
  $("#exp-next").onclick = () => { state.expPage++; renderExplorer(); };

  // Lazy-load 1,201 segment JSON only when the user opens the Explorer drawer!
  $("#drawer-explorer").addEventListener("toggle", async e => {
    if (e.target.open && !state.segments.length) {
      try {
        state.segments = await fetch("data/w80_segments.json").then(r => r.json());
        renderExplorer();
      } catch {}
    }
  });

  // Scroll spy
  const links = $$("#main-nav a");
  const secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = "#" + en.target.id;
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
      }
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  secs.forEach(s => io.observe(s));

  renderAll();
}

init();

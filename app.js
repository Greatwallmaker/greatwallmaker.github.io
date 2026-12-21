import {
  I18N, FLOW_DATA, FIGURES, MILESTONES,
  V2_ABLATION, LIT_COUNTS, BIBTEX, SOURCES_HTML
} from "./data/content.js";
import { nationalMap } from "./map.js";

const state = {
  lang: localStorage.getItem("gw-lang") === "en" ? "en" : "zh",
  selectedId: null, // e.g., "D3" or "M1" or null (overview)
  hoverId: null,
  figTab: "all",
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
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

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

/* ---------------- Master Interactive SVG Flowchart ---------------- */
function buildFlowchartSVG() {
  const svg = $("#master-flowchart");
  const lang = state.lang;
  const headers = FLOW_DATA.headers[lang];
  const modMap = Object.fromEntries(FLOW_DATA.modalities.map(m => [m.id, m]));
  const grpMap = Object.fromEntries(FLOW_DATA.groups.map(g => [g.id, g]));
  const fontMain = "PingFang SC, Microsoft YaHei, -apple-system, sans-serif";

  const out = [];
  out.push(`<defs>
    <marker id="arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94a3b8"/>
    </marker>
    <marker id="arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0d9488"/>
    </marker>
    <marker id="arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/>
    </marker>
    <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
    <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
  </defs>`);

  // Clean white canvas background (important for PNG export!)
  out.push(`<rect x="0" y="0" width="1320" height="856" fill="#ffffff"/>`);

  // Subtle column backdrops
  headers.forEach(h => {
    out.push(`<rect x="${h.x}" y="14" width="${h.w}" height="40" rx="8" fill="${h.bg}"/>`);
    out.push(`<text x="${h.x + h.w / 2}" y="39" text-anchor="middle" fill="#ffffff" font-family="${fontMain}" font-size="14" font-weight="700">${esc(h.text)}</text>`);
  });

  // 1) Edges: Col 1 -> Col 2 via clean collector bus at x=266
  out.push(`<g class="edges-p2g">`);
  out.push(`<line x1="266" y1="133" x2="266" y2="653" stroke="#cbd5e1" stroke-width="2" class="fc-edge" data-static="1"/>`);
  FLOW_DATA.provenance.forEach(p => {
    const py = p.y + p.h / 2;
    out.push(`<line x1="248" y1="${py}" x2="266" y2="${py}" stroke="#cbd5e1" stroke-width="2" class="fc-edge" data-from="${p.id}"/>`);
  });
  FLOW_DATA.groups.forEach(g => {
    const gy = g.y + g.h / 2;
    out.push(`<line x1="266" y1="${gy}" x2="282" y2="${gy}" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-slate)" class="fc-edge" data-to="${g.id}"/>`);
  });
  out.push(`</g>`);

  // 2) Edges: Col 2 (Groups) -> Col 3 (Small Classes) clean elbows
  out.push(`<g class="edges-g2c">`);
  FLOW_DATA.classes.forEach(c => {
    const g = grpMap[c.gid];
    const gy = g.y + g.h / 2;
    const cy = c.y + 27;
    const d = `M 470 ${gy} C 488 ${gy}, 488 ${cy}, 504 ${cy}`;
    out.push(`<path d="${d}" fill="none" stroke="${g.stroke}" stroke-width="1.8" opacity="0.65" class="fc-edge" data-from="${g.id}" data-to="${c.code}"/>`);
  });
  out.push(`</g>`);

  // 3) Edges: Col 3 (Small Classes) -> Col 4 (Modalities) smooth curved flow lines
  const markerOf = { M1: "arr-teal", M2: "arr-orange", M3: "arr-green", M4: "arr-blue" };
  out.push(`<g class="edges-c2m">`);
  FLOW_DATA.classes.forEach(c => {
    const cy = c.y + 27;
    c.mods.forEach((mid, idx) => {
      const m = modMap[mid];
      // Spread arrival anchor along modality left edge cleanly
      const anchorOffset = ((idx + 1) / (c.mods.length + 1) - 0.5) * 44;
      const my = Math.max(m.y + 22, Math.min(m.y + m.h - 22, m.y + m.h / 2 + (cy - (m.y + m.h / 2)) * 0.16 + anchorOffset * 0.25));
      const d = `M 950 ${cy} C 974 ${cy}, 970 ${my.toFixed(1)}, 992 ${my.toFixed(1)}`;
      out.push(`<path d="${d}" fill="none" stroke="${m.stroke}" stroke-width="1.5" opacity="0.34" marker-end="url(#${markerOf[mid]})" class="fc-edge" data-from="${c.code}" data-to="${mid}"/>`);
    });
  });
  out.push(`</g>`);

  // 4) Downward arrow from Col 4 to Bottom Fusion Bar
  out.push(`<line x1="1149" y1="712" x2="1149" y2="740" stroke="#64748b" stroke-width="2.2" marker-end="url(#arr-slate)"/>`);

  // 5) Nodes: Col 1 Provenance
  FLOW_DATA.provenance.forEach(p => {
    const lines = p.lines[lang];
    out.push(`<g class="fc-node" data-id="${p.id}" data-kind="prov">`);
    out.push(`<rect class="card-bg" x="16" y="${p.y}" width="232" height="${p.h}" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>`);
    out.push(`<rect x="16" y="${p.y}" width="4" height="${p.h}" rx="2" fill="#0f766e"/>`);
    out.push(`<text x="30" y="${p.y + 26}" fill="#0f172a" font-family="${fontMain}" font-size="13.5" font-weight="700">${esc(T(p.title))}</text>`);
    lines.forEach((ln, i) => {
      out.push(`<text x="28" y="${p.y + 52 + i * 24}" fill="#475569" font-family="${fontMain}" font-size="11.4">${esc(ln)}</text>`);
    });
    out.push(`</g>`);
  });

  // 6) Nodes: Col 2 Disease Groups
  FLOW_DATA.groups.forEach(g => {
    const midY = g.y + g.h / 2;
    out.push(`<g class="fc-node" data-id="${g.id}" data-kind="group">`);
    out.push(`<rect class="card-bg" x="284" y="${g.y}" width="186" height="${g.h}" rx="10" fill="${g.fill}" stroke="${g.stroke}" stroke-width="1.5"/>`);
    if (g.h <= 60) {
      out.push(`<text x="377" y="${midY - 3}" text-anchor="middle" fill="${g.accent}" font-family="${fontMain}" font-size="14" font-weight="700">${esc(T(g.title))}</text>`);
      out.push(`<text x="377" y="${midY + 15}" text-anchor="middle" fill="#475569" font-family="${fontMain}" font-size="11.5">${esc(T(g.sub))}</text>`);
    } else {
      out.push(`<text x="377" y="${midY - 6}" text-anchor="middle" fill="${g.accent}" font-family="${fontMain}" font-size="15" font-weight="700">${esc(T(g.title))}</text>`);
      out.push(`<text x="377" y="${midY + 16}" text-anchor="middle" fill="#475569" font-family="${fontMain}" font-size="12">${esc(T(g.sub))}</text>`);
    }
    out.push(`</g>`);
  });

  // 7) Nodes: Col 3 10 Specific Classes
  FLOW_DATA.classes.forEach(c => {
    out.push(`<g class="fc-node" data-id="${c.code}" data-kind="class">`);
    out.push(`<rect class="card-bg" x="506" y="${c.y}" width="444" height="54" rx="9" fill="${c.fill}" stroke="${c.color}" stroke-width="1.35"/>`);
    out.push(`<rect x="506" y="${c.y}" width="5" height="54" rx="2.5" fill="${c.color}"/>`);
    out.push(`<text x="522" y="${c.y + 22}" fill="#0f172a" font-family="${fontMain}" font-size="13.5" font-weight="700">${esc(T(c.name))}</text>`);
    out.push(`<text x="522" y="${c.y + 42}" fill="#475569" font-family="${fontMain}" font-size="11.5">${esc(T(c.basis))}</text>`);
    // Tiny right-aligned modality tags inside each class card for instant readability!
    const tagLabels = { M1: "DOM/卫", M2: "倾斜", M3: "地面", M4: "3D" };
    const tagEn = { M1: "DOM", M2: "UAV", M3: "GND", M4: "3D" };
    let rx = 942;
    [...c.mods].reverse().forEach(mid => {
      const m = modMap[mid];
      const lbl = lang === "zh" ? tagLabels[mid] : tagEn[mid];
      const tw = lbl.length > 3 ? 44 : 34;
      rx -= tw;
      out.push(`<rect x="${rx}" y="${c.y + 8}" width="${tw}" height="18" rx="4" fill="${m.fill}" stroke="${m.stroke}" stroke-width="0.9"/>`);
      out.push(`<text x="${rx + tw / 2}" y="${c.y + 20.5}" text-anchor="middle" fill="${m.stroke}" font-family="${fontMain}" font-size="10" font-weight="700">${lbl}</text>`);
      rx -= 4;
    });
    out.push(`</g>`);
  });

  // 8) Nodes: Col 4 4 Sensing Modalities
  FLOW_DATA.modalities.forEach(m => {
    out.push(`<g class="fc-node" data-id="${m.id}" data-kind="mod">`);
    out.push(`<rect class="card-bg" x="994" y="${m.y}" width="310" height="${m.h}" rx="11" fill="${m.fill}" stroke="${m.stroke}" stroke-width="1.6"/>`);
    out.push(`<rect x="994" y="${m.y}" width="310" height="32" rx="10" fill="${m.badgeBg}"/>`);
    out.push(`<rect x="994" y="${m.y + 22}" width="310" height="10" fill="${m.badgeBg}"/>`);
    out.push(`<text x="1008" y="${m.y + 21}" fill="#ffffff" font-family="${fontMain}" font-size="13.5" font-weight="700">${esc(T(m.title))}</text>`);
    const actLines = m.activeLines[lang];
    out.push(`<text x="1008" y="${m.y + 53}" fill="#334155" font-family="${fontMain}" font-size="11.8" font-weight="600">${esc(T(m.spec))}</text>`);
    actLines.forEach((al, idx) => {
      out.push(`<text x="1008" y="${m.y + 78 + idx * 20}" fill="#0f172a" font-family="${fontMain}" font-size="11.5" font-weight="700">${esc(al)}</text>`);
    });
    const maskY = actLines.length > 1 ? m.y + 124 : m.y + 108;
    out.push(`<text x="1008" y="${maskY}" fill="#64748b" font-family="${fontMain}" font-size="11.4">${esc(T(m.maskTxt))}</text>`);
    out.push(`</g>`);
  });

  // 9) Bottom Convergence Banner (SV-MMLL Fusion)
  const bb = FLOW_DATA.bottomBar[lang];
  out.push(`<g class="fc-bottom">
    <rect x="16" y="746" width="1288" height="92" rx="12" fill="#0f172a"/>
    <rect x="16" y="746" width="6" height="92" rx="3" fill="#14b8a6"/>
    <text x="38" y="778" fill="#ffffff" font-family="${fontMain}" font-size="15.5" font-weight="700">${esc(bb.title)}</text>
    <text x="38" y="805" fill="#cbd5e1" font-family="${fontMain}" font-size="12.5">${esc(bb.sub)}</text>
    <text x="38" y="827" fill="#5eead4" font-family="JetBrains Mono, Consolas, monospace" font-size="12" font-weight="700">v1.0 Single AUROC 0.9365  ·  v2.0 1,201-Seg AP 0.9327 (D3 Unlocked 0.810)  ·  v3.0 8,703 km Full-Line Atlas Built</text>
  </g>`);

  svg.innerHTML = out.join("");
  wireFlowchartEvents();
  updateFlowchartHighlight();
}

function getRelatedIds(id) {
  if (!id) return null;
  const litNodes = new Set([id]);
  const litEdges = new Set();

  const cls = FLOW_DATA.classes.find(c => c.code === id);
  if (cls) {
    litNodes.add(cls.gid);
    FLOW_DATA.provenance.forEach(p => litNodes.add(p.id));
    cls.mods.forEach(mid => {
      litNodes.add(mid);
      litEdges.add(`${cls.code}->${mid}`);
    });
    litEdges.add(`${cls.gid}->${cls.code}`);
    litEdges.add(`to:${cls.gid}`);
    return { litNodes, litEdges, item: cls, kind: "class" };
  }

  const mod = FLOW_DATA.modalities.find(m => m.id === id);
  if (mod) {
    FLOW_DATA.classes.forEach(c => {
      if (c.mods.includes(mod.id)) {
        litNodes.add(c.code);
        litNodes.add(c.gid);
        litEdges.add(`${c.code}->${mod.id}`);
        litEdges.add(`${c.gid}->${c.code}`);
        litEdges.add(`to:${c.gid}`);
      }
    });
    FLOW_DATA.provenance.forEach(p => litNodes.add(p.id));
    return { litNodes, litEdges, item: mod, kind: "mod" };
  }

  const grp = FLOW_DATA.groups.find(g => g.id === id);
  if (grp) {
    FLOW_DATA.provenance.forEach(p => litNodes.add(p.id));
    litEdges.add(`to:${grp.id}`);
    FLOW_DATA.classes.filter(c => c.gid === grp.id).forEach(c => {
      litNodes.add(c.code);
      litEdges.add(`${grp.id}->${c.code}`);
      c.mods.forEach(mid => {
        litNodes.add(mid);
        litEdges.add(`${c.code}->${mid}`);
      });
    });
    return { litNodes, litEdges, item: grp, kind: "group" };
  }

  return null;
}

function updateFlowchartHighlight() {
  const svg = $("#master-flowchart");
  const activeId = state.hoverId || state.selectedId;
  const rel = getRelatedIds(activeId);

  svg.classList.toggle("has-focus", Boolean(rel));
  $$(".fc-node", svg).forEach(node => {
    const nid = node.dataset.id;
    node.classList.toggle("lit", rel ? rel.litNodes.has(nid) : false);
    node.classList.toggle("selected", nid === state.selectedId);
  });
  $$(".fc-edge", svg).forEach(edge => {
    if (!rel) { edge.classList.remove("lit"); return; }
    const f = edge.dataset.from, t = edge.dataset.to;
    const hit = (f && t && rel.litEdges.has(`${f}->${t}`)) || (t && !f && rel.litEdges.has(`to:${t}`)) || (f && !t && rel.litNodes.has(f)) || edge.dataset.static;
    edge.classList.toggle("lit", Boolean(hit));
  });

  // Update inspect strip
  const bar = $("#inspect-bar");
  if (!rel) {
    bar.innerHTML = `<div class="inspect-main"><span class="inspect-code">ALL</span><span>${I18N[state.lang].defaultInspect}</span></div>`;
    return;
  }
  if (rel.kind === "class") {
    const c = rel.item;
    const mNames = c.mods.map(mid => T(FLOW_DATA.modalities.find(m => m.id === mid).title)).join(" · ");
    bar.innerHTML = `
      <div class="inspect-main">
        <span class="inspect-code">${c.code}</span>
        <span class="inspect-title">${T(c.name)}</span>
        <span>${T(c.detail)}</span>
      </div>
      <span class="inspect-meta">${state.lang === "zh" ? "对应数据：" : "Data: "}${mNames}</span>
    `;
  } else if (rel.kind === "mod") {
    const m = rel.item;
    bar.innerHTML = `
      <div class="inspect-main">
        <span class="inspect-code">${m.id}</span>
        <span class="inspect-title">${T(m.title)}</span>
        <span>${T(m.detail)}</span>
      </div>
      <span class="inspect-meta">${T(m.maskTxt)}</span>
    `;
  } else if (rel.kind === "group") {
    const g = rel.item;
    bar.innerHTML = `
      <div class="inspect-main">
        <span class="inspect-code">${g.id}</span>
        <span class="inspect-title">${T(g.title)}</span>
        <span>${T(g.sub)}</span>
      </div>
    `;
  }
}

function wireFlowchartEvents() {
  const svg = $("#master-flowchart");
  $$(".fc-node", svg).forEach(node => {
    const id = node.dataset.id;
    if (node.dataset.kind === "prov") return;
    node.addEventListener("mouseenter", () => { state.hoverId = id; updateFlowchartHighlight(); });
    node.addEventListener("mouseleave", () => { state.hoverId = null; updateFlowchartHighlight(); });
    node.addEventListener("click", () => {
      state.selectedId = state.selectedId === id ? null : id;
      renderQuickPills();
      updateFlowchartHighlight();
    });
  });
}

function renderQuickPills() {
  const pills = [
    { id: null, zh: "全部总览", en: "All Overview" },
    { id: "M1", zh: "① 卫星/DOM", en: "① Sat/DOM" },
    { id: "M2", zh: "② 无人机倾斜", en: "② Oblique" },
    { id: "M3", zh: "③ 地面近景", en: "③ Ground" },
    { id: "M4", zh: "④ 3D LiDAR", en: "④ 3D LiDAR" },
    { id: "D3", zh: "聚焦 D3 掏蚀", en: "Focus D3" },
    { id: "A1", zh: "聚焦 A1 切割", en: "Focus A1" }
  ];
  $("#quick-pills").innerHTML = pills.map(p =>
    `<button type="button" class="q-pill ${state.selectedId === p.id ? "active" : ""}" data-id="${p.id ?? ""}">${T(p)}</button>`
  ).join("");
  $$("#quick-pills button").forEach(btn => btn.onclick = () => {
    state.selectedId = btn.dataset.id || null;
    state.hoverId = null;
    renderQuickPills();
    updateFlowchartHighlight();
  });
}

function exportFlowchartPNG() {
  const prevSel = state.selectedId, prevHov = state.hoverId;
  state.selectedId = null; state.hoverId = null;
  updateFlowchartHighlight();

  const svg = $("#master-flowchart");
  const xml = new XMLSerializer().serializeToString(svg);
  const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 2640;
    canvas.height = 1712;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    const a = document.createElement("a");
    a.download = "GW-PathoML-Research-Flowchart.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    toast(I18N[state.lang].pngSaved);
    state.selectedId = prevSel; state.hoverId = prevHov;
    updateFlowchartHighlight();
  };
  img.src = url;
}

/* ---------------- Figures, Milestones & Appendix ---------------- */
function renderFigures() {
  const tabs = [
    { id: "all", zh: "全部 6 图", en: "All (6)" },
    { id: "v3", zh: "v3.0 全线 8,703 km", en: "v3.0 8,703 km" },
    { id: "v2", zh: "v2.0 精标与 537 km", en: "v2.0 537 km" },
    { id: "v1", zh: "v1.0 单图基准", en: "v1.0 Single-Image" }
  ];
  $("#fig-tabs").innerHTML = tabs.map(t =>
    `<button type="button" class="${state.figTab === t.id ? "active" : ""}" data-tab="${t.id}">${T(t)}</button>`
  ).join("");
  $$("#fig-tabs button").forEach(b => b.onclick = () => { state.figTab = b.dataset.tab; renderFigures(); });

  const shown = FIGURES.filter(f => state.figTab === "all" || f.group === state.figTab);
  $("#fig-grid").innerHTML = shown.map(f => {
    const idx = FIGURES.findIndex(x => x.id === f.id);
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
  $$("#fig-grid .fig-card").forEach(card => {
    const open = () => openLb(Number(card.dataset.idx));
    card.onclick = open;
    card.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } };
  });
}

function openLb(idx) {
  state.lbIdx = (idx + FIGURES.length) % FIGURES.length;
  const f = FIGURES[state.lbIdx];
  $("#lb-tag").textContent = T(f.tag);
  $("#lb-title").textContent = T(f.title);
  $("#lb-img").src = f.src;
  $("#lb-img").alt = T(f.title);
  $("#lb-cap").textContent = T(f.cap);
  const dlg = $("#lightbox");
  if (!dlg.open) dlg.showModal();
}

function renderMilestonesAndAppendix() {
  $("#milestone-row").innerHTML = MILESTONES.map(m => `
    <article class="ms-card ${m.isNew ? "done-new" : ""}">
      <span class="ms-badge">${T(m.badge)}</span>
      <h3>${T(m.title)}</h3>
      <p>${T(m.desc)}</p>
    </article>
  `).join("");

  $("#drawer-metrics-body").innerHTML = `
    <div class="table-wrap" style="margin-bottom:16px">
      <table class="data-table">
        <thead>
          <tr>
            <th>${state.lang === "zh" ? "v2.0 消融模型（26 空间块严格 5 折）" : "v2.0 Ablation Config (26-Block 5-Fold)"}</th>
            <th class="num">Macro-8 AUROC</th>
            <th class="num">Macro-8 AP</th>
            <th>${state.lang === "zh" ? "核心结论" : "Takeaway"}</th>
          </tr>
        </thead>
        <tbody>
          ${V2_ABLATION.map(r => `
            <tr style="${r[0] === "S7" ? "background:#f0fdfa;font-weight:700" : ""}">
              <td><code>${r[0]}</code> ${state.lang === "zh" ? r[1] : r[2]}</td>
              <td class="num">${r[3]}</td>
              <td class="num">${r[4]}</td>
              <td>${r[5]}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <p style="margin:0;font-size:13px;color:var(--ink-soft)">
      <strong>${state.lang === "zh" ? "771 条纯长城文献实证归并频次：" : "771 Pure-GW Literature Counts: "}</strong>
      ${LIT_COUNTS.map(([k, v]) => `${k} (${v})`).join(" · ")}
    </p>
  `;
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
  const per = 8, pages = Math.max(1, Math.ceil(rows.length / per));
  state.expPage = Math.min(state.expPage, pages);
  const slice = rows.slice((state.expPage - 1) * per, state.expPage * per);

  $("#exp-count").textContent = `${rows.length} / ${state.segments.length}`;
  $("#exp-page").textContent = `${state.expPage} / ${pages}`;
  $("#exp-prev").disabled = state.expPage <= 1;
  $("#exp-next").disabled = state.expPage >= pages;

  const matEn = { "土墙": "Earthen", "石墙": "Stone", "砖墙": "Brick" };
  const provEn = { "甘肃": "Gansu", "河北": "Hebei", "山西": "Shanxi" };
  const f = v => (v == null ? "—" : v.toFixed(2));

  $("#exp-tbody").innerHTML = slice.map(s => `
    <tr>
      <td><code>${s.id}</code><br><small style="color:var(--ink-muted)">${state.lang === "zh" ? `${s.p} · ${s.c}` : `${provEn[s.p] || s.p} · ${s.c}`}</small></td>
      <td>${state.lang === "zh" ? s.m : matEn[s.m]}</td>
      <td class="num">${f(s.f[0])}</td><td class="num">${f(s.f[1])}</td>
      <td class="num">${f(s.f[4])}</td><td class="num">${f(s.f[5])}</td>
      <td class="num">${f(s.f[7])}</td><td class="num">${f(s.f[8])}</td>
      <td class="num">${s.gap == null ? "—" : (s.gap * 100).toFixed(1) + "%"}</td>
    </tr>
  `).join("");
}

function renderAll() {
  applyI18n();
  renderQuickPills();
  buildFlowchartSVG();
  renderFigures();
  renderMilestonesAndAppendix();
  renderExplorer();
  nationalMap.setLang(state.lang);
}

function init() {
  $("#lang-toggle").onclick = () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("gw-lang", state.lang);
    renderAll();
  };
  $("#btn-export-png").onclick = exportFlowchartPNG;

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

  $("#drawer-exp").addEventListener("toggle", async e => {
    if (e.target.open && !state.segments.length) {
      try { state.segments = await fetch("data/w80_segments.json").then(r => r.json()); renderExplorer(); } catch {}
    }
  });

  renderAll();
  nationalMap.init();
}

init();

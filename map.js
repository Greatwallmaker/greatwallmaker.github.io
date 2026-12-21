// Interactive National Great Wall Pathology Thematic Map (Leaflet Canvas, 5,865 official segments)
// Supports ultra-fast domestic Gaode basemaps (auto WGS-84 -> GCJ-02 zero-offset), Esri WGS-84, and 0ms Offline mode.

const P_CODES = ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "A1"];
const P_LABELS = {
  D1: { zh: "D1 坍塌断失", en: "D1 Collapse" },
  D2: { zh: "D2 砌体/垛口", en: "D2 Masonry" },
  D3: { zh: "D3 墙基掏蚀", en: "D3 Undercutting" },
  D4: { zh: "D4 墙体裂隙", en: "D4 Cracks" },
  D5: { zh: "D5 夯土冲沟", en: "D5 Gully" },
  D6: { zh: "D6 表面剥落", en: "D6 Spalling" },
  D7: { zh: "D7 酥碱泛盐", en: "D7 Efflorescence" },
  D8: { zh: "D8 植被入侵", en: "D8 Vegetation" },
  A1: { zh: "A1 人为切割", en: "A1 Anthro Cut" },
};

const DOM_COLORS = {
  "D1 坍塌断失": "#dc2626",
  "D2 砌体/垛口": "#4f46e5",
  "D3 墙基掏蚀": "#ea580c",
  "D4 墙体裂隙": "#d97706",
  "D5 夯土冲沟": "#b45309",
  "D6 表面剥落": "#ca8a04",
  "D7 酥碱泛盐": "#0891b2",
  "D8 植被入侵": "#16a34a",
  "A1 人为切割": "#9333ea",
  "无影像(未推断)": "#cbd5e1",
  "山险墙(自然天险)": "#94a3b8",
};

const TIER_INFO = {
  1: { color: "#dc2626", zh: "Tier 1a · W80 空+地+DOM+LiDAR 精标核", en: "Tier 1a · W80 Air+Gnd+DOM+LiDAR" },
  2: { color: "#ea580c", zh: "Tier 1b · 五省空+地扩容", en: "Tier 1b · 5-Province Air+Ground" },
  3: { color: "#0d9488", zh: "Tier 2 · 地面+亚米卫星", en: "Tier 2 · Ground + Sub-m Satellite" },
  4: { color: "#2563eb", zh: "Tier 3 · 仅地面小站（屏蔽 A1）", en: "Tier 3 · Ground Only (A1 Masked)" },
  5: { color: "#7c3aed", zh: "Tier 4 · 仅亚米卫星（屏蔽细粒度）", en: "Tier 4 · Sat Only (Facade Masked)" },
  6: { color: "#cbd5e1", zh: "Tier 5 · 无实景影像（诚实 NaN）", en: "Tier 5 · No Imagery (Honest NaN)" },
  0: { color: "#94a3b8", zh: "山险墙（自然天险）", en: "Natural Cliff Barrier" },
};

const HOTSPOTS = [
  { zh: "全线总览", en: "Full Line", bounds: [[36.2, 94.0], [42.6, 124.2]] },
  { zh: "河北金山岭 / 迁西", en: "Hebei Jinshanling", center: [40.42, 117.75], zoom: 9 },
  { zh: "北京八达岭", en: "Beijing Badaling", center: [40.36, 116.01], zoom: 10 },
  { zh: "山西广武 / 左云", en: "Shanxi Guangwu", center: [39.72, 112.78], zoom: 9 },
  { zh: "陕西榆林 / 靖边", en: "Shaanxi Yulin", center: [38.28, 109.72], zoom: 9 },
  { zh: "甘肃山丹 / 嘉峪关", en: "Gansu Hexi Corridor", center: [39.35, 100.35], zoom: 8 },
];

const BASEMAPS = [
  {
    id: "gaode_vec",
    crs: "gcj02",
    softFilter: true,
    zh: "高德浅色(秒开)", en: "Gaode Light (Fast)",
    url: "https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
    subdomains: "1234",
    attr: "&copy; 高德地图 (自动 GCJ-02 对齐)"
  },
  {
    id: "gaode_sat",
    crs: "gcj02",
    zh: "高德卫星(秒开)", en: "Gaode Sat (Fast)",
    url: "https://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}",
    refUrl: "https://webst0{s}.is.autonavi.com/appmaptile?style=8&x={x}&y={y}&z={z}",
    subdomains: "1234",
    attr: "&copy; 高德影像 (自动 GCJ-02 对齐)"
  },
  {
    id: "esri_gray",
    crs: "wgs84",
    zh: "Esri 浅灰", en: "Esri Light",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
    refUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
    attr: "Tiles &copy; Esri (WGS-84)"
  },
  {
    id: "offline_clean",
    crs: "wgs84",
    zh: "纯白极速(离线)", en: "Offline Canvas (0ms)",
    offline: true,
    attr: "Pure Local Vector (0 ms)"
  }
];

/* Exact standard WGS-84 -> GCJ-02 transform for zero-offset Gaode alignment */
const PI = Math.PI, A_AXIS = 6378245.0, EE = 0.00669342162296594323;
function _tLat(x, y) {
  let r = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
  r += (20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2 / 3;
  r += (20 * Math.sin(y * PI) + 40 * Math.sin(y / 3 * PI)) * 2 / 3;
  r += (160 * Math.sin(y / 12 * PI) + 320 * Math.sin(y * PI / 30)) * 2 / 3;
  return r;
}
function _tLon(x, y) {
  let r = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
  r += (20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2 / 3;
  r += (20 * Math.sin(x * PI) + 40 * Math.sin(x / 3 * PI)) * 2 / 3;
  r += (150 * Math.sin(x / 12 * PI) + 300 * Math.sin(x / 30 * PI)) * 2 / 3;
  return r;
}
function wgsToGcj(lat, lon) {
  const dLat = _tLat(lon - 105.0, lat - 35.0);
  const dLon = _tLon(lon - 105.0, lat - 35.0);
  const radLat = lat / 180.0 * PI;
  let magic = Math.sin(radLat);
  magic = 1 - EE * magic * magic;
  const sqrtMagic = Math.sqrt(magic);
  return [
    +(lat + (dLat * 180.0) / ((A_AXIS * (1 - EE)) / (magic * sqrtMagic) * PI)).toFixed(5),
    +(lon + (dLon * 180.0) / (A_AXIS / sqrtMagic * Math.cos(radLat) * PI)).toFixed(5)
  ];
}
function convertLinesToGcj(lines) {
  return lines.map(ls => ls.map(([lat, lon]) => wgsToGcj(lat, lon)));
}

function probColor(v) {
  if (v == null || Number.isNaN(v)) return "#cbd5e1";
  if (v >= 0.80) return "#991b1b";
  if (v >= 0.65) return "#dc2626";
  if (v >= 0.50) return "#ea580c";
  if (v >= 0.35) return "#f59e0b";
  if (v >= 0.20) return "#10b981";
  return "#0d9488";
}

function createMapController() {
  const mState = {
    lang: "zh",
    layer: "dominant",
    basemap: "gaode_vec",
    crs: "gcj02",
    prov: "all",
    mat: "all",
    search: "",
    hideCliff: true,
    loaded: false,
    records: [],
    selectedRec: null,
    selectedEvidence: null,
    selectedMicroIdx: -1, // -1 = whole official section overview, >=0 = specific 200m micro-segment
    evidenceCache: new Map(),
    apiAvailable: null,
    map: null,
    canvasRenderer: null,
    tileGroup: null,
    vectorGroup: null,
    highlightLayer: null,
    lineMap: new Map(),
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = (o) => (typeof o === "string" ? o : o?.[mState.lang] ?? o?.zh ?? "");

  function getCoords(rec) {
    return mState.crs === "gcj02" ? rec.g_gcj : rec.g;
  }

  function getStrokeColor(rec) {
    if (mState.layer === "dominant") return DOM_COLORS[rec.dm] || "#94a3b8";
    if (mState.layer === "tier") return (TIER_INFO[rec.tr] || TIER_INFO[0]).color;
    const idx = P_CODES.indexOf(mState.layer);
    if (idx >= 0) return probColor(rec.p[idx]);
    return "#0f766e";
  }

  function isObservable(rec) {
    if (mState.layer === "dominant") return rec.tr >= 1 && rec.tr <= 5;
    if (mState.layer === "tier") return true;
    const idx = P_CODES.indexOf(mState.layer);
    return idx >= 0 ? rec.p[idx] != null : true;
  }

  function currentWeight(isObs) {
    const z = mState.map ? mState.map.getZoom() : 5;
    const base = z >= 10 ? 5.2 : z >= 8 ? 3.8 : z >= 6 ? 3.2 : 2.6;
    return isObs ? base : Math.max(1.4, base - 1.0);
  }

  function setBasemap(id) {
    const bm = BASEMAPS.find(b => b.id === id) || BASEMAPS[0];
    const prevCrs = mState.crs;
    mState.basemap = bm.id;
    mState.crs = bm.crs;
    if (!mState.map) return;

    if (mState.tileGroup) mState.tileGroup.clearLayers();
    const mapEl = $("#gw-leaflet-map");
    mapEl.classList.toggle("gaode-soft", Boolean(bm.softFilter));
    mapEl.classList.toggle("offline-grid", Boolean(bm.offline));

    if (!bm.offline) {
      const opts = { attribution: bm.attr, maxZoom: 18 };
      if (bm.subdomains) opts.subdomains = bm.subdomains;
      L.tileLayer(bm.url, opts).addTo(mState.tileGroup);
      if (bm.refUrl) {
        const ropts = { maxZoom: 18, opacity: 0.78 };
        if (bm.subdomains) ropts.subdomains = bm.subdomains;
        L.tileLayer(bm.refUrl, ropts).addTo(mState.tileGroup);
      }
    }

    $$("#map-basemaps button").forEach(b => b.classList.toggle("active", b.dataset.bm === bm.id));

    // Seamlessly swap WGS-84 <-> GCJ-02 vector coordinates when CRS changes
    if (mState.loaded && prevCrs !== mState.crs) {
      mState.vectorGroup.eachLayer(poly => {
        if (poly._rec) poly.setLatLngs(getCoords(poly._rec));
      });
      if (mState.selectedRec) drawHighlight(mState.selectedRec);
    }
  }

  function renderControls() {
    const layers = [
      { id: "dominant", zh: "主导病害分布", en: "Dominant Disease" },
      { id: "tier", zh: "观测模态层级", en: "Modality Tier" },
      ...P_CODES.map(c => ({ id: c, zh: P_LABELS[c].zh, en: P_LABELS[c].en }))
    ];
    $("#map-layers").innerHTML = layers.map(l =>
      `<button type="button" class="m-pill ${mState.layer === l.id ? "active" : ""}" data-layer="${l.id}">${T(l)}</button>`
    ).join("");
    $$("#map-layers button").forEach(btn => btn.onclick = () => {
      mState.layer = btn.dataset.layer;
      renderControls();
      refreshStyles();
      renderLegend();
      renderInspector();
    });

    $("#map-basemaps").innerHTML = BASEMAPS.map(b =>
      `<button type="button" class="bm-btn ${mState.basemap === b.id ? "active" : ""}" data-bm="${b.id}">${T(b)}</button>`
    ).join("");
    $$("#map-basemaps button").forEach(btn => btn.onclick = () => setBasemap(btn.dataset.bm));

    $("#map-hotspots").innerHTML = HOTSPOTS.map((h, i) =>
      `<button type="button" class="hs-btn" data-hs="${i}">${T(h)}</button>`
    ).join("");
    $$("#map-hotspots button").forEach(btn => btn.onclick = () => {
      const h = HOTSPOTS[Number(btn.dataset.hs)];
      if (!mState.map) return;
      if (h.bounds) mState.map.fitBounds(h.bounds, { padding: [24, 24] });
      else {
        const pt = mState.crs === "gcj02" ? wgsToGcj(h.center[0], h.center[1]) : h.center;
        mState.map.setView(pt, h.zoom, { animate: true });
      }
    });

    const provEl = $("#map-prov");
    const provs = ["河北省", "甘肃省", "内蒙古自治区", "辽宁省", "山西省", "陕西省", "宁夏回族自治区", "北京市", "天津市"];
    const provEn = {
      "河北省": "Hebei", "甘肃省": "Gansu", "内蒙古自治区": "Inner Mongolia", "辽宁省": "Liaoning",
      "山西省": "Shanxi", "陕西省": "Shaanxi", "宁夏回族自治区": "Ningxia", "北京市": "Beijing", "天津市": "Tianjin"
    };
    provEl.innerHTML = `<option value="all">${mState.lang === "zh" ? "全部 9 省市" : "All 9 Provinces"}</option>` +
      provs.map(p => `<option value="${p}">${mState.lang === "zh" ? p : provEn[p]}</option>`).join("");
    provEl.value = mState.prov;

    const matEl = $("#map-mat");
    const mats = [
      ["all", "全部材质", "All Materials"],
      ["土墙", "土墙", "Earthen"],
      ["石墙", "石墙", "Stone"],
      ["砖墙", "砖墙", "Brick"],
      ["木障墙", "木障墙", "Timber"],
      ["山险墙", "山险墙(天险)", "Natural Cliff"],
    ];
    matEl.innerHTML = mats.map(([v, zh, en]) => `<option value="${v}">${mState.lang === "zh" ? zh : en}</option>`).join("");
    matEl.value = mState.mat;

    $("#map-search").placeholder = mState.lang === "zh"
      ? "搜索长城段名或县名（如 金山岭、迁西、山丹、榆林）..."
      : "Search wall name or county (e.g., 金山岭, 迁西, 山丹)...";
  }

  function matchesFilter(rec) {
    if (mState.hideCliff && mState.mat !== "山险墙" && rec.tr === 0) return false;
    if (mState.prov !== "all" && rec.pv !== mState.prov) return false;
    if (mState.mat !== "all" && rec.mt !== mState.mat) return false;
    const q = mState.search.trim().toLowerCase();
    if (q && !(rec.nm.toLowerCase().includes(q) || rec.ct.toLowerCase().includes(q) || rec.pv.toLowerCase().includes(q) || rec.id.includes(q))) {
      return false;
    }
    return true;
  }

  function rebuildVectors(autoFit = false) {
    if (!mState.map || !mState.loaded) return;
    mState.vectorGroup.clearLayers();
    mState.lineMap.clear();
    if (mState.highlightLayer) { mState.map.removeLayer(mState.highlightLayer); mState.highlightLayer = null; }

    let visCount = 0, obsCount = 0, kmSum = 0;
    const bounds = [];

    const filtered = mState.records.filter(matchesFilter);
    filtered.sort((a, b) => Number(isObservable(a)) - Number(isObservable(b)));

    for (const rec of filtered) {
      visCount++;
      kmSum += rec.km;
      const obs = isObservable(rec);
      if (obs) obsCount++;
      const coords = getCoords(rec);
      const poly = L.polyline(coords, {
        renderer: mState.canvasRenderer,
        color: getStrokeColor(rec),
        weight: currentWeight(obs),
        opacity: obs ? 0.94 : 0.45,
        lineCap: "round",
        lineJoin: "round",
      });
      poly._rec = rec;
      poly.on("click", () => selectSegment(rec, false));
      poly.on("mouseover", () => {
        const valTxt = formatLayerValue(rec);
        poly.bindTooltip(
          `<strong>${rec.nm}</strong><br>${rec.pv} · ${rec.ct} · ${rec.mt} · ${rec.km.toFixed(1)} km<br><span>${valTxt}</span>`,
          { sticky: true, direction: "top", opacity: 0.96 }
        ).openTooltip();
      });
      poly.addTo(mState.vectorGroup);
      mState.lineMap.set(rec.id, poly);
      if (autoFit && coords[0]?.[0]) bounds.push(coords[0][0]);
    }

    $("#map-stats-pill").textContent = mState.lang === "zh"
      ? `显示 ${visCount.toLocaleString()} 段 · ${kmSum.toFixed(0)} km · 有效观测 ${obsCount.toLocaleString()} 段`
      : `${visCount.toLocaleString()} segs · ${kmSum.toFixed(0)} km · ${obsCount.toLocaleString()} observable`;

    if (autoFit && bounds.length > 0 && bounds.length < 3000) {
      mState.map.fitBounds(L.latLngBounds(bounds), { padding: [32, 32], maxZoom: 10 });
    }
    if (mState.selectedRec && !mState.lineMap.has(mState.selectedRec.id)) {
      mState.selectedRec = null;
    } else if (mState.selectedRec) {
      drawHighlight(mState.selectedRec);
    }
    renderInspector(filtered);
  }

  function refreshStyles() {
    if (!mState.vectorGroup) return;
    let obsCount = 0, visCount = 0, kmSum = 0;
    mState.vectorGroup.eachLayer(poly => {
      const rec = poly._rec;
      if (!rec) return;
      visCount++; kmSum += rec.km;
      const obs = isObservable(rec);
      if (obs) obsCount++;
      poly.setStyle({
        color: getStrokeColor(rec),
        weight: currentWeight(obs),
        opacity: obs ? 0.94 : 0.42,
      });
    });
    $("#map-stats-pill").textContent = mState.lang === "zh"
      ? `显示 ${visCount.toLocaleString()} 段 · ${kmSum.toFixed(0)} km · 有效观测 ${obsCount.toLocaleString()} 段`
      : `${visCount.toLocaleString()} segs · ${kmSum.toFixed(0)} km · ${obsCount.toLocaleString()} observable`;
  }

  function formatLayerValue(rec) {
    if (mState.layer === "dominant") {
      return `${mState.lang === "zh" ? "主导病害：" : "Dominant: "}${rec.dm}${rec.dp != null ? ` (${(rec.dp * 100).toFixed(0)}%)` : ""}`;
    }
    if (mState.layer === "tier") return T(TIER_INFO[rec.tr] || TIER_INFO[0]);
    const idx = P_CODES.indexOf(mState.layer);
    const v = rec.p[idx];
    if (v == null) return mState.lang === "zh" ? `${mState.layer}：无可见传感器（物理屏蔽）` : `${mState.layer}: Physically Masked (NaN)`;
    return `${T(P_LABELS[mState.layer])}：${(v * 100).toFixed(1)}%`;
  }

  function drawHighlight(rec) {
    if (!mState.map) return;
    if (mState.highlightLayer) mState.map.removeLayer(mState.highlightLayer);
    mState.highlightLayer = L.polyline(getCoords(rec), {
      color: "#0f172a",
      weight: 7,
      opacity: 0.95,
      lineCap: "round",
    }).addTo(mState.map);
  }

  function openPhotoLightbox(title, tag, url, caption) {
    const dlg = $("#lightbox");
    if (!dlg) return;
    $("#lb-tag").textContent = tag || "REAL EVIDENCE";
    $("#lb-title").textContent = title || "";
    $("#lb-img").src = url;
    $("#lb-img").alt = title || "";
    $("#lb-cap").textContent = caption || "";
    if (!dlg.open) dlg.showModal();
  }

  async function loadSegmentEvidence(crcCode) {
    if (mState.apiAvailable === false) return null;
    if (mState.evidenceCache.has(crcCode)) return mState.evidenceCache.get(crcCode);
    try {
      const resp = await fetch(`api/segment/${encodeURIComponent(crcCode)}`);
      if (!resp.ok) {
        if (resp.status === 404) mState.apiAvailable = false;
        return null;
      }
      const ctype = resp.headers.get("content-type") || "";
      if (!ctype.includes("application/json")) {
        mState.apiAvailable = false;
        return null;
      }
      const data = await resp.json();
      mState.apiAvailable = true;
      mState.evidenceCache.set(crcCode, data);
      return data;
    } catch {
      mState.apiAvailable = false;
      return null;
    }
  }

  function selectSegment(rec, zoomTo = false) {
    mState.selectedRec = rec;
    mState.selectedMicroIdx = -1;
    mState.selectedEvidence = mState.evidenceCache.get(rec.id) || null;
    drawHighlight(rec);
    if (zoomTo && mState.map) {
      const pts = getCoords(rec).flat();
      if (pts.length) mState.map.fitBounds(L.latLngBounds(pts), { padding: [60, 60], maxZoom: 13 });
    }
    renderInspector();
    if (!mState.selectedEvidence && mState.apiAvailable !== false) {
      loadSegmentEvidence(rec.id).then(ev => {
        if (mState.selectedRec && mState.selectedRec.id === rec.id) {
          mState.selectedEvidence = ev;
          renderInspector();
        }
      });
    }
  }

  function renderLegend() {
    const el = $("#map-legend");
    if (!el) return;
    if (mState.layer === "dominant") {
      const keys = ["D8 植被入侵", "D1 坍塌断失", "D2 砌体/垛口", "D5 夯土冲沟", "A1 人为切割", "D4 墙体裂隙", "D6 表面剥落", "无影像(未推断)"];
      el.innerHTML = `<div class="lg-title">${mState.lang === "zh" ? "主导病害图例" : "Dominant Pathology"}</div>` +
        `<div class="lg-grid">${keys.map(k => `<span><i style="background:${DOM_COLORS[k]}"></i>${k}</span>`).join("")}</div>`;
    } else if (mState.layer === "tier") {
      const keys = [1, 2, 3, 4, 5, 6];
      el.innerHTML = `<div class="lg-title">${mState.lang === "zh" ? "观测模态覆盖层级" : "Sensing Modality Tier"}</div>` +
        `<div class="lg-col">${keys.map(k => `<span><i style="background:${TIER_INFO[k].color}"></i>${T(TIER_INFO[k])}</span>`).join("")}</div>`;
    } else {
      el.innerHTML = `
        <div class="lg-title">${T(P_LABELS[mState.layer])} ${mState.lang === "zh" ? "预测概率" : "Probability"}</div>
        <div class="lg-ramp"></div>
        <div class="lg-ramp-lbl"><span>0.0</span><span>0.35</span><span>0.65</span><span>1.0</span></div>
        <div class="lg-mask-note"><i style="background:#cbd5e1"></i>${mState.lang === "zh" ? "灰色 = 无可见传感器（物理屏蔽）" : "Gray = Sensor Masked (NaN)"}</div>
      `;
    }
  }

  function renderInspector(filteredList = null) {
    const panel = $("#map-inspector");
    if (!panel) return;
    const rec = mState.selectedRec;

    if (!rec) {
      const list = filteredList || mState.records.filter(matchesFilter);
      const totalKm = list.reduce((a, r) => a + r.km, 0);
      const obs = list.filter(r => r.tr >= 1 && r.tr <= 5);
      const samples = [
        mState.records.find(r => r.nm.includes("金山岭")) || mState.records.find(r => r.pv === "河北省" && r.tr === 1),
        mState.records.find(r => r.pv === "甘肃省" && r.tr === 1 && r.p[4] > 0.7),
        mState.records.find(r => r.pv === "山西省" && r.tr === 1) || mState.records.find(r => r.pv === "陕西省" && r.tr === 3),
      ].filter(Boolean);

      panel.innerHTML = `
        <div class="ins-empty">
          <span class="mini-tag">${mState.lang === "zh" ? "交互专题浏览器" : "INTERACTIVE ATLAS"}</span>
          <h4>${mState.lang === "zh" ? "点击地图上任意长城段查看 9 类病害画像" : "Click Any Great Wall Section on the Map"}</h4>
          <p>${mState.lang === "zh"
            ? `当前筛选范围包含 <strong>${list.length.toLocaleString()} 段</strong>（总长 <strong>${totalKm.toFixed(0)} km</strong>，有效实景推断 ${obs.length.toLocaleString()} 段）。支持切换高德极速底图/卫星图、9 类病害与省/材质筛选。`
            : `Showing <strong>${list.length.toLocaleString()} sections</strong> (<strong>${totalKm.toFixed(0)} km</strong>, ${obs.length.toLocaleString()} with visual inference). Switch layers, fast basemaps, or click a section below.`}</p>
          <div class="ins-quick-title">${mState.lang === "zh" ? "或点此直达典型案例：" : "Or jump to a representative section:"}</div>
          <div class="ins-samples">
            ${samples.map(s => `
              <button type="button" class="sample-btn" data-sid="${s.id}">
                <strong>${s.nm}</strong>
                <span>${s.pv} · ${s.ct} · ${s.mt} · ${s.dm}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
      $$(".sample-btn", panel).forEach(btn => btn.onclick = () => {
        const target = mState.records.find(r => r.id === btn.dataset.sid);
        if (target) selectSegment(target, true);
      });
      return;
    }

    const tier = TIER_INFO[rec.tr] || TIER_INFO[0];
    const ev = mState.selectedEvidence;
    const activeMicro = (ev && mState.selectedMicroIdx >= 0 && ev.micros?.[mState.selectedMicroIdx]) ? ev.micros[mState.selectedMicroIdx] : null;
    const probsToShow = activeMicro ? activeMicro.p : rec.p;
    const uncertsToShow = activeMicro ? activeMicro.u : null;
    const domLabel = activeMicro ? (activeMicro.dom || rec.dm) : rec.dm;
    const domProb = activeMicro ? activeMicro.dp : rec.dp;

    // Build real evidence section (Environment + 3D LiDAR + W80 Chinese visual note + Real Photos + Micro switcher)
    let evidenceHtml = "";
    if (mState.apiAvailable === false) {
      evidenceHtml = `<div class="ev-static-note">${mState.lang === "zh"
        ? "当前为公网纯静态浏览模式；通过本机局域网服务访问可实时调阅每段对应的地面小站、无人机、卫星与 3D LiDAR 原始实景数据。"
        : "Public static mode: open via local LAN server to inspect raw ground, UAV, satellite imagery & 3D LiDAR records per section."}</div>`;
    } else if (!ev) {
      evidenceHtml = `<div class="ev-loading">${mState.lang === "zh" ? "正在调取该段实景照片与地形/LiDAR 原始数据..." : "Loading raw multimodal imagery & terrain data..."}</div>`;
    } else if (ev.found) {
      const envObj = activeMicro ? {
        elev_m: activeMicro.env.elev, slope_deg: activeMicro.env.slope,
        prec_mm: activeMicro.env.prec, ndvi: activeMicro.env.ndvi
      } : ev.env;
      const lidarObj = activeMicro ? activeMicro.lidar : ev.lidar;
      const imgs = activeMicro ? activeMicro.imgs : ev.gallery;
      const notes = activeMicro && activeMicro.lidar?.note
        ? [{ micro_id: activeMicro.id, note: activeMicro.lidar.note }]
        : (ev.w80_notes || []);

      const microBar = ev.micros && ev.micros.length > 1 ? `
        <div class="ev-micro-bar">
          <span class="ev-sec-lbl">${mState.lang === "zh" ? `200m 微段细分 (${ev.micros.length} 段)：` : `200m Micro-Segments (${ev.micros.length}):`}</span>
          <div class="ev-micro-pills">
            <button type="button" class="ms-pill ${mState.selectedMicroIdx === -1 ? "active" : ""}" data-midx="-1">${mState.lang === "zh" ? "全段汇总" : "All"}</button>
            ${ev.micros.slice(0, 18).map((mm, idx) => `
              <button type="button" class="ms-pill ${mState.selectedMicroIdx === idx ? "active" : ""}" data-midx="${idx}">${mm.id.replace(`${rec.id}_`, "")}</button>
            `).join("")}
            ${ev.micros.length > 18 ? `<span class="ev-more">+${ev.micros.length - 18}</span>` : ""}
          </div>
        </div>` : "";

      const envGrid = (envObj && (envObj.elev_m != null || envObj.prec_mm != null)) ? `
        <div class="ev-metrics">
          ${envObj.elev_m != null ? `<div class="em-box"><span>${mState.lang === "zh" ? "海拔" : "Elev"}</span><strong>${envObj.elev_m} m</strong></div>` : ""}
          ${envObj.slope_deg != null ? `<div class="em-box"><span>${mState.lang === "zh" ? "坡度" : "Slope"}</span><strong>${envObj.slope_deg}°</strong></div>` : ""}
          ${envObj.prec_mm != null ? `<div class="em-box"><span>${mState.lang === "zh" ? "年降水" : "Precip"}</span><strong>${envObj.prec_mm} mm</strong></div>` : ""}
          ${envObj.ndvi != null ? `<div class="em-box"><span>NDVI</span><strong>${envObj.ndvi}</strong></div>` : ""}
        </div>` : "";

      const lidarGrid = lidarObj ? `
        <div class="ev-lidar-box">
          <span class="ev-sec-lbl">${mState.lang === "zh" ? "机载 3D LiDAR 实测几何断面" : "Objective 3D LiDAR Geometry"}</span>
          <div class="ev-metrics">
            <div class="em-box lid"><span>h_p50</span><strong>${lidarObj.h_p50 ?? "—"} m</strong></div>
            <div class="em-box lid"><span>h_p10</span><strong>${lidarObj.h_p10 ?? "—"} m</strong></div>
            <div class="em-box lid"><span>${mState.lang === "zh" ? "自然缺口" : "Gap"}</span><strong>${lidarObj.nat_gap != null ? (lidarObj.nat_gap * 100).toFixed(1) + "%" : "—"}</strong></div>
            <div class="em-box lid"><span>${mState.lang === "zh" ? "墙顶冠层" : "Canopy"}</span><strong>${lidarObj.canopy != null ? (lidarObj.canopy * 100).toFixed(1) + "%" : "—"}</strong></div>
          </div>
        </div>` : "";

      const noteBlock = notes.length ? `
        <div class="ev-note-box">
          <span class="ev-sec-lbl">${mState.lang === "zh" ? "专家级 5 视角视觉诊断依据（Neon XHigh 终审）" : "5-View Adjudicated Diagnosis Note"}</span>
          ${notes.slice(0, 2).map(n => `<p><code>${n.micro_id.slice(-4)}</code> ${n.note}</p>`).join("")}
        </div>` : "";

      const imgBlock = imgs && imgs.length ? `
        <div class="ev-gallery-wrap">
          <span class="ev-sec-lbl">${mState.lang === "zh" ? `原始多模态实景影像（${imgs.length} 张 · 点击放大）` : `Raw Multimodal Evidence (${imgs.length} · Click to Zoom)`}</span>
          <div class="ev-gallery">
            ${imgs.map((im, i) => `
              <figure class="ev-thumb ${im.full ? "is-wide" : ""}" data-eimg="${i}" tabindex="0">
                <img src="${im.url}" alt="${im.label}" loading="lazy">
                <figcaption><strong>${im.label}</strong><span>${im.sub}</span></figcaption>
              </figure>
            `).join("")}
          </div>
        </div>` : `<div class="ev-static-note">${mState.lang === "zh" ? "该段暂无本地缓存实景图（属于无图/山险段）。" : "No local cached imagery for this section."}</div>`;

      evidenceHtml = `${microBar}${imgBlock}${lidarGrid}${noteBlock}${envGrid}`;
    }

    panel.innerHTML = `
      <div class="ins-head">
        <div>
          <span class="ins-tier" style="background:${tier.color}18;color:${tier.color};border-color:${tier.color}44">${T(tier)}</span>
          <h4>${rec.nm}</h4>
          <div class="ins-sub">${rec.pv} · ${rec.ct} · ${rec.dy || "明"} · ${rec.mt} · ${rec.km.toFixed(2)} km${rec.gr ? ` · 官方 ${rec.gr} 级` : ""}</div>
          <div class="ins-code">${activeMicro ? `微段: ${activeMicro.id} (${activeMicro.len_m} m)` : `cRCODE: ${rec.id} (${rec.nv}/${rec.nt} 微段有图)`}</div>
        </div>
        <div class="ins-head-btns">
          <button type="button" class="btn-sm" id="ins-zoom">${mState.lang === "zh" ? "定位" : "Zoom"}</button>
          <button type="button" class="btn-sm" id="ins-clear">×</button>
        </div>
      </div>
      <div class="ins-dom">
        <span>${mState.lang === "zh" ? "主导病害：" : "Dominant: "}</span>
        <strong>${domLabel}${domProb != null ? ` (${(domProb * 100).toFixed(1)}%)` : ""}</strong>
      </div>
      <div class="ins-bars">
        ${P_CODES.map((code, i) => {
          const val = probsToShow[i];
          const unc = uncertsToShow ? uncertsToShow[i] : null;
          const isCur = mState.layer === code;
          if (val == null) {
            return `
              <div class="ib-row masked ${isCur ? "cur" : ""}">
                <span class="ib-lbl">${T(P_LABELS[code])}</span>
                <span class="ib-mask-tag">${mState.lang === "zh" ? "无可见传感器 · 物理屏蔽" : "Sensor Masked (NaN)"}</span>
              </div>
            `;
          }
          const col = probColor(val);
          return `
            <div class="ib-row ${isCur ? "cur" : ""}" data-pick="${code}" title="${unc != null ? `±${(unc * 100).toFixed(1)}%` : ""}">
              <span class="ib-lbl">${T(P_LABELS[code])}</span>
              <div class="ib-track"><div class="ib-fill" style="width:${(val * 100).toFixed(1)}%;background:${col}"></div></div>
              <span class="ib-val" style="color:${col}">${(val * 100).toFixed(0)}%</span>
            </div>
          `;
        }).join("")}
      </div>
      <div class="ev-section">${evidenceHtml}</div>
    `;

    $("#ins-zoom").onclick = () => selectSegment(rec, true);
    $("#ins-clear").onclick = () => {
      mState.selectedRec = null;
      mState.selectedEvidence = null;
      mState.selectedMicroIdx = -1;
      if (mState.highlightLayer && mState.map) { mState.map.removeLayer(mState.highlightLayer); mState.highlightLayer = null; }
      renderInspector();
    };
    $$(".ib-row[data-pick]", panel).forEach(r => r.onclick = () => {
      mState.layer = r.dataset.pick;
      renderControls();
      refreshStyles();
      renderLegend();
      renderInspector();
    });
    $$(".ms-pill", panel).forEach(btn => btn.onclick = () => {
      mState.selectedMicroIdx = Number(btn.dataset.midx);
      renderInspector();
    });
    const curImgs = activeMicro ? activeMicro.imgs : (ev?.gallery || []);
    $$(".ev-thumb", panel).forEach(fig => {
      const show = () => {
        const im = curImgs[Number(fig.dataset.eimg)];
        if (im) openPhotoLightbox(`${rec.nm} · ${im.label}`, im.sub, im.url, `${rec.pv} · ${rec.ct} · ${rec.mt} · ${domLabel}`);
      };
      fig.onclick = show;
      fig.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } };
    });
  }

  async function initMap() {
    const container = $("#gw-leaflet-map");
    if (!container || typeof window.L === "undefined") return;

    mState.map = L.map(container, {
      center: [39.65, 110.5],
      zoom: 5,
      minZoom: 4,
      maxZoom: 17,
      preferCanvas: true,
    });
    mState.canvasRenderer = L.canvas({ padding: 0.5, tolerance: 8 });
    mState.tileGroup = L.layerGroup().addTo(mState.map);
    mState.vectorGroup = L.layerGroup().addTo(mState.map);

    setBasemap(mState.basemap);
    renderControls();
    renderLegend();

    mState.map.on("zoomend", () => refreshStyles());

    $("#map-prov").onchange = e => { mState.prov = e.target.value; rebuildVectors(e.target.value !== "all"); };
    $("#map-mat").onchange = e => { mState.mat = e.target.value; rebuildVectors(false); };
    $("#map-search").oninput = e => { mState.search = e.target.value; rebuildVectors(false); };
    $("#map-search").onkeydown = e => {
      if (e.key === "Enter") {
        const hit = mState.records.find(matchesFilter);
        if (hit) selectSegment(hit, true);
      }
    };
    $("#map-fullscreen").onclick = () => {
      const shell = $("#map-shell");
      shell.classList.toggle("is-fullscreen");
      setTimeout(() => mState.map && mState.map.invalidateSize(), 180);
    };

    try {
      $("#map-stats-pill").textContent = mState.lang === "zh" ? "正在加载全线 8,703 km 矢量..." : "Loading 8,703 km vectors...";
      const res = await fetch("data/gw_fullline_v3_map.json").then(r => r.json());
      const recs = res.records || [];
      for (const r of recs) r.g_gcj = convertLinesToGcj(r.g);
      mState.records = recs;
      mState.loaded = true;
      rebuildVectors(false);
    } catch (err) {
      $("#map-stats-pill").textContent = "Map data load failed";
      console.error(err);
    }
  }

  return {
    init: initMap,
    setLang(lang) {
      mState.lang = lang;
      if (mState.map) {
        renderControls();
        renderLegend();
        refreshStyles();
        renderInspector();
      }
    }
  };
}

export const nationalMap = createMapController();

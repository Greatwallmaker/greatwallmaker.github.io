// Bilingual verified research content for GW-PathoML & GW-TriView Academic Portal

export const I18N = {
  zh: {
    pageTitle: "长城多模态病害智能评估 · 学术研究路线 | GW-PathoML & GW-TriView",
    skip: "跳转至正文",
    brandTitle: "长城多模态病害研究",
    brandSub: "GW-PathoML · GW-TriView",
    navTaxonomy: "病害体系",
    navProvenance: "定类依据",
    navModality: "模态矩阵",
    navArch: "算法框架",
    navEmpirical: "实证与微段",
    navRoadmap: "双轨路线",
    btnCite: "引用",
    heroEyebrow: "学术研究路线与公开实证分享 · 2026.12",
    heroTitle: "面向明长城线性文化遗产的<br>多模态病害智能识别与物理验证",
    heroLead: "围绕“传感器物理可观测性解耦”核心思想，将国家/国际文保标准、400 篇病害文献实证与空-天-地多平台视觉基础模型深度融合，形成“<strong>GW-PathoML（具体标准病害多标签分类，当前主攻）</strong>”与“<strong>GW-TriView（宏观多视角机制与 3D LiDAR 基准，已冻结待投）</strong>”双轨并进的系统研究框架。",
    heroBtnArch: "查看 SV-MMLL 算法路线",
    heroBtnExplorer: "探索 1,201 微段实证库",
    heroBtnFigs: "浏览出版级图件",
    kpi1Label: "标准病害入模体系",
    kpi1Sub: "D1–D8 本体 + A1 人为切割（A2 独立 3D）",
    kpi2Label: "纯长城 5 折 Macro-8 AUROC",
    kpi2Sub: "M6 SV-MMLL Hybrid · AP 0.8257 · 零泄漏 OOF",
    kpi3Label: "三模态配准 200 m 微段",
    kpi3Sub: "237.51 km 明长城 · 逐段 3D LiDAR 独立核验",
    kpi4Label: "真实像素多省扩容池",
    kpi4Sub: "2,833 段空+地覆盖（去占位框严格核查）",
    p1Title: "查什么病害？",
    p1Desc: "4 大类 × 8 核心标准病害 + A1 人为切割（另留 A2 专做三维几何变形）",
    p2Title: "如何确定分类？",
    p2Desc: "国标/京标 + ICOMOS + 771 条纯长城文献实证 + 公开 CV 基准四重收敛",
    p3Title: "各模态算什么？",
    p3Desc: "严格物理可观测性矩阵 V：按分辨率与视角解耦，杜绝跨尺度幻觉",
    p4Title: "算法如何运作？",
    p4Desc: "DINOv3 + OpenCLIP 双基座、掩膜双分支 M6 融合与 LiDAR 物理闭环",
    sec1Title: "标准病害分类体系（4 大类 × 8 核心 + 2 专题辅助）",
    sec1Desc: "严格遵循“可观测表象形态与致病营力分离”原则，覆盖明长城砖墙、石墙、夯土三大材质。点击任意病害卡片可展开详细视觉边界、国标出处、适用传感器与 M6 严格 5 折实测精度。",
    exclBadge: "边界纪律 · 明确不纳入常规光学 2D 分类",
    sec2Title: "病害分类如何确定：四重依据与两大铁律",
    sec2Desc: "并非主观列清单，而是通过现行文物保护标准、国际石质劣化词表、项目 400 篇病害文献库实证统计及国内外公开视觉基准四重三角互证收敛定型。",
    rule1Tag: "铁律一",
    rule1Title: "表象形态（Morphology）与致病营力（Driver）严格分离",
    rule1Desc: "视觉算法只预测图像中可直接观测的形态结果（D3 掏蚀、D5 冲沟、D6 剥落、D7 酥碱），不把“风化、雨蚀、冻融、地震”等抽象成因混作图像类别；成因层另对接 1,603 条病害影响因素机理知识表。",
    rule2Tag: "铁律二",
    rule2Title: "传感器物理可观测性硬约束（No Cross-Scale Hallucination）",
    rule2Desc: "每一类病害必须与真实空间分辨率和成像视角对齐：绝不强迫亚米卫星去猜裂缝、31 cm 正射 DOM 去猜毫米级酥碱，也不让局部地面近景去猜宏观公路/农田截断。",
    litTitle: "400 篇文献库 771 条纯长城病害实证频次",
    litSub: "去噪后共 69 种原始叫法；前 12 高频词覆盖 84.6%（652 / 771）",
    litNote: "数据来源：项目《具体地点病害表.csv》去噪纯长城记录（夯土 556 + 砖石 111 + 未明 104）。浅金色条柱为致病营力词，按铁律一归入机理层。",
    sec3Title: "多平台传感器可观测性矩阵：什么病害用什么模态算",
    sec3Desc: "点击下方任意观测平台，实时模拟 <code>SV-MMLL</code> 物理掩膜矩阵 <code>V ∈ {0,1}<sup>3×9</sup></code> 的激活与屏蔽状态，查看该平台的二进制掩膜向量、实测平台内部精度及不可见项的物理原因。",
    matrixTitle: "全模态物理可观测性总表（10 类病害 × 5 类数据源）",
    matrixLegend: "● 可靠主数据源（入模） · ◐ 仅大尺度/特定角度辅助 · ○ 物理不可见或极易误判（严格掩膜）",
    sec4Title: "整体算法框架：GW-PathoML / SV-MMLL 五层流水线",
    sec4Desc: "<strong>Sensor-Visibility-Aware Masked Multi-Label Learning（传感器可观测性感知掩膜多标签学习）</strong>通过双冻结视觉基座、三态标签与物理可见性双重掩膜、互补线性/非线性双分支集成及 3D LiDAR 独立核验，实现跨平台无幻觉推理。点击下方任一阶段查看数学公式与工程细节。",
    sec5Title: "实证基准、3D LiDAR 物理核验与 1,201 微段在线浏览器",
    sec5Desc: "所有单图与微段指标均在纯长城严格 5 折空间/组隔离留出折（OOF）计算；外部 MSD-Det 仅作训练端迁移增强，零测试泄漏。以下图表全部由实验产物 JSON/CSV 实时渲染。",
    ablationTitle: "跨模型消融总榜（M1 → M6）",
    ablationSub: "纯长城严格 5 折 OOF · 8 类已标注病害 Macro 平均",
    perClassTitle: "M6 逐类实测精度与跨模型对比",
    perClassSub: "对比 M1 零样本、M4 线性探针与 M6 混合集成（按类查看 AUROC / AP / F1）",
    lidarTitle: "1,201 微段客观 3D LiDAR 独立真值验证",
    lidarSub: "26 个严格空间块 Bootstrap 95% CI · 多平台融合 vs 单视角",
    matTitle: "三材质微段（土 727 / 石 409 / 砖 65）病害物理合理性热图",
    matSub: "1,201 个明长城 W80 微段 OOF 融合均值 · 高度契合工程物理规律",
    matInsight: "<strong>物理规律自洽</strong>：土墙显著高发 <code>A1</code> 人为切割（0.44 vs 砖 0.08 / 石 0.06）与 <code>D5</code> 夯土冲沟（0.56）；砖石墙高发 <code>D2</code> 垛口/砌体残缺（0.55–0.57）与 <code>D6</code> 表面剥落（砖 0.60）；华北山脊石墙集中出现 <code>D8</code> 植被入侵（0.17 vs 西北干旱土墙 0.05）。",
    expTag: "LIVE DATA EXPLORER · 1,201 SEGMENTS",
    expTitle: "明长城 W80 微段（200 m）多平台病害概率交互浏览器",
    expSub: "实时检索 1,201 个三模态共址微段（237.51 km，甘/冀/晋 3 省），点击任意行查看地面、倾斜、DOM 与物理融合的逐类概率及严格掩膜状态。",
    colSeg: "微段 ID / 地点",
    colMat: "材质",
    figTitle: "出版级科研图件画廊（点击放大高清细览）",
    figSub: "收录主线 B（GW-PathoML v1.0）与主线 A（GW-TriView v2.1.1-FinalLock）全部核心 300 DPI 实验主图",
    sec6Title: "双轨研究全景与当前实时推进路线",
    sec6Desc: "两条主线完全物理隔离、互不污染：主线 A 回答“宏观多视角机制与巡查分诊”，主线 B 攻克“国标对齐具体病害识别与多省泛化”，正同步迈向大尺度全线落地。",
    tlTitle: "研究演进时间轴（含当前正在执行的突破步骤）",
    footerTitle: "长城多模态文化遗产智能保护研究 · 学术分享站点",
    footerMeta: "版本同步日期：2026-12-21 · 主线 A（GW-TriView v2.1.1-FinalLock）× 主线 B（GW-PathoML v1.0 → v2.0）",
    btnSources: "图像与标准来源",
    btnCiteFooter: "复制 BibTeX 引用",
    btnTop: "返回顶部 ↑",
    citeTitle: "学术引用与项目信息",
    citeDesc: "如在学术交流、汇报或相关研究中引用本框架或基准设计，可参考以下规范格式：",
    copyBib: "一键复制 BibTeX",
    srcTitle: "标准规范、数据与视觉素材来源",
    searchPlaceholder: "搜索微段编号或县名（如 迁西、民勤、山丹、左云）...",
    allProvs: "全部省份 (3 省)",
    allMats: "全部材质",
    sortDefault: "排序：按 D1 坍塌概率降序",
    sortA1: "排序：按 A1 人为切割降序",
    sortD5: "排序：按 D5 夯土冲沟降序",
    sortD8: "排序：按 D8 植被入侵降序",
    sortGap: "排序：按 LiDAR 自然缺口率降序",
    copiedMsg: "已复制 BibTeX 引用到剪贴板",
    expandMore: "点击展开标准边界与平台精度 ▾",
    expandLess: "收起详情 ▴",
  },
  en: {
    pageTitle: "Multimodal Great Wall Pathology · Research Roadmap | GW-PathoML & GW-TriView",
    skip: "Skip to content",
    brandTitle: "Great Wall Heritage AI",
    brandSub: "GW-PathoML · GW-TriView",
    navTaxonomy: "Taxonomy",
    navProvenance: "Provenance",
    navModality: "Modality Matrix",
    navArch: "SV-MMLL",
    navEmpirical: "Results & Explorer",
    navRoadmap: "Roadmap",
    btnCite: "Cite",
    heroEyebrow: "Academic Research Roadmap & Open Empirical Showcase · Dec 2026",
    heroTitle: "Multimodal Pathology Classification &<br>3D Physical Validation for the Ming Great Wall",
    heroLead: "Built on <strong>Sensor-Visibility Decoupling</strong>, this research integrates Chinese/ICOMOS heritage standards, a 400-paper empirical disease corpus, and multi-platform vision foundation models across two cleanly isolated tracks: <strong>GW-PathoML (Active Flagship: Standard Multi-Label Pathology)</strong> and <strong>GW-TriView (Frozen for <em>npj Heritage Science</em>: Multi-View Mechanism & 3D LiDAR Benchmark)</strong>.",
    heroBtnArch: "Explore SV-MMLL Pipeline",
    heroBtnExplorer: "Inspect 1,201 Segments",
    heroBtnFigs: "View Publication Figures",
    kpi1Label: "Standard Pathology Classes",
    kpi1Sub: "D1–D8 Core + A1 Anthro Cut (A2 Reserved for 3D)",
    kpi2Label: "Pure-GW 5-Fold Macro-8 AUROC",
    kpi2Sub: "M6 SV-MMLL Hybrid · AP 0.8257 · Leakage-Free OOF",
    kpi3Label: "Co-Registered 200 m Segments",
    kpi3Sub: "237.51 km Ming Great Wall · Independent 3D LiDAR Truth",
    kpi4Label: "Real-Pixel Expansion Capacity",
    kpi4Sub: "2,833 Air+Ground Segments (Zero-Placeholder Audit)",
    p1Title: "What Pathologies?",
    p1Desc: "4 groups × 8 standard pathologies + A1 anthropogenic cut (A2 kept for 3D geometry)",
    p2Title: "How Defined?",
    p2Desc: "Triangulated from DB11/WW/GB, ICOMOS-ISCS, 771 literature records & CV benchmarks",
    p3Title: "Which Modality?",
    p3Desc: "Hard sensor-visibility mask V prevents cross-scale hallucination across views",
    p4Title: "What Algorithm?",
    p4Desc: "Frozen DINOv3 + OpenCLIP, dual masked branches (M6 Hybrid) & 3D LiDAR audit",
    sec1Title: "Standard Great Wall Pathology Taxonomy (4 Groups × 8 Core + 2 Auxiliary)",
    sec1Desc: "Strictly separates observable morphological phenomena from environmental drivers across brick, stone, and rammed-earth walls. Click any card to inspect visual criteria, standards, primary sensors, and 5-fold OOF metrics.",
    exclBadge: "Scope Discipline · Explicitly Excluded from 2D Optical Classification",
    sec2Title: "Taxonomy Provenance: Four-Source Triangulation & Two Iron Rules",
    sec2Desc: "Rather than an ad-hoc label list, the taxonomy converges from statutory conservation codes, international stone-decay glossaries, empirical mining of 400 Great Wall papers, and published heritage CV benchmarks.",
    rule1Tag: "Iron Rule I",
    rule1Title: "Decouple Phenomenological Morphology from Environmental Drivers",
    rule1Desc: "Vision models classify observable morphologies (D3 undercutting, D5 gullies, D6 spalling, D7 efflorescence) rather than abstract drivers (wind/rain erosion, freeze-thaw), which belong to the 1,603-record causal mechanism layer.",
    rule2Tag: "Iron Rule II",
    rule2Title: "Enforce Physical Sensor Observability (Zero Cross-Scale Hallucination)",
    rule2Desc: "Every class is bound to physical GSD and viewing geometry: satellites never guess cracks, 31 cm orthomosaics never guess millimeter salt efflorescence, and narrow ground closeups never guess macro road cuts.",
    litTitle: "Empirical Frequency Across 771 Denoised Great Wall Records",
    litSub: "69 raw Chinese terms across 400 papers; Top-12 terms cover 84.6% (652 / 771)",
    litNote: "Source: denoised pure-Great-Wall records from the project literature DB (556 earthen + 111 masonry + 104 unspecified). Amber bars mark driver terms routed to the causal layer.",
    sec3Title: "Multi-Platform Sensor Observability Matrix",
    sec3Desc: "Click any sensing platform below to simulate the <code>SV-MMLL</code> physical mask matrix <code>V ∈ {0,1}<sup>3×9</sup></code>, inspect its binary mask vector, within-platform M6 OOF accuracy, and exact physical reasons for masked classes.",
    matrixTitle: "Complete Observability Matrix (10 Pathologies × 5 Sensing Modalities)",
    matrixLegend: "● Primary Observable (Active) · ◐ Macro/Angle Auxiliary · ○ Physically Invisible or Unreliable (Masked)",
    sec4Title: "Algorithmic Framework: GW-PathoML / SV-MMLL 5-Stage Pipeline",
    sec4Desc: "<strong>Sensor-Visibility-Aware Masked Multi-Label Learning (SV-MMLL)</strong> combines isomorphic frozen dual vision backbones, dual label × visibility masking, complementary linear/non-linear transfer branches, and objective 3D LiDAR verification. Click any stage for exact equations.",
    sec5Title: "Empirical Benchmarks, 3D LiDAR Verification & Live 1,201-Segment Explorer",
    sec5Desc: "All metrics are evaluated on strict 5-fold spatially/group-isolated pure Great Wall held-out folds (OOF). External MSD-Det is strictly training-only with zero test leakage. Every chart renders directly from verified JSON/CSV artifacts.",
    ablationTitle: "Model & Transfer Ablation Leaderboard (M1 → M6)",
    ablationSub: "Strict 5-fold pure-GW OOF · Macro-8 average over labeled pathologies",
    perClassTitle: "Per-Class M6 Performance vs. Baselines",
    perClassSub: "Compare M1 Zero-Shot CLIP, M4 Masked Linear Probe, and M6 SV-MMLL Hybrid",
    lidarTitle: "Independent Objective 3D LiDAR Validation (1,201 Segments)",
    lidarSub: "26-block cluster-bootstrap 95% CI · Multi-platform fusion vs. single views",
    matTitle: "Three-Material Plausibility Heatmap (727 Earthen / 409 Stone / 65 Brick)",
    matSub: "Mean OOF fused pathology probabilities across 1,201 Ming Great Wall W80 segments",
    matInsight: "<strong>Physical Consistency</strong>: Earthen walls show 5–7× higher <code>A1</code> anthropogenic cuts (0.44 vs. 0.08/0.06) and dominant <code>D5</code> rain gullies (0.56); masonry walls peak on <code>D2</code> parapet loss (0.55–0.57) and <code>D6</code> spalling (0.60); ridge stone walls lead in <code>D8</code> vegetation (0.17 vs. arid earthen 0.05).",
    expTag: "LIVE DATA EXPLORER · 1,201 SEGMENTS",
    expTitle: "Interactive 200 m Ming Great Wall W80 Multi-Platform Pathology Explorer",
    expSub: "Search and filter all 1,201 co-registered segments (237.51 km across Gansu, Hebei, and Shanxi). Click any segment to inspect Ground, Oblique, DOM, Fused probabilities, masked cells, and LiDAR geometry.",
    colSeg: "Segment ID / Location",
    colMat: "Material",
    figTitle: "Publication-Grade Figure Gallery (Click to Zoom)",
    figSub: "Complete 300 DPI figures from Track B (GW-PathoML v1.0) and Track A (GW-TriView v2.1.1-FinalLock)",
    sec6Title: "Dual-Track Research Landscape & Active Roadmap",
    sec6Desc: "Two physically isolated, mutually reinforcing tracks: Track A establishes multi-view macro screening mechanisms, while Track B delivers standard pathology classification scaling toward multi-province coverage.",
    tlTitle: "Research Evolution Timeline (Including Active Live Tasks)",
    footerTitle: "Multimodal Great Wall Heritage AI Research · Academic Sharing Portal",
    footerMeta: "Synced 2026-12-21 · Track A (GW-TriView v2.1.1-FinalLock) × Track B (GW-PathoML v1.0 → v2.0)",
    btnSources: "Standards & Credits",
    btnCiteFooter: "Copy BibTeX",
    btnTop: "Back to Top ↑",
    citeTitle: "Academic Citation & Project Reference",
    citeDesc: "Use the BibTeX entries below when referencing the GW-PathoML (SV-MMLL) taxonomy/framework or GW-TriView benchmark:",
    copyBib: "Copy BibTeX",
    srcTitle: "Standards, Datasets & Visual Credits",
    searchPlaceholder: "Search segment ID or county (e.g., 130227, 迁西, 民勤, 山丹)...",
    allProvs: "All Provinces (3)",
    allMats: "All Materials",
    sortDefault: "Sort: D1 Collapse Prob ↓",
    sortA1: "Sort: A1 Anthro Cut Prob ↓",
    sortD5: "Sort: D5 Earthen Gully Prob ↓",
    sortD8: "Sort: D8 Vegetation Prob ↓",
    sortGap: "Sort: LiDAR Gap Frac ↓",
    copiedMsg: "BibTeX citation copied to clipboard",
    expandMore: "Expand criteria & platform AUROC ▾",
    expandLess: "Collapse details ▴",
  }
};

export const TAXONOMY = [
  {
    code: "D1", slug: "collapse_breach", cat: "structural", matKey: "all", inModel: true,
    name: { zh: "坍塌与结构断失", en: "Collapse & Structural Breach" },
    catLabel: { zh: "一、结构坍损类", en: "I. Structural Loss" },
    mat: { zh: "通用（砖/石/土）", en: "All (Brick / Stone / Earthen)" },
    litCount: 142,
    litDetail: { zh: "文献归并 142 条（坍塌 105 + 缺失 35 + 塌陷/水毁 2）", en: "142 merged records (collapse 105 + missing 35 + slump 2)" },
    standards: { zh: "DB11/T 2491—2025 · WW/T 0040—2012 · ICOMOS Material Loss", en: "DB11/T 2491—2025 · WW/T 0040—2012 · ICOMOS Material Loss" },
    sensors: { zh: "DOM + 倾斜 + 地面 + LiDAR", en: "DOM + Oblique + Ground + LiDAR" },
    summary: {
      zh: "主体墙身倒塌形成豁口、断壁、碎石/残土塌落堆，或整段墙体消失中断；严格排除现代公路、农田等规整人工切割（归 A1）。",
      en: "Wall-body collapse producing breaches, broken faces, rubble talus, or full discontinuities; strictly excludes modern roads/farmland cuts (routed to A1)."
    },
    boundary: {
      zh: "须见结构性断失或塌积体；在 3D LiDAR 上以 Non-Cut 自然缺口占比 ≥15% 做客观独立核验（157 / 1,201 段）。",
      en: "Requires structural breach or debris apron; independently validated via objective 3D LiDAR Non-Cut gap fraction ≥15% (157 / 1,201 segments)."
    }
  },
  {
    code: "D2", slug: "masonry_parapet_loss", cat: "structural", matKey: "masonry", inModel: true,
    name: { zh: "砌体构件残缺与垛口残损", en: "Masonry & Parapet Loss" },
    catLabel: { zh: "一、结构坍损类", en: "I. Structural Loss" },
    mat: { zh: "砖、石墙专属", en: "Brick & Stone Only" },
    litCount: null,
    litDetail: { zh: "归入缺失/掉块 + 自有无人机 V2.1 实测 537 框垛口残损", en: "Merged under fabric loss + 537 annotated boxes in UAV V2.1" },
    standards: { zh: "DB11 非承重构件缺失 · GB/T 30688 缺失 · MSD fabric loss", en: "DB11 Non-load-bearing Member Loss · GB/T 30688 · MSD Fabric Loss" },
    sensors: { zh: "倾斜原图 + 地面近景", en: "UAV Oblique + Ground Closeup" },
    summary: {
      zh: "砖石城墙顶部垛口/宇墙残缺倒塌、敌台券窗或局部块砖毛石脱落缺失，但主体下墙仍存立，未形成贯穿大豁口。",
      en: "Loss of crenellations, parapets, watchtower arches, or localized brick/stone units while the lower structural core remains standing."
    },
    boundary: {
      zh: "31 cm DOM 顶视难以可靠分辨局部垛口残缺，因此在 uav_dom_macro 平台严格掩膜，仅由倾斜原图（AUROC 0.953）与地面近景计算。",
      en: "Masked on 31 cm DOM where fine crenellation loss is under-resolved; computed via UAV oblique (AUROC 0.953) and ground closeups."
    }
  },
  {
    code: "D3", slug: "basal_undercutting", cat: "cracking", matKey: "earthen", inModel: true, coldStart: true,
    name: { zh: "墙基掏蚀与凹进", en: "Basal Undercutting & Hollowing" },
    catLabel: { zh: "二、开裂与冲蚀类", en: "II. Cracking & Erosion" },
    mat: { zh: "夯土为主（兼砖石基脚）", en: "Earthen Primary (+ Masonry Base)" },
    litCount: 86,
    litDetail: { zh: "文献 86 条（夯土第 3 高频病害，西北失稳源病害）", en: "86 records (#3 earthen pathology; trigger of NW wall failure)" },
    standards: { zh: "WW/T 0040 掏蚀 · Wang et al. 2025 (npj) · ICOMOS Notch/Cavity", en: "WW/T 0040 Undercutting · Wang et al. 2025 (npj) · ICOMOS Notch/Cavity" },
    sensors: { zh: "地面小站 + 低倾角倾斜侧面", en: "Ground Closeup + Low-Angle Oblique" },
    summary: {
      zh: "墙体或敌台底部因风蚀、水蚀与盐析内凹掏空形成槽穴或悬空挑檐，是西北夯土长城发生倾覆坍塌的核心“源病害”。",
      en: "Basal recession and cavity formation creating overhanging eaves at the foot of earthen walls/beacons—the primary failure precursor in NW China."
    },
    boundary: {
      zh: "顶视 DOM 完全遮挡不可见（严格掩膜）。v1.0 无监督冷启动已筛出 110 张核验候选，当前正随 1,201 段 Neon XHigh 精标正式点亮有监督识别。",
      en: "Occluded in nadir DOM (strictly masked). Zero-shot mined (110 review candidates) in v1.0 and now being labeled across all 1,201 W80 segments via Neon XHigh."
    }
  },
  {
    code: "D4", slug: "crack_fissure", cat: "cracking", matKey: "all", inModel: true,
    name: { zh: "墙体裂隙与断裂", en: "Wall Cracks & Fissures" },
    catLabel: { zh: "二、开裂与冲蚀类", en: "II. Cracking & Erosion" },
    mat: { zh: "通用（砖/石/土）", en: "All (Brick / Stone / Earthen)" },
    litCount: 122,
    litDetail: { zh: "文献归并 122 条（裂缝 117 + 断裂 3 + 碎裂/龟裂 2）", en: "122 merged records (cracks 117 + fractures 3 + crazing 2)" },
    standards: { zh: "DB11 裂隙 · WW/T 0040 裂隙 · GB/T 30688 · ICOMOS Crack", en: "DB11 Fissures · WW/T 0040 Cracks · GB/T 30688 · ICOMOS Crack" },
    sensors: { zh: "地面近景 + 高分倾斜原图", en: "Ground Closeup + High-Res Oblique" },
    summary: {
      zh: "夯土卸荷/干缩/版筑贯通裂隙，以及砖石墙体结构裂缝或块体断裂；按尺度区分 ≥5 cm 宏观缝（倾斜可见）与毫米/厘米级细缝（地面可见）。",
      en: "Unloading, desiccation, or construction-joint fissures in rammed earth and structural masonry cracks (≥5 cm oblique; fine cracks ground-only)."
    },
    boundary: {
      zh: "引入 MSD-Det 外部砖石训练迁移后，M5b 将 D4 精确率 AP 从 0.768 大幅提升至 0.866（M6 地面 AUROC 0.953 / 倾斜 0.902）；DOM 严格掩膜。",
      en: "MSD-Det transfer lifts D4 AP from 0.768 to 0.866 (M6 Ground AUROC 0.953 / Oblique 0.902); strictly masked on 31 cm DOM."
    }
  },
  {
    code: "D5", slug: "earthen_gully", cat: "cracking", matKey: "earthen", inModel: true,
    name: { zh: "夯土雨蚀冲沟", en: "Earthen Rain-Erosion Gully" },
    catLabel: { zh: "二、开裂与冲蚀类", en: "II. Cracking & Erosion" },
    mat: { zh: "夯土专属", en: "Earthen Only" },
    litCount: 59,
    litDetail: { zh: "文献 59 条（夯土第 4 高频，径流型/裂隙型）", en: "59 records (#4 earthen pathology; runoff & fissure gullies)" },
    standards: { zh: "WW/T 0040—2012 冲沟 · ICOMOS Erosion", en: "WW/T 0040—2012 Earthen Gully · ICOMOS Erosion" },
    sensors: { zh: "倾斜原图 + 高分 DOM + 地面 + DSM", en: "Oblique + High-Res DOM + Ground + DSM" },
    summary: {
      zh: "降雨径流沿夯土墙顶、墙面冲刷形成的竖向或树枝状沟槽，沟宽与深度明显破坏墙面平整度与承载断面。",
      en: "Vertical or dendritic rills and gullies carved into rammed-earth crests and faces by storm runoff, severely eroding structural cross-sections."
    },
    boundary: {
      zh: "5 折地理五分位严格隔离测试下，倾斜视角 AUROC 达 0.9845（AP 0.9423）；W80 融合均值中土墙（0.56）显著高于砖/石墙（0.28–0.34）。",
      en: "Reaches 0.9845 AUROC (0.9423 AP) under strict geographic quintile isolation; W80 earthen mean (0.56) clearly exceeds stone/brick (0.28–0.34)."
    }
  },
  {
    code: "D6", slug: "spalling_peeling", cat: "surface", matKey: "all", inModel: true,
    name: { zh: "表面剥落与片状剥离", en: "Surface Spalling & Scaling" },
    catLabel: { zh: "三、表层劣化类", en: "III. Surface Decay" },
    mat: { zh: "通用（砖/石/土）", en: "All (Brick / Stone / Earthen)" },
    litCount: 73,
    litDetail: { zh: "文献归并 73 条（剥落 68 + 剥蚀 3 + 掉块/起翘 2）", en: "73 merged records (spalling 68 + scaling 3 + flaking 2)" },
    standards: { zh: "DB11 片状剥落 · WW/T 0040 片状剥蚀 · GB/T 30688 · ICOMOS Detachment", en: "DB11 Scaling · WW/T 0040 Flaking · GB/T 30688 · ICOMOS Detachment" },
    sensors: { zh: "地面近景（主力）+ 高分倾斜", en: "Ground Closeup (Primary) + High-Res Oblique" },
    summary: {
      zh: "砖石表皮层状剥落、起翘掉块，或夯土表层干湿循环/冻融形成的鳞片状、壳状剥离脱落。",
      en: "Lamellar spalling and flaking of brick/stone faces, or crust/scale detachment on rammed-earth surfaces driven by wet-dry and freeze-thaw cycles."
    },
    boundary: {
      zh: "地面近景 M6 AUROC 0.9802、高分倾斜 0.8894；MSD-Det 外部迁移将 AP 由 0.590 提升至 0.677（M6 达 0.7149）；31 cm DOM 严格掩膜。",
      en: "Ground AUROC 0.9802 & Oblique 0.8894; MSD-Det transfer boosts AP from 0.590 to 0.677 (M6 reaches 0.7149); masked on 31 cm DOM."
    }
  },
  {
    code: "D7", slug: "efflorescence_chalking", cat: "surface", matKey: "all", inModel: true,
    name: { zh: "酥碱、粉化与泛盐", en: "Efflorescence & Chalking" },
    catLabel: { zh: "三、表层劣化类", en: "III. Surface Decay" },
    mat: { zh: "通用（砖/石/土）", en: "All (Brick / Stone / Earthen)" },
    litCount: 43,
    litDetail: { zh: "文献归并 43 条（酥碱 31 + 泛盐 5 + 粉化 4 + 泛白 2 + 酥解 1）", en: "43 merged records (alkali decay 31 + salt 5 + chalking 4 + whitening 3)" },
    standards: { zh: "DB11 表层粉化 · WW/T 0040 酥碱 · GB/T 30688 · Shanhaiguan Li 2023", en: "DB11 Chalking · WW/T 0040 Alkali Decay · GB/T 30688 · Li et al. 2023" },
    sensors: { zh: "仅地面近景 / 贴近立面摄影", en: "Ground Closeup Only (Primary)" },
    summary: {
      zh: "可溶盐迁移结晶引发的砖面/土基泛白盐霜、表层疏松粉末化与蜂窝状酥蚀劣化。",
      en: "White crystalline salt crusts, powdery chalking, and honeycomb disintegration caused by soluble salt migration and crystallization."
    },
    boundary: {
      zh: "毫米级表层纹理在航拍 DOM 与常规倾斜影像上极易与反光/白灰混淆，因此仅在 ground_closeup 平台激活（M6 AUROC 0.9514，AP 0.9854，F1 0.9127）。",
      en: "Millimeter salt textures are unreliable from aerial altitudes; strictly enabled on ground_closeup only (M6 AUROC 0.9514, AP 0.9854, F1 0.9127)."
    }
  },
  {
    code: "D8", slug: "vegetation_bio", cat: "bio", matKey: "all", inModel: true,
    name: { zh: "植被入侵与生物侵蚀", en: "Vegetation & Biocolonization" },
    catLabel: { zh: "四、生物与人为类", en: "IV. Biological & Anthro" },
    mat: { zh: "通用（砖/石/土）", en: "All (Brick / Stone / Earthen)" },
    litCount: 35,
    litDetail: { zh: "文献归并 35 条（植物侵袭 24 + 生物破坏 7 + 苔藓/霉变 4）", en: "35 merged records (plant invasion 24 + bio-decay 7 + moss/lichen 4)" },
    standards: { zh: "DB11 生物病害 · GB/T 30688 · ICOMOS Biological Colonization", en: "DB11 Biological Decay · GB/T 30688 · ICOMOS Biological Colonization" },
    sensors: { zh: "全三光学平台 + 3D LiDAR 冠层高度", en: "All 3 Optical Platforms + 3D LiDAR Canopy" },
    summary: {
      zh: "长城墙顶、砖缝或残垣表面滋生的乔灌木（根劈破坏）、密集杂草及大片苔藓地衣；严格排除墙外山坡背景植被。",
      en: "Shrubs, trees (root-wedging risk), dense weeds, and moss/lichen growing directly on crests, joints, or ruins—excluding off-wall slope vegetation."
    },
    boundary: {
      zh: "三光学平台全激活（地面 0.947 / 倾斜 0.919 / DOM 0.793），并由客观 3D LiDAR 墙顶冠层占比 ≥15% 独立验证（融合 AUROC 0.7920，AP 最高 0.136）。",
      en: "Active across all 3 optical platforms (Ground 0.947 / Oblique 0.919 / DOM 0.793) and verified against objective 3D LiDAR wall canopy ≥15% (0.7920 AUROC)."
    }
  },
  {
    code: "A1", slug: "anthropogenic_cut", cat: "bio", matKey: "all", inModel: true, isAux: true,
    name: { zh: "人为切割与干扰（入模第 9 类）", en: "Anthropogenic Cut (Model Class #9)" },
    catLabel: { zh: "专题辅助类 · 防混淆必设", en: "Auxiliary · Confounder Guard" },
    mat: { zh: "通用（土墙尤甚）", en: "All (Prevalent in Earthen)" },
    litCount: 31,
    litDetail: { zh: "文献 31 条；W80 1,201 段实测 145 段存在道路/农田切割", en: "31 records; 145 of 1,201 W80 segments have verified road/crop cuts" },
    standards: { zh: "WW/T 0040 人为破坏 · W80 3D LiDAR 道路/农田截断核验", en: "WW/T 0040 Anthropogenic Damage · W80 3D LiDAR Road/Crop Cut Audit" },
    sensors: { zh: "DOM（主力）+ 倾斜 + 卫星辅助", en: "DOM (Primary) + Oblique + Satellite" },
    summary: {
      zh: "现代公路、村道、农田耕作、取土或水渠直接截断墙体。在正射与 LiDAR 上外观酷似 D1 自然坍塌，必须单列解耦防误判。",
      en: "Modern highways, village roads, farmland tillage, or canals cleanly slicing through walls. Separated explicitly to prevent false D1 natural collapse alarms."
    },
    boundary: {
      zh: "地面局部近景视野受限，在 ground_closeup 严格置掩膜；DOM+倾斜多平台融合对 3D 客观道路切割真值达 AUROC 0.8384（CI [0.757, 0.915]）。",
      en: "Strictly masked on narrow ground closeups; aerial multi-platform fusion reaches 0.8384 AUROC [0.757, 0.915] against objective cut ground truth."
    }
  },
  {
    code: "A2", slug: "structural_deformation", cat: "structural", matKey: "all", inModel: false, is3d: true,
    name: { zh: "结构变形与歪闪（仅 3D 几何支线）", en: "Structural Deformation (3D Only)" },
    catLabel: { zh: "专题辅助类 · 3D 专属", en: "Auxiliary · 3D Geometry Track" },
    mat: { zh: "通用（砖/石/土）", en: "All (Brick / Stone / Earthen)" },
    litCount: 11,
    litDetail: { zh: "文献 11 条 · 对应 DB11/T 2491—2025 变形一级大类", en: "11 records · Matches DB11/T 2491—2025 Deformation category" },
    standards: { zh: "DB11/T 2491—2025 主体倾斜歪闪 · ICOMOS Deformation", en: "DB11/T 2491—2025 Structural Tilting · ICOMOS Deformation" },
    sensors: { zh: "机载 3D LiDAR / 倾斜三维模型 / InSAR", en: "Airborne 3D LiDAR / 3D Mesh / InSAR" },
    summary: {
      zh: "墙体或敌台整体倾斜、歪闪、外鼓与沉降错位。单张 2D 照片受透视畸变误导极难可靠判定，刻意不强行塞入 2D 光学分类模型。",
      en: "Global tilting, bulging, leaning, and differential settlement. Perspective distortion makes single 2D images unreliable; strictly reserved for 3D geometry."
    },
    boundary: {
      zh: "依托高精度点云剖面偏心率、墙体倾角量测与 InSAR 时序形变监测独立完成，确保 2D 光学模块零物理越界。",
      en: "Measured via LiDAR cross-section tilt/eccentricity, textured 3D mesh geometry, and InSAR time-series rather than 2D optical classification."
    }
  }
];

export const EXCLUSIONS = [
  {
    title: { zh: "内部空鼓 / 隐蔽裂隙", en: "Internal Hollowing & Subsurface Cracks" },
    desc: { zh: "光学影像完全不可见，必须依赖敲击听诊、红外热成像或探地雷达（GPR），绝不强行纳入视觉标签。", en: "Invisible to optical cameras; requires acoustic sounding, thermal IR, or GPR." }
  },
  {
    title: { zh: "微观动物虫孔 / 鼠洞", en: "Micro-Burrows & Insect Holes" },
    desc: { zh: "仅抵近微距照片可辨，在航拍与常规小站全景中基本不可分辨，避免产生大量假阴性噪声。", en: "Only visible in macro closeups; unresolvable in aerial or standard field views." }
  },
  {
    title: { zh: "“风化 / 雨蚀 / 风蚀 / 冻融”营力词", en: "Driver Terms (Weathering / Erosion / Freeze-Thaw)" },
    desc: { zh: "属于致病原因而非独立表象；视觉标注落到 D3/D5/D6/D7 具体形态，再在机理层关联 1,603 条影响因素库。", en: "Causal mechanisms rather than visual morphologies; mapped to D3/D5/D6/D7 visually and linked to the 1,603-record driver table." }
  }
];

export const PROVENANCE_TABS = [
  {
    id: "cn_std",
    label: { zh: "① 国家 / 行业 / 北京标准", en: "① National & Beijing Codes" },
    items: [
      {
        title: { zh: "《文物保护工程勘察规范 长城》", en: "Conservation Survey Spec — Great Wall" },
        code: "DB11/T 2491—2025",
        desc: { zh: "2025 最新长城专项地方标准，划定 4 大一级类（地质环境、变形、损伤、生物），涵盖表层粉化、片状剥落、裂隙、非承重构件缺失、歪闪与生物病害。", en: "Latest 2025 Great Wall standard defining 4 primary families (geology, deformation, damage, biological) covering chalking, spalling, fissures, member loss, tilting, and bio-colonization." }
      },
      {
        title: { zh: "《土遗址保护工程勘察规范》& 孙满利等（2007）", en: "Earthen Site Survey Code & Sun et al. (2007)" },
        code: "WW/T 0040—2012",
        desc: { zh: "敦煌研究院/兰州大学经典土遗址框架：将自然破坏分为片状剥蚀、掏蚀、裂隙、冲沟、生物破坏 5 亚类 14 项，外加人为破坏，直接奠定 D3/D5/D6/D7 夯土病害体系。", en: "Dunhuang Academy / Lanzhou Univ. earthen framework: 5 natural sub-classes (scaling, undercutting, cracks, gullies, bio) + human damage, anchoring D3/D5/D6/D7." }
      },
      {
        title: { zh: "《馆藏砖石文物病害与图示》等砌体国标", en: "Masonry & Brick-Stone Heritage Codes" },
        code: "GB/T 30688—2014 · GB/T 39056—2020",
        desc: { zh: "系统规范砖石古建的裂隙/断裂、缺失/残缺、剥落起翘、酥碱粉化、泛盐及生物侵蚀定义，保障 D2/D4/D6/D7 与文保工程报告无缝对接。", en: "Standardizes cracking, fabric loss, spalling, alkali chalking, salt efflorescence, and bio-decay for brick/stone heritage, aligning D2/D4/D6/D7." }
      }
    ]
  },
  {
    id: "intl_std",
    label: { zh: "② ICOMOS 国际标准", en: "② ICOMOS-ISCS (2008)" },
    items: [
      {
        title: { zh: "Crack & Deformation（开裂与变形）", en: "Crack & Deformation" },
        code: "ICOMOS Family 1",
        desc: { zh: "对应本项目 D4（墙体裂隙与断裂）与 A2（结构变形与歪闪，单列交由 3D 几何监测）。", en: "Maps directly to D4 (Wall Cracks & Fissures) and A2 (Structural Deformation reserved for 3D LiDAR/InSAR)." }
      },
      {
        title: { zh: "Detachment（剥离、起壳与粉化）", en: "Detachment" },
        code: "ICOMOS Family 2",
        desc: { zh: "对应 D6（表面剥落与片状剥离）及 D7 中的酥松粉化表现，排除光学不可见的内部空鼓。", en: "Maps to D6 (Surface Spalling & Scaling) and chalking/granular disintegration in D7 while excluding subsurface hollowing." }
      },
      {
        title: { zh: "Material Loss & Discolouration & Biocolonization", en: "Material Loss, Deposits & Biocolonization" },
        code: "ICOMOS Families 3–5",
        desc: { zh: "分别精准对应 D1/D2/D3/D5（坍塌、砌体残缺、掏蚀、冲沟）、D7（泛盐盐霜）与 D8（植物/苔藓/地衣入侵）。", en: "Maps cleanly to D1/D2/D3/D5 (collapse, masonry loss, undercutting, gullies), D7 (efflorescence), and D8 (vegetation/moss)." }
      }
    ]
  },
  {
    id: "cv_bench",
    label: { zh: "③ 国内外视觉基准与自有数据", en: "③ CV Benchmarks & Own Data" },
    items: [
      {
        title: { zh: "山海关砖城公开数据集（Li et al., 2023）", en: "Shanhaiguan Great Wall Dataset (Li et al., 2023)" },
        code: "361 Ground Images",
        desc: { zh: "涵盖 chalking 酥粉（989）、ubiquinol 泛碱（509）、plant 植被（394）、cracking 裂缝（288），直接构成 D7 酥碱与 D4 细裂隙的地面核心监督源。", en: "Provides chalking (989), efflorescence (509), vegetation (394), and cracking (288) boxes—anchoring ground supervision for D7 and D4." }
      },
      {
        title: { zh: "MSD-Det 砖石古建病害基准（训练端迁移）", en: "MSD-Det Masonry Benchmark (Train-Only Transfer)" },
        code: "1,082 External Images",
        desc: { zh: "覆盖变色、溶蚀、砌体缺损、植物、裂缝、泛碱、苔藓；严格仅用于训练端迁移增强、零测试泄漏，显著提升长城 D4/D6 精确率。", en: "7 masonry decay classes strictly restricted to training transfer (zero test leakage), lifting Great Wall D4 & D6 AP by +8–10 pts." }
      },
      {
        title: { zh: "甘肃夯土（Wang 2025 npj）+ 自有 UAV V2.1 & 小站", en: "Gansu Earthen (Wang 2025) + UAV V2.1 & Xiaozhan" },
        code: "2,818 Pure-GW Labeled",
        desc: { zh: "整合 W80 DOM（1,192）+ 长城小站（957）+ 山海关（361）+ 涞源 T3（161）+ 自有无人机 V2.1（147 ROI 6 类），外加 600 张西北夯土待筛查图。", en: "Integrates W80 DOM (1,192), Xiaozhan (957), Shanhaiguan (361), Laiyuan T3 (161), and UAV V2.1 (147 ROIs), plus 600 unlabeled NW earthen photos." }
      }
    ]
  }
];

export const LIT_FREQ = {
  merged: [
    { zh: "D1 坍塌断失", en: "D1 Collapse/Loss", val: 142, type: "core" },
    { zh: "D4 裂隙断裂", en: "D4 Cracks", val: 122, type: "core" },
    { zh: "D3 墙基掏蚀", en: "D3 Undercutting", val: 86, type: "accent" },
    { zh: "D6 表面剥落", en: "D6 Spalling", val: 73, type: "core" },
    { zh: "D5 雨蚀冲沟", en: "D5 Gullies", val: 59, type: "core" },
    { zh: "D7 酥碱泛盐", en: "D7 Efflorescence", val: 43, type: "core" },
    { zh: "D8 植被生物", en: "D8 Vegetation", val: 35, type: "core" },
    { zh: "A1 人为切割", en: "A1 Anthro Cut", val: 31, type: "accent" },
    { zh: "A2 歪闪变形", en: "A2 Deformation", val: 11, type: "driver" }
  ],
  earthen: [
    { zh: "裂缝", en: "Cracks", val: 88, type: "core" },
    { zh: "坍塌", en: "Collapse", val: 83, type: "core" },
    { zh: "掏蚀", en: "Undercutting", val: 70, type: "accent" },
    { zh: "冲沟", en: "Gullies", val: 55, type: "core" },
    { zh: "剥落", en: "Spalling", val: 41, type: "core" },
    { zh: "风化 (营力)", en: "Weathering (Driver)", val: 38, type: "driver" },
    { zh: "缺失", en: "Missing", val: 24, type: "core" },
    { zh: "酥碱", en: "Alkali/Salt", val: 21, type: "core" },
    { zh: "雨蚀 (营力)", en: "Rain Erosion (Driver)", val: 21, type: "driver" },
    { zh: "人为破坏", en: "Human Damage", val: 20, type: "accent" },
    { zh: "风蚀 (营力)", en: "Wind Erosion (Driver)", val: 19, type: "driver" },
    { zh: "植物侵袭", en: "Vegetation", val: 15, type: "core" }
  ],
  masonry: [
    { zh: "裂缝", en: "Cracks", val: 14, type: "core" },
    { zh: "剥落", en: "Spalling", val: 11, type: "core" },
    { zh: "坍塌", en: "Collapse", val: 9, type: "core" },
    { zh: "缺失", en: "Fabric Loss", val: 8, type: "core" },
    { zh: "掏蚀", en: "Undercutting", val: 6, type: "accent" },
    { zh: "酥碱", en: "Alkali Decay", val: 6, type: "core" },
    { zh: "人为破坏", en: "Human Damage", val: 5, type: "accent" },
    { zh: "泛盐", en: "Efflorescence", val: 5, type: "core" },
    { zh: "风化 (营力)", en: "Weathering (Driver)", val: 5, type: "driver" },
    { zh: "植物侵袭", en: "Vegetation", val: 4, type: "core" },
    { zh: "断裂", en: "Fracture", val: 3, type: "core" },
    { zh: "歪闪 (3D)", en: "Tilting (3D)", val: 2, type: "driver" }
  ]
};

export const PLATFORMS = [
  {
    id: "ground_closeup",
    name: { zh: "地面小站近景", en: "Ground Closeup" },
    spec: { zh: "mm–cm · 立面直视", en: "mm–cm · Facade Closeup" },
    vec: { zh: "[1, 1, 1, 1, 1, 1, 1, 1, 0]", en: "[1, 1, 1, 1, 1, 1, 1, 1, 0]" },
    scoreSummary: { zh: "M6 平台内均分：AUROC 0.9443 · AP 0.8911（n=1,318，5 类评估）", en: "M6 Within-Platform: AUROC 0.9443 · AP 0.8911 (n=1,318)" },
    role: { zh: "立面细粒度病害（D3 掏蚀、D4 细缝、D6 剥落、D7 酥碱泛盐）的绝对主力平台；严格屏蔽宏观 A1 人为路网切割。", en: "Primary sensor for fine facade decay (D3 undercutting, D4 fine cracks, D6 spalling, D7 salt/chalking); strictly masks macro A1 road cuts." },
    cells: {
      D1: ["on", "局部断壁可见", "Local breach"],
      D2: ["on", "砖石残缺清晰", "Clear masonry loss"],
      D3: ["on", "立面直视主力", "Primary facade view"],
      D4: ["on", "含毫米级细缝", "Fine & macro cracks"],
      D5: ["on", "墙面冲沟极佳", "Clear wall gullies"],
      D6: ["on", "表皮剥落主力", "Primary spalling"],
      D7: ["on", "酥碱唯一主力", "Sole primary sensor"],
      D8: ["on", "砖缝/墙顶植被", "Joint/crest plants"],
      A1: ["off", "视野受限严格掩膜", "Narrow FOV → Masked"],
      A2: ["off", "透视易误导", "Perspective bias"]
    }
  },
  {
    id: "uav_oblique_roi",
    name: { zh: "无人机倾斜原图", en: "UAV Oblique Raw" },
    spec: { zh: "1–2.5 cm · 侧视/斜视", en: "1–2.5 cm · Oblique / Side" },
    vec: { zh: "[1, 1, 1, 1, 1, 1, 0, 1, 1]", en: "[1, 1, 1, 1, 1, 1, 0, 1, 1]" },
    scoreSummary: { zh: "M6 平台内均分：AUROC 0.9108 · AP 0.8491（n=147，6 类评估）", en: "M6 Within-Platform: AUROC 0.9108 · AP 0.8491 (n=147)" },
    role: { zh: "兼顾中观结构与立面纹理的全能桥梁平台（D2 垛口 0.953、D5 冲沟 0.985）；严格屏蔽毫米级 D7 酥碱粉化。", en: "Versatile bridge view excelling at D2 parapets (0.953) and D5 gullies (0.985); strictly masks millimeter-scale D7 efflorescence." },
    cells: {
      D1: ["on", "豁口全景极佳", "Clear breaches"],
      D2: ["on", "垛口残损主力", "Primary parapets"],
      D3: ["on", "低倾角侧面可见", "Low-angle sides"],
      D4: ["on", "≥5 cm 宏观缝", "Macro cracks ≥5cm"],
      D5: ["on", "冲沟纹理主力", "Primary gullies"],
      D6: ["on", "块状/片状剥落", "Coarse spalling"],
      D7: ["off", "航拍不可靠掩膜", "Unreliable → Masked"],
      D8: ["on", "顶面+侧面植被", "Crest & flank plants"],
      A1: ["on", "路沟截断清晰", "Clear cuts"],
      A2: ["aux", "需倾斜三维重建", "Needs 3D mesh"]
    }
  },
  {
    id: "uav_dom_macro",
    name: { zh: "无人机正射 DOM", en: "UAV Orthophoto (DOM)" },
    spec: { zh: "3–30 cm (W80 31 cm) · 顶视", en: "3–30 cm (W80 31 cm) · Nadir" },
    vec: { zh: "[1, 0, 0, 0, 1, 0, 0, 1, 1]", en: "[1, 0, 0, 0, 1, 0, 0, 1, 1]" },
    scoreSummary: { zh: "M6 平台内均分：AUROC 0.8217 · AP 0.3743（n=1,353，3 类宏观评估）", en: "M6 Within-Platform: AUROC 0.8217 · AP 0.3743 (n=1,353)" },
    role: { zh: "大尺度走廊筛查主力，仅激活宏观顶视可靠 4 类（D1、D5 高分、D8、A1），对其余 5 类细粒度立面病害严格掩膜置 NaN。", en: "Corridor-scale screening workhorse enabling only 4 macro nadir classes (D1, high-res D5, D8, A1) while masking 5 fine facade classes." },
    cells: {
      D1: ["on", "断失连续性极佳", "Macro continuity"],
      D2: ["off", "31 cm 分辨率不足", "Under-resolved → Mask"],
      D3: ["off", "顶视完全遮挡", "Nadir occluded → Mask"],
      D4: ["off", "仅 >15 cm 巨缝", "Unresolved → Mask"],
      D5: ["on", "需高分 ≤5 cm", "High-res DOM only"],
      D6: ["off", "表皮不可见掩膜", "Unresolved → Mask"],
      D7: ["off", "盐霜不可靠掩膜", "Unreliable → Mask"],
      D8: ["on", "冠层覆盖极佳", "Canopy footprint"],
      A1: ["on", "道路农田主力", "Primary road/crop cut"],
      A2: ["off", "2D 顶视不可见", "Invisible in 2D"]
    }
  },
  {
    id: "submeter_sat",
    name: { zh: "亚米卫星 / 锁眼", en: "Sub-m Satellite / KH" },
    spec: { zh: "0.5 m · 全线宏观底图", en: "0.5 m · Full-Line Macro" },
    vec: { zh: "辅助模态 (宏观 A1 / D1 / D8)", en: "Auxiliary Modality (Macro A1 / D1 / D8)" },
    scoreSummary: { zh: "全线覆盖 6,420 km 明长城（用于大尺度路网切割 A1 与百年断失演进辅助）", en: "Full-line 6,420 km coverage (macro A1 road-cut & 1960s KH change auxiliary)" },
    role: { zh: "受限于 0.5 m 空间分辨率，仅用于大尺度 A1 人为路网切割、大型 D1 豁口与大片 D8 林灌辅助筛查，绝不越界预测微观病害。", en: "At 0.5 m GSD, restricted strictly to macro A1 road cuts, wide D1 gaps, and heavy D8 canopy—never forced to infer facade micro-decay." },
    cells: {
      D1: ["aux", "仅大尺度豁口", "Large gaps only"],
      D2: ["off", "物理不可见", "Invisible"],
      D3: ["off", "物理不可见", "Invisible"],
      D4: ["off", "物理不可见", "Invisible"],
      D5: ["off", "物理不可见", "Invisible"],
      D6: ["off", "物理不可见", "Invisible"],
      D7: ["off", "物理不可见", "Invisible"],
      D8: ["aux", "仅大片林灌", "Dense forest only"],
      A1: ["on", "公路村道明显", "Clear road cuts"],
      A2: ["off", "物理不可见", "Invisible"]
    }
  },
  {
    id: "lidar_3d",
    name: { zh: "机载 3D LiDAR", en: "Airborne 3D LiDAR" },
    spec: { zh: "三维点云断面 · 客观基准", en: "3D Point Cloud · Objective Truth" },
    vec: { zh: "客观真值核验 + A2 几何主力", en: "Objective 3D Truth + Primary for A2 Tilt" },
    scoreSummary: { zh: "为 1,201 个 W80 微段提供客观三维几何验证真值（D1 0.8020 · D8 0.7920 · A1 0.8384）", en: "Independent objective 3D validation across 1,201 W80 segments (D1 0.8020 · D8 0.7920 · A1 0.8384)" },
    role: { zh: "不依赖人工主观打分，用墙体实测高程 h_p10、非切割自然缺口占比、墙顶冠层占比校验光学多平台融合，并独家承担 A2 结构倾斜歪闪。", en: "Provides objective height (h_p10), non-cut gap fraction, and canopy metrics to audit optical fusion, and uniquely anchors A2 structural tilt." },
    cells: {
      D1: ["on", "3D 断面定量真值", "Objective 3D gap"],
      D2: ["aux", "仅大型构件缺失", "Large loss only"],
      D3: ["aux", "需侧扫高密点云", "Needs dense side-scan"],
      D4: ["off", "常规点距难分辨", "Point spacing limit"],
      D5: ["on", "高密 DSM 沟槽", "High-res DSM gully"],
      D6: ["off", "表层纹理不可见", "No texture"],
      D7: ["off", "光谱盐霜不可见", "No spectral cue"],
      D8: ["on", "冠层高度定量", "Objective canopy"],
      A1: ["aux", "配合影像判切割", "Paired w/ imagery"],
      A2: ["on", "倾角/偏心唯一主力", "Sole primary for tilt"]
    }
  }
];

export const MATRIX_ROWS = [
  { code: "D1", sat: ["half", "仅大豁口", "Large gaps"], dom: ["full", "极佳", "Primary"], obl: ["full", "极佳", "Primary"], gnd: ["full", "佳(局部)", "Local"], lid: ["full", "3D 定量", "3D Truth"], rec: { zh: "DOM + LiDAR + 倾斜", en: "DOM + LiDAR + Oblique" } },
  { code: "D2", sat: ["none", "不可见", "Invisible"], dom: ["half", "仅成片残损", "Coarse only"], obl: ["full", "极佳", "Primary"], gnd: ["full", "佳", "Good"], lid: ["half", "大型缺失", "Large only"], rec: { zh: "倾斜原图 + 小站近景", en: "Oblique + Ground" } },
  { code: "D3", sat: ["none", "不可见", "Invisible"], dom: ["none", "顶视遮挡", "Occluded"], obl: ["full", "低倾角侧面", "Low-angle"], gnd: ["full", "立面极佳", "Primary"], lid: ["half", "侧扫高密", "Side-scan"], rec: { zh: "地面小站 + 倾斜侧面", en: "Ground + Low Oblique" } },
  { code: "D4", sat: ["none", "不可见", "Invisible"], dom: ["none", "仅 >15cm", ">15cm only"], obl: ["full", "≥5cm 宏观", "Macro ≥5cm"], gnd: ["full", "含细缝极佳", "Primary"], lid: ["none", "难以分辨", "Unresolved"], rec: { zh: "地面小站 + 倾斜原图", en: "Ground + Oblique" } },
  { code: "D5", sat: ["none", "不可见", "Invisible"], dom: ["full", "需 ≤5cm", "≤5cm DOM"], obl: ["full", "极佳", "Primary"], gnd: ["full", "极佳", "Primary"], lid: ["full", "高密 DSM", "Dense DSM"], rec: { zh: "倾斜 + 高分 DOM + 小站", en: "Oblique + Hi-DOM + Ground" } },
  { code: "D6", sat: ["none", "不可见", "Invisible"], dom: ["none", "分辨不足", "Unresolved"], obl: ["full", "砖石/片状", "Coarse"], gnd: ["full", "极佳主力", "Primary"], lid: ["none", "不可见", "Invisible"], rec: { zh: "地面小站 + 高分倾斜", en: "Ground + High-Res Oblique" } },
  { code: "D7", sat: ["none", "不可见", "Invisible"], dom: ["none", "不可靠", "Unreliable"], obl: ["half", "仅强泛白", "Strong only"], gnd: ["full", "唯一主力", "Sole Primary"], lid: ["none", "不可见", "Invisible"], rec: { zh: "仅地面小站 / 贴近立面", en: "Ground Closeup Only" } },
  { code: "D8", sat: ["half", "大片林灌", "Heavy woods"], dom: ["full", "极佳", "Primary"], obl: ["full", "极佳", "Primary"], gnd: ["full", "极佳", "Primary"], lid: ["full", "冠层高度", "3D Canopy"], rec: { zh: "三光学平台 + LiDAR", en: "All Optical + LiDAR" } },
  { code: "A1", sat: ["full", "路网明显", "Clear roads"], dom: ["full", "极佳主力", "Primary"], obl: ["full", "极佳", "Primary"], gnd: ["none", "视野受限", "Masked"], lid: ["half", "配合影像", "With RGB"], rec: { zh: "DOM + 倾斜 (+ 卫星)", en: "DOM + Oblique (+ Sat)" } },
  { code: "A2", sat: ["none", "不可见", "Invisible"], dom: ["none", "不可见", "Invisible"], obl: ["half", "需三维重建", "Needs 3D"], gnd: ["none", "透视误导", "Biased"], lid: ["full", "倾角/偏心", "Sole Primary"], rec: { zh: "3D LiDAR / 倾斜三维模型", en: "3D LiDAR / 3D Mesh" } }
];

export const PIPELINE_STAGES = [
  {
    id: "s1", step: "STAGE 01",
    title: { zh: "多平台统一打包与防泄漏隔离", en: "Multi-Platform Pack & Leakage-Free Splits" },
    short: { zh: "4,500 样本统一归档 · 严格 5 折空间隔离", en: "4,500 unified samples · strict 5-fold spatial splits" },
    formula: `<span class="cm"># Unified Dataset Composition (manifest_pathoml_v1.csv)</span>
Total = <span class="hl">4,500</span> items
  ├── Pure Great Wall Labeled (<span class="hl">2,818</span>): W80 DOM (1,192) + Xiaozhan (957) + Shanhaiguan (361) + Laiyuan T3 (161) + UAV V2.1 (147)
  ├── External Transfer Pool  (<span class="hl">1,082</span>): MSD-Det masonry decay  <span class="cm">→ TRAIN-ONLY (0 test leakage!)</span>
  └── Unlabeled Earthen Pool  (<span class="hl">  600</span>): Gansu/Shaanxi/Shanxi/Ningxia field photos <span class="cm">→ D3 mining</span>

Split Protocol: <span class="hl">fold_strict ∈ {0,1,2,3,4}</span> (26 spatial blocks + geographic quintiles, zero photo/parent overlap)`,
    specs: [
      { k: { zh: "物理隔离", en: "Strict Isolation" }, v: { zh: "独立部署于 GW-PathoML-v1.0，与冻结的 GW-TriView-v2.1 实现零污染物理隔离。", en: "Isolated in GW-PathoML-v1.0 with zero mutations to frozen GW-TriView-v2.1 artifacts." } },
      { k: { zh: "零测试泄漏", en: "Zero Test Leakage" }, v: { zh: "所有 AUROC / AP / F1 与 Bootstrap 95% CI 仅在纯长城留出折（OOF）计算；MSD-Det 绝不入测试集。", en: "All metrics and group-clustered 95% CIs are computed exclusively on pure-GW held-out folds." } }
    ]
  },
  {
    id: "s2", step: "STAGE 02",
    title: { zh: "双冻结视觉基座同构表征提取", en: "Isomorphic Dual Frozen Foundation Backbones" },
    short: { zh: "DINOv3 ViT-L/16 + OpenCLIP ViT-L/14-336", en: "DINOv3 ViT-L/16 + OpenCLIP ViT-L/14-336" },
    formula: `<span class="cm"># Block-L2 Normalized Pooled Representation (S116 A6000)</span>
z_dino = concat([L2(cls), L2(mean_patch), L2(max_patch)]) / √3   <span class="cm">∈ ℝ^3072  (Geometry / Texture)</span>
z_clip = concat([L2(cls), L2(mean_patch), L2(max_patch)]) / √3   <span class="cm">∈ ℝ^3072  (Semantics / Zero-Shot)</span>
<span class="hl">x_i = concat([z_dino, z_clip]) ∈ ℝ^6144</span>  <span class="cm">(100% isomorphic w/ GW-TriView v2.1; 53.63 MB, 0 NaN)</span>`,
    specs: [
      { k: { zh: "互补特性", en: "Backbone Synergy" }, v: { zh: "自监督结构基座 DINOv3（0.9315）在几何裂缝/冲沟上显著领先 OpenCLIP（0.8965），OpenCLIP 补齐语义对齐与 D3 零样本检索。", en: "DINOv3 (0.9315) dominates fine texture/geometry over OpenCLIP (0.8965), while OpenCLIP anchors semantic transfer & zero-shot D3 mining." } },
      { k: { zh: "跨库复现", en: "Feature Reuse" }, v: { zh: "与 GW-TriView-v2.1 100% 同构，可直接零误差复用于 1,201 个 W80 微段的全视角推理。", en: "100% protocol-identical with GW-TriView v2.1, enabling zero-drift inference over all 1,201 W80 segments." } }
    ]
  },
  {
    id: "s3", step: "STAGE 03",
    title: { zh: "双重掩膜双分支学习与 M6 混合集成", en: "Dual-Mask Learning & M6 Hybrid Ensemble" },
    short: { zh: "M4 线性探针 + M5b FiLM-MLP/ASL → M6 Hybrid", en: "M4 Masked Linear + M5b FiLM-MLP/ASL → M6 Hybrid" },
    formula: `<span class="cm"># 1) Dual Label × Physical Visibility Mask</span>
<span class="hl">M_{i,c} = 1(Y_{i,c} ∈ {0,1}) · V_{platform(i), c}</span>   where Y ∈ {1, 0, -1}, V ∈ {0,1}^{3×9}

<span class="cm"># 2) Platform-Conditioned FiLM Modulation (M5b) + Masked Asymmetric Loss</span>
h₁ = GELU(LN(W₁ [LN(x_i) ∥ p_i]))
<span class="hl">h̃₁ = h₁ ⊙ (1 + 0.25·tanh(γ(p_i))) + 0.25·β(p_i)</span>
L_ASL = Σ_{i,c} M_{i,c} · ASL(σ(logits_{i,c}), Y_{i,c}; γ⁻=2.0, clip=0.05) / Σ M_{i,c}

<span class="cm"># 3) Strictly Fold-Matched OOF Ensemble (Best Overall)</span>
<span class="hl">p_M6 = 0.5 · p_M4(GW Linear) + 0.5 · p_M5b(FiLM MLP + MSD Transfer)</span>   → AUROC 0.9365 / AP 0.8257`,
    specs: [
      { k: { zh: "为何双分支混合？", en: "Why Hybrid M6?" }, v: { zh: "M4 强正则线性边界在低正例率宏观类（DOM A1/D8）极稳；M5b 配合 MSD-Det 非线性迁移将 D4 裂隙 AP 由 0.768 拉升至 0.866、D6 剥落由 0.590 拉升至 0.677。", en: "M4 linear regularization stabilizes rare macro DOM classes (A1/D8), while M5b + MSD-Det lifts fine D4 cracks (AP 0.768→0.866) and D6 spalling (0.590→0.677)." } },
      { k: { zh: "零平台作弊", en: "Within-Platform Verified" }, v: { zh: "排除跨平台患病率膨胀后，三平台内部均分依旧扎实：地面 0.9443、倾斜 0.9108、DOM 0.8217。", en: "Within-platform M6 Macro AUROCs confirm genuine visual discrimination: Ground 0.9443, Oblique 0.9108, DOM 0.8217." } }
    ]
  },
  {
    id: "s4", step: "STAGE 04",
    title: { zh: "微段级物理权重融合与 3D LiDAR 独立核验", en: "Micro-Segment Fusion & Objective 3D LiDAR Audit" },
    short: { zh: "1,201 段零泄漏融合 · 客观三维真值交叉验证", en: "1,201 OOF segments · objective 3D geometry check" },
    formula: `<span class="cm"># Strictly Out-Of-Fold Multi-Platform Segment Aggregation</span>
For segment s in fold f:
  p_s(plat, c) = mean_{img ∈ s, plat} M6^{(−f)}(img, c)    if V_{plat, c} = 1  else  <span class="hl">NaN (Masked)</span>
  <span class="hl">p_fused(s, c) = Σ_plat w_{plat, c} · p_s(plat, c) / Σ_plat w_{plat, c}</span>

<span class="cm"># Objective 3D LiDAR Ground-Truth Audit (26 Spatial Blocks)</span>
D1 (Non-Cut ≥15%):  Fused <span class="hl">0.8020</span> > DOM 0.7952 > Oblique 0.7687 > Ground 0.5974
A1 (Road/Crop Cut): Fused <span class="hl">0.8384</span> > DOM 0.8309 > Oblique 0.8213  (Ground = NaN)`,
    specs: [
      { k: { zh: "物理权重清晰", en: "Physical Weighting" }, v: { zh: "微段档案表严格保留不可见传感器为 NaN（如地面图对 A1、DOM 对 D2/D3/D4/D6/D7），按可见平台融合。", en: "Invisible sensor cells remain strictly NaN in the segment profile table; fusion only aggregates physically visible platforms." } },
      { k: { zh: "三材质规律验证", en: "Material Plausibility" }, v: { zh: "土墙（727）、石墙（409）、砖墙（65）输出概率完全符合长城工程劣化谱系。", en: "Predicted distributions across Earthen (727), Stone (409), and Brick (65) segments match heritage engineering priors." } }
    ]
  },
  {
    id: "s5", step: "STAGE 05",
    title: { zh: "D3 冷启动破局、1,201 段精标与多省扩容（进行中）", en: "D3 Cold-Start, Neon XHigh Labeling & Expansion (Live)" },
    short: { zh: "12 路 Neon XHigh 精标 + 556.86 km 真实像素扩容", en: "12-agent Neon XHigh 9-class + 556.86 km expansion" },
    formula: `<span class="cm"># Live Active Upgrade Track (GW-PathoML v1.1 → v2.0)</span>
1. <span class="hl">D3 Basal Undercutting Cold-Start</span>: OpenCLIP zero-shot mined 233 candidates (110-image offline review desk)
2. <span class="hl">1,201 W80 Full 9-Class Labeling</span>: 201 SHA-256 aligned 5-view collages → 12 concurrent <span class="hl">Gemini Neon (XHigh)</span> annotators
   + 3D LiDAR cross-audit & conflict arbitration (unlocks supervised D3 across 237.51 km)
3. <span class="hl">Task B Multi-Province Real-Pixel Expansion</span>: Zero-placeholder NAS audit confirmed <span class="hl">2,833 segs / 556.86 km</span>
   real Air+Ground (+319.35 km outside W80 across Gansu, Hebei, Shanxi, Inner Mongolia, Shaanxi)`,
    specs: [
      { k: { zh: "补齐最后一类", en: "Closing the 9th Class" }, v: { zh: "全量 1,201 段 5 视角精标完成后，将实现全部 8+1 类 100% 有监督闭环与跨视角冲突分析。", en: "Completes full supervised 8+1 training across 237.51 km with cross-view disagreement auditing." } },
      { k: { zh: "跨省留一泛化", en: "Leave-One-Province-Out" }, v: { zh: "接入真实像素多省扩容池后，可开展严苛的跨省盲测与全线 200 m 微段专题库更新。", en: "Real-pixel multi-province expansion enables rigorous leave-one-province-out generalization and WebGIS updates." } }
    ]
  }
];

export const FIGURES = [
  {
    id: "patho1", track: "pathoml",
    trackLabel: { zh: "主线 B · GW-PathoML v1.0", en: "Track B · GW-PathoML v1.0" },
    src: "assets/figures/pathoml_fig01.webp",
    title: { zh: "Fig 1 · 传感器可观测性掩膜、8 类逐类精度与跨模型消融总榜", en: "Fig 1 · Sensor-Visibility Mask, Per-Class Scores & Model Ablation" },
    caption: { zh: "左：SV-MMLL 三平台 9 类可观测性矩阵；中：M6 严格 5 折 OOF 逐类 AUROC/AP/F1 及 95% CI；右：M1 零样本至 M6 混合集成的全面消融对比。", en: "Left: 3×9 sensor-visibility matrix V; Center: M6 strict 5-fold OOF per-class AUROC/AP/F1 with 95% CI; Right: full M1–M6 ablation leaderboard." }
  },
  {
    id: "patho2", track: "pathoml",
    trackLabel: { zh: "主线 B · GW-PathoML v1.0", en: "Track B · GW-PathoML v1.0" },
    src: "assets/figures/pathoml_fig02.webp",
    title: { zh: "Fig 2 · 1,201 个 W80 微段多平台病害融合与三材质物理核验", en: "Fig 2 · 1,201 W80 Segment Fusion vs. 3D LiDAR & Material Plausibility" },
    caption: { zh: "左：客观 3D LiDAR 真值下多平台融合稳定优于单视角（D1 0.802 / D8 0.792 / A1 0.838）；右：土墙(727)、石墙(409)、砖墙(65) 病害概率热图完全契合工程规律。", en: "Left: Multi-platform fusion outperforms single views on objective 3D LiDAR truth; Right: Earthen/Stone/Brick probability heatmap confirms physical consistency." }
  },
  {
    id: "tri1", track: "triview",
    trackLabel: { zh: "主线 A · GW-TriView v2.1", en: "Track A · GW-TriView v2.1" },
    src: "assets/figures/triview_fig01.webp",
    title: { zh: "TriView Fig 1 · 三材质多视角真实样例、±5 m 走廊与 LiDAR 剖面", en: "TriView Fig 1 · Multi-View Real Examples, ±5 m Corridor & LiDAR Profiles" },
    caption: { zh: "展示砖墙、石墙、夯土三材质在地面小站、无人机倾斜、31 cm DOM 及 3D LiDAR 精确断面上的对应关系与核心研究设计。", en: "Real paired examples across brick, stone, and earthen walls illustrating ground, oblique UAV, 31 cm DOM ±5 m corridors, and 3D LiDAR cross-sections." }
  },
  {
    id: "tri2", track: "triview",
    trackLabel: { zh: "主线 A · GW-TriView v2.1", en: "Track A · GW-TriView v2.1" },
    src: "assets/figures/triview_fig02.webp",
    title: { zh: "TriView Fig 2 · 段间材质先验 vs 段内真实退化的双层级机制分离", en: "TriView Fig 2 · Between- vs. Within-Segment Dissociation Mechanism" },
    caption: { zh: "揭示地面照片偏向跨区材质/段间先验（CLIP H6 +0.031, p_Holm=0.018），而航拍 DOM 偏向捕捉同段内部真实退化梯度（DINO B9c −0.062, p=0.019）。", en: "Demonstrates how ground views favor between-parent material context while aerial DOM tracks true within-parent structural degradation." }
  },
  {
    id: "tri3", track: "triview",
    trackLabel: { zh: "主线 A · GW-TriView v2.1", en: "Track A · GW-TriView v2.1" },
    src: "assets/figures/triview_fig03.webp",
    title: { zh: "TriView Fig 3 · 航拍特征互换、互斥地面点位与等维 Off-Wall Shift 对照", en: "TriView Fig 3 · Aerial Feature Swap, Disjoint Ground & Off-Wall Shift" },
    caption: { zh: "将 DOM 窗口平移至墙外 +10..20 m（等维 Off-Wall Shift）后精度显著跌破墙上走廊（p<0.001），确证视觉信号确实来自墙体本体而非山坡环境捷径。", en: "Shifting DOM windows +10..20 m off-wall collapses performance below on-wall corridors (p<0.001), ruling out background terrain shortcuts." }
  },
  {
    id: "tri4", track: "triview",
    trackLabel: { zh: "主线 A · GW-TriView v2.1", en: "Track A · GW-TriView v2.1" },
    src: "assets/figures/triview_fig04.webp",
    title: { zh: "TriView Fig 4 · 严格嵌套巡查里程收益曲线与零共享地理留出", en: "TriView Fig 4 · Survey Triage Gain Curves & Strict Zero-Overlap Holdout" },
    caption: { zh: "在统一单表巡查分诊评估中，DOM 走廊模型相对历史文保档案带来 +28.3 pp [+12.2, +38.4] 的高危段检出净增益。", en: "Unified single-list survey triage shows +28.3 pp [+12.2, +38.4] capture gain of on-wall DOM screening over historical archive priority." }
  }
];

export const DUAL_TRACKS = [
  {
    id: "trackB", active: true,
    status: { zh: "主线 B · 当前主攻核心（v1.0 已跑通 → v2.0 扩容精标中）", en: "Track B · Active Flagship (v1.0 Complete → v2.0 Scaling)" },
    title: { zh: "GW-PathoML：多平台尺度解耦具体病害分类", en: "GW-PathoML: Sensor-Visibility-Aware Multi-Label Pathology" },
    desc: { zh: "回答“每一段长城具体发生了哪几类国标病害，以及应该用哪类传感器去算才不产生幻觉”。", en: "Answers which specific statutory pathologies occur on each segment and which sensors can physically observe them without hallucination." },
    bullets: {
      zh: [
        "体系：国标/京标/ICOMOS/400 篇文献收敛的 8+1 标准病害体系（A2 单留 3D）",
        "算法：SV-MMLL 双掩膜 + DINOv3/OpenCLIP 双基座 + M6 混合集成（Macro-8 AUROC 0.9365 / AP 0.8257）",
        "验证：1,201 个 W80 微段客观 3D LiDAR 验证（D1 0.802 / D8 0.792 / A1 0.838）与三材质自洽",
        "正在执行：12 路 Neon XHigh 逐段精标 1,201 段 9 类标签 + 真实像素 556.86 km 多省扩容"
      ],
      en: [
        "Taxonomy: 8+1 standard classes triangulated from DB11/WW/GB, ICOMOS & 771 literature records",
        "Method: SV-MMLL dual masking + DINOv3/OpenCLIP + M6 Hybrid (Macro-8 AUROC 0.9365 / AP 0.8257)",
        "Audit: Independent 3D LiDAR check across 1,201 W80 segments (D1 0.802 / D8 0.792 / A1 0.838)",
        "Live Now: 12-agent Neon XHigh 9-class labeling of 1,201 segments + 556.86 km real-pixel expansion"
      ]
    }
  },
  {
    id: "trackA", active: false,
    status: { zh: "主线 A · 100% 冻结锁定（npj Heritage Science 投稿包完备）", en: "Track A · 100% Frozen Lock (Ready for npj Heritage Science)" },
    title: { zh: "GW-TriView v2.1.1：宏观保存状态与多视角分化机制", en: "GW-TriView v2.1.1: Macro Screening & Multi-View Mechanism" },
    desc: { zh: "回答“地面照、无人机倾斜与正射 DOM 看长城宏观退化时为何表现分化，以及如何指导全线巡查分诊”。", en: "Explains why ground, oblique UAV, and nadir DOM diverge when screening macro degradation and quantifies real corridor triage gains." },
    bullets: {
      zh: [
        "交付：14 页英文正文 PDF + 4 页补充材料 PDF + 4 张 300 DPI 主图 + 41 篇核验 DOI + 投稿信",
        "审稿清零：经三轮独立代码与统计盲审（T0-1 至 T0-9、P1-1 至 P1-9 全部清零，57 文件 SHA-256 校验）",
        "机制发现：地面视角偏段间材质上下文，航拍 DOM 偏段内真实退化；Off-Wall Shift 排除地形捷径",
        "工程收益：DOM 走廊筛查相对历史文保档案提升 +28.3 pp 巡查分诊捕获率"
      ],
      en: [
        "Package: 14-pp LaTeX/PDF manuscript + 4-pp SI + 4 publication figures + 41 verified DOIs + cover letter",
        "Audit: Zero blockers across 3 external review rounds (T0-1..T0-9, P1-1..P1-9 cleared; 57 SHA-256 hashes)",
        "Mechanism: Ground captures between-parent priors; aerial DOM captures within-parent decay (Off-Wall p<0.001)",
        "Utility: +28.3 pp [+12.2, +38.4] survey triage gain over historical archive prioritization"
      ]
    }
  }
];

export const TIMELINE = [
  {
    stage: "PHASE 01", state: "done",
    badge: { zh: "已冻结锁定", en: "Frozen Lock" },
    title: { zh: "GW-TriView v2.1.1-FinalLock 宏观多视角机制与 3D LiDAR 基准定型", en: "GW-TriView v2.1.1-FinalLock Multi-View & 3D LiDAR Benchmark" },
    desc: { zh: "在 1,201 个明长城 W80 微段（237.51 km）上建立零循环客观 3D LiDAR 断面真值，阐明段间 vs 段内分化机制，完成 *npj Heritage Science* 完整投稿包。", en: "Established objective 3D LiDAR baselines across 1,201 W80 segments (237.51 km), proved between- vs. within-segment dissociation, and locked the full npj Heritage Science submission package." }
  },
  {
    stage: "PHASE 02", state: "done",
    badge: { zh: "已完成定型", en: "Completed" },
    title: { zh: "四重实证收敛 8+1 长城标准病害分类体系与物理可观测矩阵", en: "Four-Source Standard 8+1 Taxonomy & Sensor-Visibility Matrix" },
    desc: { zh: "系统对齐 DB11/T 2491—2025、WW/T 0040、GB/T 30688、ICOMOS-ISCS 及 400 篇文献 771 条纯长城记录（前 12 词覆盖 84.6%），确立形态-营力分离与五平台可见性边界。", en: "Triangulated DB11/T 2491—2025, WW/T 0040, GB/T 30688, ICOMOS-ISCS, and 771 denoised Great Wall records (top-12 = 84.6%), locking the 5-sensor observability matrix." }
  },
  {
    stage: "PHASE 03", state: "done",
    badge: { zh: "v1.0 已交付", en: "v1.0 Delivered" },
    title: { zh: "GW-PathoML v1.0（SV-MMLL）跑通单图基准与 1,201 微段融合验证", en: "GW-PathoML v1.0 (SV-MMLL) Single-Image & 1,201-Segment Benchmark" },
    desc: { zh: "在 S116 A6000 上完成 4,500 样本双基座特征抽取与 8 模型 5 折严格 OOF 消融（M6 AUROC 0.9365 / AP 0.8257），完成 1,201 段 LiDAR 与三材质核验及 D3 零样本 110 图核验台。", en: "Trained 8 strict 5-fold OOF models over 4,500 items (M6 AUROC 0.9365 / AP 0.8257), validated 1,201-segment fusion against 3D LiDAR, and built the 110-image D3 review desk." }
  },
  {
    stage: "PHASE 04", state: "live",
    badge: { zh: "正在实时推进", en: "Live In Progress" },
    title: { zh: "12 路 Gemini Neon (XHigh) 1,201 段 9 类全量精标 + 多省真实像素扩容", en: "12-Agent Neon XHigh 1,201-Segment 9-Class Labeling & 556.86 km Expansion" },
    desc: { zh: "201 张 SHA-256 严格对齐的 5 视角高清拼图正在并发逐段精标 9 类病害（彻底点亮 D3 有监督分类）；同步完成 NAS 去占位框核查，确认 2,833 段（556.86 km）真实空+地像素（含 W80 外新增 319.35 km）。", en: "12 concurrent Neon XHigh vision agents are labeling all 1,201 SHA-256-verified 5-view segment collages across all 9 classes (unlocking supervised D3), alongside real-pixel NAS expansion to 2,833 Air+Ground segments (556.86 km)." }
  },
  {
    stage: "PHASE 05", state: "next",
    badge: { zh: "下一阶段规划", en: "Next Milestone" },
    title: { zh: "跨省留一法泛化、Patch 级病害可解释定位与全线专题矢量库更新", en: "Leave-One-Province-Out Generalization, Patch Localization & Full-Line WebGIS" },
    desc: { zh: "开展“无物理掩膜 vs 有物理掩膜”消融、端到端多平台 MIL 聚合对比、Patch 级热力图定位及跨省盲测，冲击 ISPRS JPRS / IEEE TGRS 顶刊并将 9 类标准病害全面写入全线 200 m 矢量库。", en: "Execute mask ablation, end-to-end multi-view MIL fusion, patch-level visual grounding, and leave-one-province-out generalization for ISPRS JPRS / IEEE TGRS while updating the full-line 200 m thematic vector DB." }
  }
];

export const BIBTEX = `@article{gw_pathoml_svmmll_2026,
  title   = {GW-PathoML: Sensor-Visibility-Aware Masked Multi-Label Learning for
             Standardized Multi-Platform Pathology Assessment of the Ming Great Wall},
  author  = {Great Wall Multimodal Heritage AI Research Group},
  year    = {2026},
  note    = {Research Roadmap & Benchmark v1.0 (8+1 Statutory Taxonomy, SV-MMLL Hybrid, 1,201 W80 3D LiDAR Audit)}
}

@article{gw_triview_2026,
  title   = {GW-TriView: Multi-View Dissociation and Objective 3D LiDAR Benchmarking
             for Large-Scale Degradation Screening of the Ming Great Wall},
  author  = {Great Wall Multimodal Heritage AI Research Group},
  year    = {2026},
  note    = {v2.1.1-FinalLock Manuscript Package (Prepared for npj Heritage Science)}
}`;

export const SOURCES_HTML = {
  zh: `
    <p><strong>现行文保标准</strong>：《文物保护工程勘察规范 长城》（DB11/T 2491—2025）、《土遗址保护工程勘察规范》（WW/T 0040—2012）、《馆藏砖石文物病害与图示》（GB/T 30688—2014）、GB/T 39056—2020、WW/T 0110—2020 及 ICOMOS-ISCS（2008）国际石质劣化图示词汇表。</p>
    <p><strong>开源/公开基准</strong>：山海关长城病害数据集（Li et al., 2023）、MSD-Det 砖石古建病害基准（严格仅作训练迁移，零测试泄漏）、甘肃夯土长城失稳研究（Wang et al., 2025, <em>npj Heritage Science</em>）。</p>
    <p><strong>首页背景视觉素材</strong>：金山岭长城航拍/山脊风光摄影原图由 <a href="https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg" target="_blank" rel="noopener">Severin.stalder</a> 拍摄，按 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> 协议共享并经 WebP 压缩适配。</p>
    <p><strong>实验数据与科研图件</strong>：所有基准数据（<code>research_data.json</code>）、1,201 微段档案（<code>w80_segments.json</code>）与 6 张 300 DPI 主图均由本项目冻结验证脚本直接生成，严守空间防泄漏协议。</p>
  `,
  en: `
    <p><strong>Conservation Standards</strong>: DB11/T 2491—2025 (Great Wall Survey Spec), WW/T 0040—2012 (Earthen Sites), GB/T 30688—2014 &amp; GB/T 39056—2020 (Masonry/Stone Heritage), WW/T 0110—2020, and the ICOMOS-ISCS (2008) Illustrated Glossary on Stone Deterioration Patterns.</p>
    <p><strong>Public Benchmarks</strong>: Shanhaiguan Great Wall dataset (Li et al., 2023), MSD-Det masonry decay benchmark (strictly training-only transfer, zero test leakage), and Wang et al. (2025, <em>npj Heritage Science</em>).</p>
    <p><strong>Hero Cover Photo</strong>: Jinshanling Great Wall ridge photograph by <a href="https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg" target="_blank" rel="noopener">Severin.stalder</a>, shared under <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> and WebP-optimized.</p>
    <p><strong>Empirical Data &amp; Figures</strong>: All metrics (<code>research_data.json</code>), 1,201 segment profiles (<code>w80_segments.json</code>), and six 300 DPI figures are generated directly from verified spatial-OOF experimental pipelines.</p>
  `
};

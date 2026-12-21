// Clean, streamlined bilingual content synced to GW-PathoML v2.0 (Completed) & v3.0 (8,703 km Running)

export const I18N = {
  zh: {
    pageTitle: "明长城多模态病害智能评估 · 研究思路与路线 | GW-PathoML",
    brandTitle: "明长城病害研究路线",
    navOverview: "核心思路",
    navTaxonomy: "9 类病害",
    navModality: "模态分工",
    navFramework: "算法流程",
    navResults: "成果与进展",
    btnCite: "引用",
    heroEyebrow: "学术分享 · 2026.12 实时同步至 v2.0 成果 & v3.0 全线推进",
    heroTitle: "明长城多模态病害智能评估<br>研究思路与技术路线",
    heroLead: "核心理念一句话：<strong>不强迫任何传感器瞎猜它看不见的病害。</strong>我们按国标收敛出 <strong>8+1 类标准病害</strong>，让卫星、无人机正射、无人机倾斜与地面近景各司其职，通过物理可见性门控融合输出逐段病害画像，并用客观 3D LiDAR 交叉验证。",
    ctaStart: "30 秒看懂研究主线",
    ctaResults: "直接看最新成果与主图",
    kpi1: "国标对齐标准病害（含新解锁 D3）",
    kpi2: "单图 5 折 AUROC · v2.0 微段 AP 0.9327",
    kpi3: "v2.0 已完成 5 省 2,730 段实景验证",
    kpi4: "v3.0 全线 44,042 微段 4 平台推理中",
    s1Title: "四步看懂整个研究思路",
    s1Sub: "传统遥感容易“一张航片硬猜所有病害”产生跨尺度幻觉。我们的研究路线拆解为清晰的四步闭环：",
    s2Title: "确定了哪 9 类病害？怎么定的？",
    s2Sub: "并非主观列清单，而是由国家/国际标准与 400 篇病害文献实证交叉收敛，形成 8 类本体病害 + 1 类防混淆辅助类。",
    drawerLitSummary: "展开查看：400 篇文献 771 条实证频次与标准规范明细",
    s3Title: "不同数据各干各的活：谁看什么病害？",
    s3Sub: "点击下方任意一种观测数据，立刻看到它“负责识别”与“物理屏蔽（绝不瞎猜）”的病害边界：",
    drawerMatSummary: "展开查看：完整 10 类病害 × 5 类传感器可观测性对照表",
    s4Title: "整体算法框架：SV-MMLL 物理门控多平台融合",
    s4Sub: "不堆砌黑箱：先用双视觉大模型提特征，再按“当前镜头物理看得见”做门控学习，最后融合输出每 200 m 微段的 9 类病害档案。",
    drawerAlgSummary: "展开查看：核心数学公式与 v1.0 / v2.0 完整消融实验表",
    s5Title: "核心实证结果与演进路线",
    s5Sub: "所有结果均在严格空间隔离（零泄漏）条件下测试，已实时同步至 2026-12-21 最新进展。",
    figHeading: "核心实验主图（点击放大高清查看）",
    roadHeading: "研究演进路线图",
    drawerExpSummary: "拓展浏览：在线检索 1,201 个明长城 W80 微段多平台病害概率（237.51 km）",
    drawerTriSummary: "拓展浏览：前期冻结底座 GW-TriView v2.1（npj Heritage Science 投稿包 4 图）",
    triDesc: "前期主线 A（GW-TriView v2.1.1-FinalLock）已 100% 冻结待投，阐明“地面视角偏段间材质先验 vs 航拍 DOM 偏段内真实退化”机制，并在统一巡查分诊中相对历史档案实现 +28.3 pp 捕获净增益。",
    colSeg: "微段 / 地点",
    colMat: "材质",
    footerTitle: "明长城多模态病害智能评估 · 学术分享站",
    footerMeta: "更新日期：2026-12-21 · 零外链静态部署 · 中英双语",
    btnSources: "数据与图源",
    btnCiteFoot: "复制引用",
    btnTop: "返回顶部 ↑",
    citeTitle: "学术引用格式 (BibTeX)",
    copyBib: "一键复制 BibTeX",
    srcTitle: "标准规范与视觉素材说明",
    copied: "已复制 BibTeX 到剪贴板",
    searchPh: "搜索微段编号或县名（如 迁西、民勤、山丹）...",
    allProv: "全部省份",
    allMat: "全部材质",
  },
  en: {
    pageTitle: "Multimodal Great Wall Pathology · Research Roadmap | GW-PathoML",
    brandTitle: "Great Wall Pathology Roadmap",
    navOverview: "Big Picture",
    navTaxonomy: "9 Pathologies",
    navModality: "Modality Split",
    navFramework: "Pipeline",
    navResults: "Results & Progress",
    btnCite: "Cite",
    heroEyebrow: "Academic Sharing · Synced Dec 2026 to v2.0 Completed & v3.0 Full-Line Run",
    heroTitle: "Multimodal Pathology Assessment<br>for the Ming Great Wall",
    heroLead: "One core principle: <strong>never force a sensor to guess what it physically cannot see.</strong> We define <strong>8+1 statutory pathologies</strong>, assign each sensing platform only what its resolution and viewpoint truly resolve, fuse predictions via physical visibility gating, and audit them with objective 3D LiDAR.",
    ctaStart: "30-Second Overview",
    ctaResults: "Jump to Latest Results",
    kpi1: "Statutory Pathologies (D3 Unlocked)",
    kpi2: "Single-Image AUROC · v2.0 Segment AP 0.9327",
    kpi3: "v2.0 Verified Across 5 Provinces (2,730 Segs)",
    kpi4: "v3.0 Full-Line 44,042 Segs Running Now",
    s1Title: "The Entire Research Idea in Four Steps",
    s1Sub: "Instead of forcing one aerial image to hallucinate every surface flaw, we decouple the problem into four clean stages:",
    s2Title: "Which 9 Pathologies? How Were They Defined?",
    s2Sub: "Triangulated from statutory conservation codes, ICOMOS-ISCS, and empirical frequency mining of 400 Great Wall papers.",
    drawerLitSummary: "Expand details: 771 literature records frequency & statutory standards",
    s3Title: "Modality Division: Each Sensor Does Its Own Job",
    s3Sub: "Click any sensing platform below to see which pathologies are ACTIVE vs. strictly MASKED (zero guessing):",
    drawerMatSummary: "Expand details: Complete 10 pathologies × 5 sensors observability table",
    s4Title: "Algorithmic Framework: SV-MMLL Physical-Gated Fusion",
    s4Sub: "Simple, interpretable, leakage-free: extract frozen dual vision features, gate training strictly by sensor observability, and fuse per 200 m segment.",
    drawerAlgSummary: "Expand details: Mathematical formulation & full v1.0 / v2.0 ablation tables",
    s5Title: "Key Empirical Results & Live Roadmap",
    s5Sub: "All benchmarks run under strict spatial isolation (zero leakage), synced live as of 2026-12-21.",
    figHeading: "Core Publication Figures (Click to Zoom)",
    roadHeading: "Research Evolution Roadmap",
    drawerExpSummary: "Optional Explorer: Search all 1,201 Ming Great Wall W80 segments (237.51 km)",
    drawerTriSummary: "Related Track A: Frozen GW-TriView v2.1 (npj Heritage Science 4 Figures)",
    triDesc: "Track A (GW-TriView v2.1.1-FinalLock) is 100% frozen for submission, proving between- vs. within-segment multi-view dissociation and +28.3 pp survey triage gain over archives.",
    colSeg: "Segment / Location",
    colMat: "Material",
    footerTitle: "Multimodal Great Wall Pathology · Academic Sharing Portal",
    footerMeta: "Updated 2026-12-21 · Self-Contained Static Site · Bilingual",
    btnSources: "Standards & Credits",
    btnCiteFoot: "Copy BibTeX",
    btnTop: "Back to Top ↑",
    citeTitle: "Academic Citation (BibTeX)",
    copyBib: "Copy BibTeX",
    srcTitle: "Standards, Datasets & Visual Credits",
    copied: "BibTeX copied to clipboard",
    searchPh: "Search segment ID or county (e.g., 130227, 迁西, 民勤)...",
    allProv: "All Provinces",
    allMat: "All Materials",
  }
};

export const STORY_STEPS = [
  {
    num: "STEP 01",
    title: { zh: "定病害：查哪几类？", en: "1. Define What to Detect" },
    desc: { zh: "对齐国标、京标、ICOMOS 与 400 篇文献实证，收敛为 8 类本体病害 + 1 类人为切割（A2 歪闪单留 3D）。", en: "Converge DB11/WW/GB, ICOMOS, and 400 papers into 8 core pathologies + 1 anthropogenic cut class (A2 kept 3D-only)." }
  },
  {
    num: "STEP 02",
    title: { zh: "分模态：谁看哪几类？", en: "2. Match Sensor to Scale" },
    desc: { zh: "按分辨率与视角硬解耦：顶视看宏观坍塌/切割，倾斜看垛口/冲沟，地面近景看掏蚀/细缝/酥碱，看不见就屏蔽。", en: "Bind classes to physical GSD & view: nadir for macro gaps/cuts, oblique for parapets/gullies, ground for fine facade decay." }
  },
  {
    num: "STEP 03",
    title: { zh: "建模型：怎么防幻觉？", en: "3. Mask-Gated Learning" },
    desc: { zh: "双冻结视觉大模型提特征 + SV-MMLL 物理可见性门控学习，把同一 200 m 微段的多视角预测按物理权重融合。", en: "Frozen DINOv3 + OpenCLIP features trained with SV-MMLL visibility masks, fusing visible views per 200 m segment." }
  },
  {
    num: "STEP 04",
    title: { zh: "验真伪 & 扩至全线", en: "4. LiDAR Audit & Scale" },
    desc: { zh: "用客观 3D LiDAR 独立核验真伪；已完成 1,201 段精标与 5 省 536.8 km 扩容（v2.0），正推进全线 8,703 km（v3.0）。", en: "Independently verified against 3D LiDAR; v2.0 (1,201 gold segments + 536.8 km) is complete and v3.0 (8,703 km) is running." }
  }
];

export const BASIS_PILLS = [
  {
    title: { zh: "① 国家与国际标准对齐", en: "① Statutory & ICOMOS Codes" },
    desc: { zh: "100% 向上兼容 2025 长城京标 DB11/T 2491、土遗址 WW/T 0040、砖石 GB/T 30688 与国际 ICOMOS-ISCS。", en: "Aligned with DB11/T 2491—2025, WW/T 0040, GB/T 30688, and ICOMOS-ISCS (2008)." }
  },
  {
    title: { zh: "② 400 篇文献实证高频覆盖", en: "② 771 Literature Records" },
    desc: { zh: "去噪后的 771 条纯长城记录中，前 12 个高频术语覆盖 84.6%（652/771），土墙与砖石主导谱系清晰。", en: "Top-12 terms cover 84.6% (652/771) of denoised Great Wall records across earthen & masonry walls." }
  },
  {
    title: { zh: "③ 两条铁律杜绝越界", en: "③ Two Iron Rules" },
    desc: { zh: "只按“可见形态”定类（风蚀/冻融归机理层）；只算“当前影像物理可见”的病害，绝不强行跨尺度猜测。", en: "Separate visible morphology from causal drivers, and bind every class to physical sensor visibility." }
  }
];

export const TAXONOMY = [
  {
    code: "D1", name: { zh: "坍塌与结构断失", en: "Collapse & Breach" },
    desc: { zh: "主体墙身倒塌形成豁口、断壁、塌落堆或整段消失（不含现代公路规整切割）。", en: "Wall collapse producing breaches, rubble piles, or structural gaps (excludes modern cuts)." },
    mat: { zh: "砖 / 石 / 土通用", en: "All Materials" },
    sensor: { zh: "DOM + 倾斜 + 地面 + LiDAR", en: "DOM + Oblique + Ground" },
    badge: { zh: "单图 0.901", en: "AUROC 0.901" }
  },
  {
    code: "D2", name: { zh: "砌体残缺与垛口残损", en: "Masonry & Parapet Loss" },
    desc: { zh: "砖石墙顶部垛口、宇墙或敌台局部块砖毛石脱落残缺，下墙主体仍存。", en: "Loss of brick/stone crenellations, parapets, or localized blocks while lower core stands." },
    mat: { zh: "砖 / 石墙专属", en: "Brick & Stone" },
    sensor: { zh: "无人机倾斜 + 地面近景", en: "Oblique + Ground" },
    badge: { zh: "单图 0.953", en: "AUROC 0.953" }
  },
  {
    code: "D3", isNew: true, name: { zh: "墙基掏蚀与凹进", en: "Basal Undercutting" },
    desc: { zh: "墙脚底部风蚀/水蚀/盐析形成内凹槽穴或悬空挑檐，西北夯土失稳“源病害”。", en: "Basal cavities and overhanging eaves at wall bases—key trigger of earthen wall failure." },
    mat: { zh: "夯土为主", en: "Earthen Primary" },
    sensor: { zh: "地面近景 + 低倾角侧面", en: "Ground + Low Oblique" },
    badge: { zh: "v2.0 新解锁 · 0.810", en: "v2.0 Unlocked · 0.810" }, hi: true
  },
  {
    code: "D4", name: { zh: "墙体裂隙与断裂", en: "Cracks & Fissures" },
    desc: { zh: "夯土卸荷/干缩贯通裂隙，或砖石墙体结构裂缝与块体断裂。", en: "Earthen unloading/desiccation fissures and structural masonry cracks." },
    mat: { zh: "砖 / 石 / 土通用", en: "All Materials" },
    sensor: { zh: "地面近景 + 高分倾斜", en: "Ground + Oblique" },
    badge: { zh: "单图 0.945", en: "AUROC 0.945" }
  },
  {
    code: "D5", name: { zh: "夯土雨蚀冲沟", en: "Earthen Rain Gully" },
    desc: { zh: "降雨径流沿夯土墙顶、墙面冲刷形成的竖向或树枝状沟槽。", en: "Vertical or dendritic storm-runoff gullies carved into rammed-earth faces." },
    mat: { zh: "夯土专属", en: "Earthen Only" },
    sensor: { zh: "倾斜 + 高分 DOM + 地面", en: "Oblique + DOM + Ground" },
    badge: { zh: "v2.0 0.988", en: "v2.0 0.988" }
  },
  {
    code: "D6", name: { zh: "表面剥落与片状剥离", en: "Surface Spalling" },
    desc: { zh: "砖石表皮层状剥落起翘，或夯土表层鳞片状、壳状剥离掉块。", en: "Lamellar brick/stone spalling or crust/scale detachment on earthen walls." },
    mat: { zh: "砖 / 石 / 土通用", en: "All Materials" },
    sensor: { zh: "地面近景 + 高分倾斜", en: "Ground + Oblique" },
    badge: { zh: "单图 0.971", en: "AUROC 0.971" }
  },
  {
    code: "D7", name: { zh: "酥碱、粉化与泛盐", en: "Efflorescence & Chalking" },
    desc: { zh: "可溶盐迁移结晶引发的泛白盐霜、表层疏松粉化与蜂窝状酥蚀。", en: "White salt crusts, granular chalking, and honeycomb salt disintegration." },
    mat: { zh: "砖 / 石 / 土通用", en: "All Materials" },
    sensor: { zh: "仅地面近景特写", en: "Ground Closeup Only" },
    badge: { zh: "近景 0.951", en: "Closeup 0.951" }
  },
  {
    code: "D8", name: { zh: "植被入侵与生物侵蚀", en: "Vegetation Invasion" },
    desc: { zh: "墙顶、砖缝或残垣滋生的乔灌木（根劈风险）、杂草与大片苔藓地衣。", en: "Trees, shrubs, dense weeds, and moss growing on wall crests or masonry joints." },
    mat: { zh: "砖 / 石 / 土通用", en: "All Materials" },
    sensor: { zh: "全光学平台 + LiDAR", en: "All Optical + LiDAR" },
    badge: { zh: "单图 0.954", en: "AUROC 0.954" }
  },
  {
    code: "A1", isAux: true, name: { zh: "人为切割与干扰（第 9 类）", en: "Anthropogenic Cut (#9)" },
    desc: { zh: "现代公路、村道、农田耕作或水渠截断墙体；单列防止把公路误判成 D1 自然坍塌。", en: "Modern roads, farmland, or canals cutting walls—isolated to prevent false D1 collapse." },
    mat: { zh: "通用（土墙尤甚）", en: "All (High in Earthen)" },
    sensor: { zh: "DOM + 倾斜 + 卫星", en: "DOM + Oblique + Sat" },
    badge: { zh: "v2.0 0.937", en: "v2.0 0.937" }, hi: true
  }
];

export const BOUNDARY_NOTE = {
  zh: "<strong>边界说明：</strong><code>A2 结构变形与歪闪</code> 因 2D 单图受透视干扰，单留给 <strong>3D LiDAR / 倾斜三维模型 / InSAR</strong>；内部空鼓、微观虫孔及“风化/雨蚀/冻融”等致病营力词均明确不纳入光学分类。",
  en: "<strong>Scope Boundary:</strong> <code>A2 Structural Deformation</code> is reserved strictly for <strong>3D LiDAR / 3D Mesh / InSAR</strong>; internal hollowing, micro-burrows, and causal drivers (wind/rain erosion) are excluded from optical classification."
};

export const MODALITY_CARDS = [
  {
    id: "overhead",
    title: { zh: "① 卫星 / 无人机正射 DOM", en: "① Satellite & UAV DOM" },
    spec: { zh: "顶视宏观 · 3 cm–0.5 m", en: "Nadir Macro · 3 cm–0.5 m" },
    summary: { zh: "大尺度全线筛查主力：只负责识别顶视清楚可见的 4 类宏观病害，对其余 5 类细粒度立面病害严格屏蔽（输出 NaN），绝不跨尺度硬猜。", en: "Corridor-scale screening workhorse: enables only 4 macro nadir classes and strictly masks 5 fine facade classes." },
    stat: { zh: "v3.0 覆盖全线 8,703 km（15,810 卫星条带）", en: "v3.0 covers 8,703 km (15,810 sat strips)" },
    active: new Set(["D1", "D5", "D8", "A1"]),
    reasons: {
      D1: ["宏观断失清晰", "Clear macro gaps"], D2: ["顶视分辨率不足", "Under-resolved"],
      D3: ["顶视完全遮挡", "Nadir occluded"], D4: ["细裂隙不可见", "Cracks unresolved"],
      D5: ["大尺度冲沟可见", "Large gullies visible"], D6: ["表皮纹理不可见", "Surface invisible"],
      D7: ["毫米盐霜不可靠", "Salt unreliable"], D8: ["冠层覆盖清晰", "Clear canopy"],
      A1: ["路网农田切割主力", "Primary road/crop cut"]
    }
  },
  {
    id: "oblique",
    title: { zh: "② 无人机倾斜原图", en: "② UAV Oblique Raw" },
    spec: { zh: "斜视高分 · 1–2.5 cm", en: "Oblique High-Res · 1–2.5 cm" },
    summary: { zh: "兼顾宏观结构与立面细节的全能桥梁视角，特别擅长 D2 垛口残损、D5 夯土冲沟与 A1 截断；仅屏蔽毫米级 D7 酥碱泛盐。", en: "Versatile bridge view excelling at D2 parapets, D5 gullies, and A1 cuts; masks only millimeter-scale D7 efflorescence." },
    stat: { zh: "单图平台内均分 AUROC 0.9108", en: "Within-platform AUROC 0.9108" },
    active: new Set(["D1", "D2", "D3", "D4", "D5", "D6", "D8", "A1"]),
    reasons: {
      D1: ["豁口全景清晰", "Clear breaches"], D2: ["垛口残损主力", "Primary parapets"],
      D3: ["低倾角侧面可见", "Low-angle sides"], D4: ["≥5 cm 宏观裂缝", "Macro cracks ≥5cm"],
      D5: ["夯土冲沟主力", "Primary gullies"], D6: ["块状/片状剥落", "Coarse spalling"],
      D7: ["航拍易与反光混淆", "Unreliable from air"], D8: ["顶面+侧面植被", "Crest & flank plants"],
      A1: ["路沟截断清晰", "Clear cuts"]
    }
  },
  {
    id: "ground",
    title: { zh: "③ 地面小站近景照", en: "③ Ground Field Closeup" },
    spec: { zh: "立面直视 · mm–cm", en: "Facade Direct · mm–cm" },
    summary: { zh: "微观表层与立面病害的绝对主力（D3 墙基掏蚀、D4 细缝、D6 剥落、D7 酥碱唯一主力）；因视野局限，严格屏蔽宏观 A1 路网切割。", en: "Primary sensor for fine facade decay (D3 undercutting, D4 fine cracks, D6 spalling, sole D7 sensor); masks macro A1 road cuts." },
    stat: { zh: "单图平台内均分 AUROC 0.9443（全线 27,958 张）", en: "Within-platform AUROC 0.9443 (27,958 photos)" },
    active: new Set(["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8"]),
    reasons: {
      D1: ["局部断壁可见", "Local breach"], D2: ["砌体残缺清晰", "Clear masonry loss"],
      D3: ["墙基掏蚀主力", "Primary undercutting"], D4: ["毫米级细缝极佳", "Fine cracks visible"],
      D5: ["墙面冲沟清晰", "Clear gullies"], D6: ["表皮剥落主力", "Primary spalling"],
      D7: ["酥碱泛盐唯一主力", "Sole primary sensor"], D8: ["砖缝/墙顶植被", "Joint/crest plants"],
      A1: ["局部视野难判路网", "Narrow FOV → Masked"]
    }
  },
  {
    id: "lidar",
    title: { zh: "④ 机载 3D LiDAR", en: "④ Airborne 3D LiDAR" },
    spec: { zh: "三维点云 · 客观几何真值", en: "3D Point Cloud · Objective Truth" },
    summary: { zh: "作为独立客观标尺：用实测高程、非切割缺口与冠层高度验证光学融合结果是否靠谱，并独家承担 A2 结构倾斜与歪闪监测。", en: "Acts as an objective physical benchmark validating optical fusion (D1/D8/A1) and uniquely measuring A2 structural tilt." },
    stat: { zh: "独立核验 1,201 段（D1 0.802 · D8 0.797 · A1 0.850）", en: "Audits 1,201 segs (D1 0.802 · D8 0.797 · A1 0.850)" },
    active: new Set(["D1", "D5", "D8", "A1"]),
    reasons: {
      D1: ["3D 断面断失真值", "Objective 3D gap"], D2: ["仅大型构件缺失", "Coarse loss only"],
      D3: ["需侧扫高密点云", "Needs side-scan"], D4: ["点距限制难分辨", "Point spacing limit"],
      D5: ["高密 DSM 冲沟", "Dense DSM gully"], D6: ["无表面色彩纹理", "No texture cue"],
      D7: ["无光谱盐霜信息", "No spectral cue"], D8: ["墙顶冠层高度真值", "Objective canopy"],
      A1: ["配合影像核验切割", "Paired cut audit"]
    }
  }
];

export const FLOW_STEPS = [
  {
    tag: "STEP 1 · INPUT",
    title: { zh: "多平台实景输入", en: "Multi-Platform Inputs" },
    desc: { zh: "按 200 m 长城微段对齐地面近景、无人机倾斜、正射 DOM 与亚米卫星（允许缺模态，有啥用啥）。", en: "Co-register ground, UAV oblique, DOM, and satellite views per 200 m segment (handles missing views gracefully)." },
    foot: { zh: "v2.0: 5 省 2,730 段 · v3.0: 全线 44,042 段", en: "v2.0: 2,730 segs · v3.0: 44,042 segs" }
  },
  {
    tag: "STEP 2 · ENCODE",
    title: { zh: "双冻结视觉大模型提特征", en: "Dual Frozen Backbones" },
    desc: { zh: "用自监督 DINOv3（强几何纹理）+ OpenCLIP（强语义对齐）同构提取特征，兼顾精度与万级全线扩展效率。", en: "Extract isomorphic DINOv3 (texture/geometry) + OpenCLIP (semantics) features across all platforms." },
    foot: { zh: "DINOv3-L/16 + OpenCLIP-L/14-336", en: "DINOv3-L/16 + OpenCLIP-L/14-336" }
  },
  {
    tag: "STEP 3 · CORE (SV-MMLL)", core: true,
    title: { zh: "物理可观测性门控学习", en: "Visibility-Gated Learning" },
    desc: { zh: "训练与融合都乘上物理可见掩膜 V：只有“有标注且该镜头看得见”的病害才回传梯度与分配注意力权重。", en: "Multiply losses & cross-view attention by visibility mask V so invisible views never inject noise." },
    foot: { zh: "v2.0 学到权重例：D3 = 地 0.57 / 航 0.43 / DOM 0", en: "Learned D3 weights: Gnd 0.57 / UAV 0.43 / DOM 0" }
  },
  {
    tag: "STEP 4 · FUSE & AUDIT",
    title: { zh: "微段画像 + 3D LiDAR 核验", en: "Segment Profile & 3D Audit" },
    desc: { zh: "严格按空间留出折融合输出每段 9 类病害概率与不确定度，再由独立 3D LiDAR 与三材质工程规律双重验证。", en: "Output leakage-free OOF 9-class probabilities + uncertainty per segment, verified against 3D LiDAR." },
    foot: { zh: "非循环 3D 核验：A1 0.850 · D8 0.797", en: "Non-circular LiDAR: A1 0.850 · D8 0.797" }
  }
];

export const MASK_PROOF = {
  zh: "<strong>为什么“物理掩膜门控”是核心创新？</strong>在最新 <code>GW-PathoML v2.0</code> 同架构对照消融中，去掉物理掩膜（<code>S4</code>）后，俯视 DOM 看不见墙基却往里灌入干扰特征，导致新解锁的 <strong>D3 墙基掏蚀 AUROC 直接暴跌 4.3 个点（0.810 → 0.767）</strong>；开启物理门控后（<code>S6 / S7</code>）稳健 8 类整体跃升至 <strong>AUROC 0.8860 / AP 0.9327</strong>，同时模型自主学出与工程常识一致的视角权重（如 <code>D7</code> 酥碱 100% 给地面，<code>A1</code> 切割 100% 给航拍与正射）。",
  en: "<strong>Why Physical Visibility Gating Matters:</strong> In our <code>GW-PathoML v2.0</code> controlled ablation, removing the physical mask (<code>S4</code>) injects noisy nadir DOM features into occluded basal views, causing <strong>D3 Basal Undercutting AUROC to drop by 4.3 pts (0.810 → 0.767)</strong>. With visibility gating (<code>S6 / S7</code>), robust 8-class performance reaches <strong>0.8860 AUROC / 0.9327 AP</strong> while learning physically faithful view weights."
};

export const EVIDENCE_CARDS = [
  {
    num: "0.9327 AP",
    title: { zh: "v2.0 终审精标 & 解锁第 9 类 D3", en: "v2.0 Gold Labels & D3 Unlocked" },
    desc: { zh: "12 路 Neon XHigh 完成全部 1,201 段（237.51 km）9 类精标，独立 3D LiDAR 召回率达 94.5%–98.1%（材质异常 0 例）；正式解锁 D3 墙基掏蚀（117 正例，AUROC 0.810 / AP 0.883），S7 稳健 8 类 AUROC 0.8860 / AP 0.9327。", en: "All 1,201 W80 segments labeled across 9 classes (94.5%–98.1% independent LiDAR recall; 0 material errors), unlocking supervised D3 (0.810 AUROC) and reaching 0.8860 AUROC / 0.9327 AP." }
  },
  {
    num: "536.8 km",
    title: { zh: "五省 2,730 段实景扩容物理自洽", en: "5-Province 536.8 km Physical Audit" },
    desc: { zh: "剥离占位框后建成横跨甘/冀/晋/蒙/陕 5 省 536.76 km 真实空+地库。在 1,529 段完全未见且缺 DOM 的新增段上，土墙 D5 冲沟 0.91（石墙 6.1 倍）、A1 切割 0.77；石/砖墙 D2 砌体残损达 0.81/0.69。", en: "Real-pixel Air+Ground expansion across 5 provinces (2,730 segs). On 1,529 unseen DOM-missing segments, earthen D5 gully hits 0.91 (6.1× stone) while stone/brick D2 hits 0.81/0.69." }
  },
  {
    num: "0.9365 AUC",
    title: { zh: "单图高精度 + 客观 3D LiDAR 闭环", en: "Single-Image & 3D LiDAR Closure" },
    desc: { zh: "v1.0 单图 5 折严格 OOF 达 Macro-8 AUROC 0.9365（地面内 0.944 / 倾斜内 0.911 / DOM 内 0.822）；纯视觉训练的 v2.0 模型在非循环 3D LiDAR 真值上 A1 达 0.850、D8 达 0.797，反超直接用 LiDAR 训练版本。", en: "v1.0 reaches 0.9365 single-image AUROC (within-platform: Ground 0.944 / Oblique 0.911 / DOM 0.822); vision-only v2.0 reaches 0.850 on LiDAR A1 and 0.797 on LiDAR D8." }
  }
];

export const CORE_FIGURES = [
  {
    id: "v2f1", isNew: true,
    tag: { zh: "NEW · GW-PathoML v2.0", en: "NEW · GW-PathoML v2.0" },
    src: "assets/figures/pathoml_v2_fig01.webp",
    title: { zh: "v2.0 主图 1 · 1,201 段 9 类基准、物理掩膜消融与学习到的视角权重", en: "v2.0 Fig 1 · 9-Class Benchmark, Mask Ablation & Learned View Weights" },
    cap: { zh: "展示解锁 D3 墙基掏蚀后的 9 类完整基准（S7 AUROC 0.8860 / AP 0.9327）、无掩膜消融对比（S4 vs S6）及模型自主学到的地面/无人机/正射注意力权重。", en: "Full 9-class benchmark with newly unlocked D3, controlled unmasked ablation (S4 vs S6), and learned Ground/UAV/DOM attention weights." }
  },
  {
    id: "v2f2", isNew: true,
    tag: { zh: "NEW · GW-PathoML v2.0", en: "NEW · GW-PathoML v2.0" },
    src: "assets/figures/pathoml_v2_fig02.webp",
    title: { zh: "v2.0 主图 2 · 跨省留一法泛化（LOPO）与五省 536.8 km 病害画像", en: "v2.0 Fig 2 · Leave-One-Province-Out & 5-Province 536.8 km Profiles" },
    cap: { zh: "展示跨省盲测（甘/冀/晋 LOPO）、非循环 3D LiDAR 核验，以及 5 省 2,730 段（含 1,529 未见扩容段）的病害空间分布与三材质自洽验证。", en: "Cross-province LOPO generalization, non-circular 3D LiDAR audit, and 5-province 2,730-segment pathology profiles." }
  },
  {
    id: "v1f1",
    tag: { zh: "GW-PathoML v1.0", en: "GW-PathoML v1.0" },
    src: "assets/figures/pathoml_fig01.webp",
    title: { zh: "v1.0 主图 1 · 传感器可观测性掩膜与单图 8 类多模型消融（AUROC 0.9365）", en: "v1.0 Fig 1 · Sensor Visibility Matrix & Single-Image Ablation (0.9365)" },
    cap: { zh: "展示三光学平台 9 类可观测性矩阵、M6 混合集成在 2,818 张纯长城单图上的 5 折逐类精度及外部 MSD-Det 迁移增益。", en: "3×9 visibility matrix, M6 Hybrid per-class 5-fold OOF metrics over 2,818 pure-GW images, and MSD-Det transfer gains." }
  },
  {
    id: "v1f2",
    tag: { zh: "GW-PathoML v1.0", en: "GW-PathoML v1.0" },
    src: "assets/figures/pathoml_fig02.webp",
    title: { zh: "v1.0 主图 2 · 1,201 微段多平台融合 vs 3D LiDAR 真值与三材质热图", en: "v1.0 Fig 2 · 1,201-Segment Fusion vs. 3D LiDAR & Material Heatmap" },
    cap: { zh: "多平台融合在客观 3D LiDAR 断失/冠层/切割真值上均领先单视角，土墙(727)/石墙(409)/砖墙(65) 病害分布高度契合工程规律。", en: "Multi-platform fusion beats single views on objective 3D LiDAR truth, with physically consistent earthen/stone/brick heatmaps." }
  }
];

export const TRIVIEW_FIGURES = [
  { id: "t1", tag: { zh: "GW-TriView v2.1", en: "GW-TriView v2.1" }, src: "assets/figures/triview_fig01.webp", title: { zh: "TriView Fig 1 · 三材质多视角样例与 ±5 m LiDAR 剖面", en: "TriView Fig 1 · Multi-View Examples & ±5 m LiDAR Profiles" }, cap: { zh: "砖/石/土三材质多视角实景对应与客观三维几何剖面。", en: "Paired brick/stone/earthen multi-view examples and 3D LiDAR cross-sections." } },
  { id: "t2", tag: { zh: "GW-TriView v2.1", en: "GW-TriView v2.1" }, src: "assets/figures/triview_fig02.webp", title: { zh: "TriView Fig 2 · 段间材质先验 vs 段内真实退化机制分离", en: "TriView Fig 2 · Between- vs. Within-Segment Dissociation" }, cap: { zh: "地面视角偏段间材质先验，航拍 DOM 偏段内真实退化。", en: "Ground views favor between-parent context; aerial DOM tracks within-parent decay." } },
  { id: "t3", tag: { zh: "GW-TriView v2.1", en: "GW-TriView v2.1" }, src: "assets/figures/triview_fig03.webp", title: { zh: "TriView Fig 3 · 航拍特征互换与等维 Off-Wall Shift 对照", en: "TriView Fig 3 · Feature Swap & Off-Wall Shift Control" }, cap: { zh: "平移至墙外 +10..20 m 精度显著跌落（p<0.001），排除地形捷径。", en: "Off-wall +10..20 m shift collapses accuracy below on-wall corridors (p<0.001)." } },
  { id: "t4", tag: { zh: "GW-TriView v2.1", en: "GW-TriView v2.1" }, src: "assets/figures/triview_fig04.webp", title: { zh: "TriView Fig 4 · 巡查里程分诊收益曲线（+28.3 pp）", en: "TriView Fig 4 · Survey Triage Gain (+28.3 pp)" }, cap: { zh: "DOM 走廊筛查相对历史文保档案带来 +28.3 pp 高危捕获净增益。", en: "+28.3 pp high-risk capture gain of DOM screening over historical archives." } }
];

export const ROADMAP = [
  {
    status: { zh: "已冻结 · 可投稿", en: "Frozen · Sub-Ready" },
    title: { zh: "底座：GW-TriView v2.1", en: "Base: GW-TriView v2.1" },
    desc: { zh: "1,201 段客观 3D LiDAR 基准与宏观多视角机制，已完成 npj Heritage Science 完整投稿包。", en: "1,201-segment objective LiDAR benchmark & multi-view mechanism; full npj manuscript ready." }
  },
  {
    status: { zh: "已完成", en: "Completed" },
    title: { zh: "v1.0：8+1 体系与单图基座", en: "v1.0: Taxonomy & Single-Image" },
    desc: { zh: "收敛国标 8+1 病害与可观测性矩阵，跑通 SV-MMLL 单图基准（AUROC 0.9365）。", en: "Locked 8+1 statutory taxonomy & visibility mask; single-image SV-MMLL reached 0.9365 AUROC." }
  },
  {
    status: { zh: "刚完成 · 2026-12-21", en: "Just Completed" },
    title: { zh: "v2.0：1,201 精标 & 五省 536.8 km", en: "v2.0: Gold Labels & 536.8 km" },
    desc: { zh: "12 路 Neon XHigh 完成 1,201 段 9 类终审解锁 D3；物理门控胜出，完成 5 省 2,730 段扩容。", en: "1,201 gold 9-class labels unlocked D3; visibility gating beat unmasked baseline across 5 provinces." }
  },
  {
    live: true,
    status: { zh: "正在 S116 实时运行", en: "Running Live on S116" },
    title: { zh: "v3.0：长城全线 8,703 km", en: "v3.0: Full-Line 8,703 km" },
    desc: { zh: "新增亚米卫星视角（4 平台），正在提取全线 43,768 张实景影像特征，输出 15 省 44,042 微段矢量与全国专题图。", en: "Adding 4th satellite platform over 43,768 cached images to map all 44,042 segments (15 provinces)." }
  }
];

export const LIT_DATA = [
  { zh: "D1 坍塌与结构断失", en: "D1 Collapse/Loss", n: 142 },
  { zh: "D4 墙体裂隙与断裂", en: "D4 Cracks", n: 122 },
  { zh: "D3 墙基掏蚀与凹进", en: "D3 Undercutting", n: 86, acc: true },
  { zh: "D6 表面剥落与剥离", en: "D6 Spalling", n: 73 },
  { zh: "D5 夯土雨蚀冲沟", en: "D5 Earthen Gully", n: 59 },
  { zh: "D7 酥碱、粉化与泛盐", en: "D7 Efflorescence", n: 43 },
  { zh: "D8 植被入侵与生物", en: "D8 Vegetation", n: 35 },
  { zh: "A1 人为切割与干扰", en: "A1 Anthro Cut", n: 31, acc: true },
  { zh: "A2 结构变形 (单留3D)", en: "A2 Tilt (3D Only)", n: 11 }
];

export const V2_ABLATION = [
  { id: "S1", zh: "仅地面近景 (Ground Only)", en: "Ground Closeup Only", auc8: "0.8680", ap8: "0.9185", note: { zh: "擅长近景 D3 (0.822)，弱于宏观 D1/A1", en: "Strong D3 (0.822), weak macro D1/A1" } },
  { id: "S2", zh: "仅无人机倾斜 (Raw UAV)", en: "Raw UAV Only", auc8: "0.8443", ap8: "0.9123", note: { zh: "擅长 A1 (0.944)，弱于墙基 D3 (0.679)", en: "Strong A1 (0.944), weak D3 (0.679)" } },
  { id: "S3", zh: "仅 W80 DOM 正射", en: "W80 DOM Only", auc8: "0.8544", ap8: "0.9160", note: { zh: "擅长宏观 D1/D8/A1，看不见 D3 (0.642)", en: "Strong macro, blind to D3 (0.642)" } },
  { id: "S4", zh: "无物理掩膜多视角 (消融)", en: "Unmasked Multi-View (Ablation)", auc8: "0.8763", ap8: "0.9240", note: { zh: "未屏蔽 DOM 导致 D3 跌至 0.767", en: "DOM noise drops D3 to 0.767" } },
  { id: "S6", zh: "SV-MMLL 物理门控注意力", en: "SV-MMLL Gated Attention", auc8: "0.8833", ap8: "0.9344", note: { zh: "相比同架构无掩膜 S4 全面胜出", en: "Beats unmasked S4 cleanly" } },
  { id: "S7", best: true, zh: "SV-MMLL v2.0 Hybrid (主力)", en: "SV-MMLL v2.0 Hybrid (Best)", auc8: "0.8860", ap8: "0.9327", note: { zh: "综合最优；稳健 8 类含 D3 (F1 0.7906)", en: "Best overall across 8 robust classes + D3" } }
];

export const FULL_MATRIX = [
  ["D1", "◐ 大豁口", "● 极佳", "● 极佳", "● 局部", "● 3D 真值"],
  ["D2", "○ 不可见", "◐ 仅成片", "● 主力", "● 佳", "◐ 大缺失"],
  ["D3", "○ 不可见", "○ 顶视遮挡", "● 低角侧面", "● 主力", "◐ 侧扫密点"],
  ["D4", "○ 不可见", "○ >15cm", "● ≥5cm缝", "● 主力", "○ 难分辨"],
  ["D5", "○ 不可见", "● 高分佳", "● 主力", "● 极佳", "● 高密DSM"],
  ["D6", "○ 不可见", "○ 分辨不足", "● 粗剥落", "● 主力", "○ 不可见"],
  ["D7", "○ 不可见", "○ 不可靠", "◐ 强泛白", "● 唯一主力", "○ 不可见"],
  ["D8", "◐ 大片林灌", "● 极佳", "● 极佳", "● 极佳", "● 冠层真值"],
  ["A1", "● 路网明显", "● 主力", "● 极佳", "○ 视野受限", "◐ 配合影像"],
  ["A2", "○ 不可见", "○ 不可见", "◐ 需三维", "○ 透视误导", "● 唯一主力"]
];

export const BIBTEX = `@article{gw_pathoml_2026,
  title   = {GW-PathoML: Sensor-Visibility-Aware Multi-Platform Pathology Assessment for the Ming Great Wall},
  author  = {Great Wall Multimodal Heritage AI Research Group},
  year    = {2026},
  note    = {v2.0 (8+1 Statutory Taxonomy, 1,201 Gold Segments, 536.8 km 5-Province Audit; v3.0 8,703 km scaling)}
}`;

export const SOURCES_HTML = {
  zh: `
    <p><strong>文保标准</strong>：《文物保护工程勘察规范 长城》（DB11/T 2491—2025）、《土遗址保护工程勘察规范》（WW/T 0040—2012）、《馆藏砖石文物病害与图示》（GB/T 30688—2014）及 ICOMOS-ISCS（2008）。</p>
    <p><strong>公开数据集</strong>：山海关长城病害集（Li et al., 2023）、MSD-Det（严格训练端迁移，零测试泄漏）、甘肃夯土研究（Wang et al., 2025, <em>npj Heritage Science</em>）。</p>
    <p><strong>封面摄影</strong>：金山岭长城原图由 <a href="https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg" target="_blank" rel="noopener">Severin.stalder</a> 拍摄（CC BY-SA 3.0）。</p>
  `,
  en: `
    <p><strong>Conservation Standards</strong>: DB11/T 2491—2025, WW/T 0040—2012, GB/T 30688—2014, and ICOMOS-ISCS (2008).</p>
    <p><strong>Public Benchmarks</strong>: Shanhaiguan Great Wall (Li et al., 2023), MSD-Det (train-only transfer), and Wang et al. (2025, <em>npj Heritage Science</em>).</p>
    <p><strong>Hero Photo</strong>: Jinshanling Great Wall by <a href="https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg" target="_blank" rel="noopener">Severin.stalder</a> (CC BY-SA 3.0).</p>
  `
};

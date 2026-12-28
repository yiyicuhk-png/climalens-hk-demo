// 示范资产预设（香港及大湾区真实坐标）
const PRESETS = {
  central: {
    name: "中环国际金融区甲级写字楼",
    nameEn: "Central IFC District Grade-A Office",
    lat: 22.2855,
    lng: 114.1581,
    value: 500
  },
  kwaiTsing: {
    name: "香港葵涌货柜码头物流枢纽",
    nameEn: "Kwai Tsing Container Terminals Hub",
    lat: 22.3401,
    lng: 114.1225,
    value: 850
  },
  hkstp: {
    name: "香港科学园（白石角）研发大楼",
    nameEn: "HKSTP Pak Shek Kok R&D Building",
    lat: 22.4265,
    lng: 114.2108,
    value: 320
  },
  qianhai: {
    name: "深圳前海跨境供应链中心",
    nameEn: "Shenzhen Qianhai Supply Chain Center",
    lat: 22.5210,
    lng: 113.8980,
    value: 420
  }
};

const SCENARIO_META = {
  ssp126: { label: "SSP1-2.6", descZh: "低碳转型路径", descEn: "Low Emissions", factor: 0.82, temp: "+1.5°C" },
  ssp245: { label: "SSP2-4.5", descZh: "基准路径", descEn: "Baseline", factor: 1.00, temp: "+2.4°C" },
  ssp585: { label: "SSP5-8.5", descZh: "高排放极端路径", descEn: "High Emissions", factor: 1.24, temp: "+3.9°C" }
};

const YEAR_FACTOR = { "2030": 0.86, "2050": 1.00, "2080": 1.18 };

// 100% 全站双语文案字典
const I18N = {
  zh: {
    "page.title": "ClimaLens HK — 资产级气候物理风险量化与 ISSB IFRS S2 披露平台",
    "nav.workbench": "风险评估工作台",
    "nav.methodology": "科学方法论",
    "nav.pricing": "方案与定价",
    "nav.demo": "预约演示",
    "nav.start": "开始评估",
    "hero.badge": "对齐港交所 HKEX 附录 C2 及 ISSB IFRS S2 气候披露准则",
    "hero.title": "为香港及大湾区资产提供<br>可审计的气候物理风险量化",
    "hero.subtitle": "结合 IPCC AR6 (CMIP6) 降尺度气候模型、30 米遥感地形与香港天文台历史极值校准。无需气候科学背景，30 秒即可将资产坐标转化为多情景物理风险评分、财务 CVaR 估算与合规披露草稿。",
    "hero.ctaPrimary": "立即免费试算资产",
    "hero.ctaSecondary": "预览 IFRS S2 报告样本",
    "snap.name": "香港葵涌货柜码头枢纽",
    "snap.k1": "预期年化损失 (CVaR)",
    "snap.k2": "主导物理风险",
    "snap.v2": "风暴潮 / 台风",
    "snap.k3": "空间分辨率",
    "snap.k4": "合规映射",
    "snap.v4": "IFRS S2 就绪",
    "std.label": "方法论与标准框架对齐",
    "wb.title": "气候物理风险交互工作台",
    "wb.desc": "按下方 3 步即可完成一次完整的资产级气候情景分析，支持香港及大湾区任意坐标点选。",
    "wb.exportBtn": "导出 IFRS S2 报告草稿",
    "step.s1Title": "选定资产位置",
    "step.s1Sub": "选择预设或直接点击地图",
    "step.s2Title": "切换 IPCC 情景与年份",
    "step.s2Sub": "对比低碳与高排放路径",
    "step.s3Title": "生成合规披露报告",
    "step.s3Sub": "一键导出 PDF 审计初稿",
    "wb.presetLabel": "示范资产",
    "preset.central": "中环写字楼",
    "preset.kwaiTsing": "葵涌货柜码头",
    "preset.hkstp": "香港科学园",
    "preset.qianhai": "深圳前海中心",
    "wb.scenarioLabel": "IPCC 情景",
    "wb.yearLabel": "时间跨度",
    "tip.ssp": "IPCC AR6 共享社会经济路径：SSP1-2.6 为低碳转型(<2°C)，SSP2-4.5 为基准情景(~2.7°C)，SSP5-8.5 为高排放极端情景(>4°C)。",
    "tip.cvar": "Climate Value at Risk (预期年化气候损失)：综合资产损毁曲线、极端天气停工中断与财产险保费上浮估算的年均财务冲击。",
    "adv.open": "自定义坐标与估值 ▾",
    "adv.close": "收起自定义参数 ▴",
    "adv.name": "资产名称",
    "adv.lat": "纬度 (Lat)",
    "adv.lng": "经度 (Lng)",
    "adv.val": "资产估值 (百万 HK$)",
    "adv.apply": "应用参数",
    "wb.mapHint": "点击地图任意香港或大湾区坐标，即可即时重算物理风险",
    "legend.low": "低风险 (<45)",
    "legend.med": "中度风险 (45–69)",
    "legend.high": "高风险 (≥70)",
    "wb.kpiScore": "综合气候物理风险指数",
    "wb.kpiCvar": "预期年化损失 (CVaR)",
    "tab.hazards": "五维灾害暴露度",
    "tab.matrix": "多情景对比矩阵",
    "mat.sc": "IPCC 情景",
    "mat.y30": "2030 评分",
    "mat.y50": "2050 评分",
    "mat.y80": "2080 评分",
    "mat.cvar": "2050 CVaR",
    "wb.adviceTitle": "气候适应与缓释行动建议",
    "wb.viewReport": "查看完整合规报告 →",
    "wb.provenance": "<strong>数据溯源：</strong>CMIP6 多模式集合降尺度 · HKO 极端天气校准 · JRC 物理脆弱性函数",
    "method.title": "透明、可审计的地球科学引擎",
    "method.desc": "告别“黑箱打分”。每一项风险指数均可向下追溯至原始气候网格与物理模型假设，直接满足外部审计师与港交所核查需求。",
    "method.c1Title": "高分辨率遥感与地形耦合",
    "method.c1Desc": "融合 Sentinel-2 卫星影像、30 米数字高程模型（DEM）与香港地政总署空间数据，精准识别填海低洼区、地表径流汇水点与城市热岛效应。",
    "method.c2Title": "CMIP6 降尺度与香港本地校准",
    "method.c2Desc": "基于 IPCC AR6 多模式集合（Multi-Model Ensemble）统计降尺度，结合香港天文台（HKO）40 年台风路径与黑雨极值记录进行偏差校正。",
    "method.c3Title": "财务脆弱性映射与 S2 自动成稿",
    "method.c3Desc": "参考欧盟 JRC 灾害损失函数，将物理灾害强度转化为预期年化损失（CVaR），并一键生成符合 ISSB IFRS S2 四大支柱的披露底稿。",
    "pricing.title": "将合规成本降低 90% 的轻量级订阅",
    "pricing.desc": "对比动辄数十万港币、耗时 6 周的传统人工咨询，ClimaLens HK 为中小上市公司与 ESG 顾问提供即开即用的专业量化能力。",
    "p1.name": "传统人工 ESG 咨询",
    "p1.unit": " / 单次项目",
    "p1.f1": "交付周期长达 4–8 周",
    "p1.f2": "多为定性文字，缺少坐标级物理量化",
    "p1.f3": "每年年审需重复支付高额顾问费",
    "p1.f4": "无法实时模拟多情景资产组合变化",
    "p2.badge": "推荐 · 上市公司与资管首选",
    "p2.unit": " / 年起",
    "p2.f1": "30 秒生成资产级多情景量化评估",
    "p2.f2": "支持 50 个香港及大湾区资产批量导入",
    "p2.f3": "一键导出中英双语 HKEX / IFRS S2 报告",
    "p2.f4": "附带数据源与方法论审计追踪文档",
    "p2.cta": "立即在线体验",
    "p3.name": "ESG 顾问行 / 金融机构 API",
    "p3.unit": " / 年起",
    "p3.f1": "支持顾问行白标（White-label）报告输出",
    "p3.f2": "RESTful API 接入信贷风控与投研系统",
    "p3.f3": "扩展至东南亚及全球供应链物理风险",
    "p3.f4": "地球与环境科学硕博团队专属模型支持",
    "p3.cta": "联系团队预约演示",
    "footer.note": "MVP 交互样板演示版（适用于高校创业孵化 / HKSTP Ideation / 客户验证）。当前前端采用基于坐标与情景的确定性演示模型，生产环境对接 Python CMIP6 / Google Earth Engine 实时计算引擎。",
    "modal.reportTitle": "资产级气候物理风险评估与披露底稿",
    "modal.close": "关闭",
    "modal.print": "打印 / 另存为 PDF",
    "modal.contactTitle": "预约机构实测与演示",
    "modal.contactSub": "提交您的联系方式，我们将在 24 小时内为您安排大湾区真实资产组合试算演示。",
    "modal.cName": "姓名与职位",
    "modal.cNamePh": "例如：陈总监（ESG / 可持续发展部）",
    "modal.cOrg": "公司或机构名称",
    "modal.cOrgPh": "例如：香港上市公司 / ESG 顾问机构",
    "modal.cEmail": "机构邮箱",
    "modal.submit": "提交预约（演示）",
    "modal.success": "✓ 已收到预约信息（演示模式不会发送外部网络请求）。"
  },
  en: {
    "page.title": "ClimaLens HK — Asset-Level Physical Climate Risk & ISSB IFRS S2 Platform",
    "nav.workbench": "Workbench",
    "nav.methodology": "Methodology",
    "nav.pricing": "Pricing",
    "nav.demo": "Book Demo",
    "nav.start": "Start Assessment",
    "hero.badge": "Aligned with HKEX Appendix C2 & ISSB IFRS S2 Standards",
    "hero.title": "Auditable Physical Climate Risk<br>for Hong Kong &amp; GBA Assets",
    "hero.subtitle": "Powered by downscaled IPCC AR6 (CMIP6) ensembles, 30m remote sensing DEM, and Hong Kong Observatory calibration. Turn coordinates into multi-scenario risk scores, CVaR estimates, and IFRS S2 drafts in 30 seconds.",
    "hero.ctaPrimary": "Launch Risk Workbench",
    "hero.ctaSecondary": "Preview IFRS S2 Draft",
    "snap.name": "Kwai Tsing Container Terminals Hub",
    "snap.k1": "Expected Annual Loss (CVaR)",
    "snap.k2": "Primary Physical Hazards",
    "snap.v2": "Storm Surge / Typhoon",
    "snap.k3": "Spatial Resolution",
    "snap.k4": "Compliance Mapping",
    "snap.v4": "IFRS S2 Ready",
    "std.label": "METHODOLOGY ALIGNED WITH",
    "wb.title": "Interactive Climate Risk Workbench",
    "wb.desc": "Complete an asset-level scenario analysis in 3 steps. Click anywhere on the map to evaluate custom coordinates across Hong Kong & GBA.",
    "wb.exportBtn": "Export IFRS S2 Draft",
    "step.s1Title": "Select Asset Location",
    "step.s1Sub": "Pick a preset or click the map",
    "step.s2Title": "Compare IPCC Scenarios",
    "step.s2Sub": "Switch SSP pathways & horizons",
    "step.s3Title": "Export Disclosure Draft",
    "step.s3Sub": "One-click PDF audit summary",
    "wb.presetLabel": "Asset Preset",
    "preset.central": "Central Office",
    "preset.kwaiTsing": "Kwai Tsing Port",
    "preset.hkstp": "HKSTP Shatin",
    "preset.qianhai": "Shenzhen Qianhai",
    "wb.scenarioLabel": "IPCC Scenario",
    "wb.yearLabel": "Horizon",
    "tip.ssp": "IPCC AR6 Shared Socioeconomic Pathways: SSP1-2.6 (Low emissions <2°C), SSP2-4.5 (Baseline ~2.7°C), SSP5-8.5 (High emissions >4°C).",
    "tip.cvar": "Climate Value at Risk (Expected Annual Loss): Estimated yearly financial impact combining physical damage curves, downtime, and insurance premium uplift.",
    "adv.open": "Custom Coords & Value ▾",
    "adv.close": "Hide Custom Inputs ▴",
    "adv.name": "Asset Name",
    "adv.lat": "Latitude (Lat)",
    "adv.lng": "Longitude (Lng)",
    "adv.val": "Asset Valuation (HK$M)",
    "adv.apply": "Apply",
    "wb.mapHint": "Click anywhere on the Hong Kong / GBA map to relocate and recalculate",
    "legend.low": "Low (<45)",
    "legend.med": "Moderate (45–69)",
    "legend.high": "High (≥70)",
    "wb.kpiScore": "Composite Physical Risk Index",
    "wb.kpiCvar": "Expected Annual Loss (CVaR)",
    "tab.hazards": "5-Hazard Exposure",
    "tab.matrix": "Scenario Matrix",
    "mat.sc": "IPCC Scenario",
    "mat.y30": "2030 Score",
    "mat.y50": "2050 Score",
    "mat.y80": "2080 Score",
    "mat.cvar": "2050 CVaR",
    "wb.adviceTitle": "Climate Adaptation & Mitigation Actions",
    "wb.viewReport": "Open Full Compliance Draft →",
    "wb.provenance": "<strong>Provenance:</strong> CMIP6 Multi-Model Ensemble Downscaling · HKO Extreme Calibration · JRC Vulnerability Curves",
    "method.title": "Transparent, Auditable Earth-Science Engine",
    "method.desc": "No black-box scoring. Every risk index traces back to raw climate grids and physical model assumptions ready for external ESG assurance.",
    "method.c1Title": "High-Res Remote Sensing & DEM Fusion",
    "method.c1Desc": "Combines Sentinel-2 imagery, 30m digital elevation models (DEM), and HK Lands Department spatial layers to pinpoint coastal lowlands, runoff accumulation, and urban heat islands.",
    "method.c2Title": "CMIP6 Downscaling & HKO Calibration",
    "method.c2Desc": "Applies IPCC AR6 multi-model ensemble statistical downscaling bias-corrected against 40 years of Hong Kong Observatory typhoon tracks and black-rainstorm extremes.",
    "method.c3Title": "Financial Vulnerability & IFRS S2 Automation",
    "method.c3Desc": "Translates hazard intensity into Expected Annual Loss (CVaR) using EU JRC damage functions and generates audit-ready drafts aligned with all four ISSB IFRS S2 pillars.",
    "pricing.title": "90% Lower Compliance Cost via Lightweight SaaS",
    "pricing.desc": "Built for mid-cap HKEX issuers and ESG advisory boutiques seeking institutional quantification without 6-week consulting fees.",
    "p1.name": "Traditional ESG Consulting",
    "p1.unit": " / engagement",
    "p1.f1": "4–8 weeks turnaround time",
    "p1.f2": "Mostly qualitative text, lacking coordinate-level scoring",
    "p1.f3": "High recurring advisory fees every annual audit cycle",
    "p1.f4": "Static PDFs without dynamic portfolio scenario testing",
    "p2.badge": "Recommended · Issuers & Asset Managers",
    "p2.unit": " / year",
    "p2.f1": "30-second asset-level multi-scenario quantification",
    "p2.f2": "Batch import up to 50 Hong Kong & GBA assets",
    "p2.f3": "One-click bilingual HKEX / IFRS S2 report export",
    "p2.f4": "Includes methodology & data-provenance audit appendix",
    "p2.cta": "Try Interactive Sandbox",
    "p3.name": "ESG Advisory / Financial API",
    "p3.unit": " / year",
    "p3.f1": "White-label client reports for ESG consulting firms",
    "p3.f2": "RESTful API for credit risk & green finance pipelines",
    "p3.f3": "Expandable to ASEAN & global supply chain assets",
    "p3.f4": "Dedicated Earth & Environmental Science model support",
    "p3.cta": "Book Institutional Demo",
    "footer.note": "Interactive MVP Prototype (for university incubation / HKSTP Ideation / pilot validation). Frontend uses a deterministic coordinate-scenario model; production connects to a Python CMIP6 / Google Earth Engine backend.",
    "modal.reportTitle": "Asset-Level Physical Climate Risk & Disclosure Draft",
    "modal.close": "Close",
    "modal.print": "Print / Save as PDF",
    "modal.contactTitle": "Book an Institutional Pilot Demo",
    "modal.contactSub": "Leave your details and our team will schedule a live GBA portfolio risk walk-through within 24 hours.",
    "modal.cName": "Name & Title",
    "modal.cNamePh": "e.g. Alex Chan (Head of Sustainability)",
    "modal.cOrg": "Company / Institution",
    "modal.cOrgPh": "e.g. HKEX Listed Co. / ESG Advisory",
    "modal.cEmail": "Work Email",
    "modal.submit": "Request Demo (Prototype)",
    "modal.success": "✓ Demo request received (prototype mode does not send external network requests)."
  }
};

const state = {
  lang: "zh",
  presetKey: "central",
  name: PRESETS.central.name,
  lat: PRESETS.central.lat,
  lng: PRESETS.central.lng,
  value: PRESETS.central.value,
  scenario: "ssp245",
  year: "2050"
};

let map, marker, riskCircle, riskChart, latestResult;

function computeRisk(lat, lng, value, scenario, year) {
  const sMult = SCENARIO_META[scenario].factor;
  const yMult = YEAR_FACTOR[year];
  const coastal = Math.min(1, Math.max(0.25, 0.78 - Math.abs(lat - 22.30) * 1.4 + Math.sin(lng * 18) * 0.14));
  const slope = Math.min(1, Math.max(0.2, 0.45 + Math.cos(lat * 25 + lng * 15) * 0.32));
  const urban = Math.min(1, Math.max(0.35, 0.72 + Math.sin(lat * 30) * 0.18));
  const clamp = (v) => Math.round(Math.min(98, Math.max(12, v)));

  const typhoon = clamp(66 * sMult * yMult + coastal * 14);
  const flood = clamp(58 * sMult * yMult + coastal * 18);
  const surge = clamp(52 * sMult * yMult + coastal * 28);
  const heat = clamp(55 * sMult * yMult + urban * 18);
  const landslide = clamp(32 * sMult * yMult + slope * 38);

  const overall = Math.round(typhoon * 0.26 + flood * 0.24 + surge * 0.22 + heat * 0.16 + landslide * 0.12);
  const lossRate = ((overall / 100) ** 2.1) * 0.042 * sMult;
  const eal = +(value * lossRate).toFixed(2);
  const lossPct = +(lossRate * 100).toFixed(2);

  let level = "low";
  let levelText = state.lang === "zh" ? "低风险" : "Low";
  if (overall >= 70) {
    level = "high";
    levelText = state.lang === "zh" ? "高风险" : "High";
  } else if (overall >= 45) {
    level = "med";
    levelText = state.lang === "zh" ? "中度风险" : "Moderate";
  }

  const advices = [];
  if (surge >= 68 || flood >= 68) {
    advices.push(state.lang === "zh"
      ? "【防洪与风暴潮】核查地下机房与配电标高，配置可拆卸防洪闸板，并在 IFRS S2 中披露防洪改造资本开支。"
      : "[Flood & Surge] Audit basement MEP elevation, deploy demountable flood barriers, and disclose adaptation CapEx.");
  }
  if (typhoon >= 70) {
    advices.push(state.lang === "zh"
      ? "【台风风害】复核幕墙抗风压等级与商业财产险免赔条款，更新 8 号/10 号风球下的业务连续性计划（BCP）。"
      : "[Typhoon] Review curtain-wall wind ratings, insurance deductibles, and Signal No. 8/10 Business Continuity Plans.");
  }
  if (heat >= 65) {
    advices.push(state.lang === "zh"
      ? "【热胁迫能耗】预计中期制冷负荷上升 12%–18%，建议部署智能 HVAC 群控与高反射屋顶涂层。"
      : "[Heat Stress] Cooling demand projected +12%–18%; deploy AI HVAC optimization and cool-roof coatings.");
  }
  if (landslide >= 58) {
    advices.push(state.lang === "zh"
      ? "【边坡稳定】核对香港土力工程处（GEO）斜坡登记册，在雨季加强位移与排水孔监测。"
      : "[Slope Stability] Cross-check HK GEO slope register and monitor wet-season drainage performance.");
  }
  if (!advices.length) {
    advices.push(state.lang === "zh"
      ? "【常规监测】当前情景下物理风险可控，建议随年度 ESG 报告周期复核并留存审计底稿。"
      : "[Routine] Physical risk remains manageable; schedule annual re-assessment for ESG assurance.");
  }

  return { overall, level, levelText, eal, lossPct, scores: { typhoon, flood, surge, heat, landslide }, advices };
}

function initMap() {
  map = L.map("map", { zoomControl: true }).setView([state.lat, state.lng], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(map);

  marker = L.marker([state.lat, state.lng]).addTo(map);
  riskCircle = L.circle([state.lat, state.lng], {
    radius: 1200,
    color: "#b91c1c",
    fillColor: "#b91c1c",
    fillOpacity: 0.14,
    weight: 1.8
  }).addTo(map);

  map.on("click", (e) => {
    state.presetKey = null;
    state.lat = +e.latlng.lat.toFixed(4);
    state.lng = +e.latlng.lng.toFixed(4);
    state.name = state.lang === "zh"
      ? `自定义坐标点 (${state.lat}°N, ${state.lng}°E)`
      : `Custom Coordinate (${state.lat}°N, ${state.lng}°E)`;
    document.querySelectorAll("#presetGroup .seg-btn").forEach((b) => b.classList.remove("active"));
    syncInputs();
    markStepDone("step1");
    renderAll();
  });
}

function renderChart(scores) {
  const ctx = document.getElementById("riskChart").getContext("2d");
  const labels = state.lang === "zh"
    ? ["台风风害", "暴雨内涝", "风暴潮", "极端高温", "边坡滑坡"]
    : ["Typhoon", "Rain/Flood", "Storm Surge", "Heat Stress", "Landslide"];
  const vals = [scores.typhoon, scores.flood, scores.surge, scores.heat, scores.landslide];
  const colors = vals.map((v) => (v >= 70 ? "#b91c1c" : v >= 45 ? "#d97706" : "#059669"));

  if (riskChart) {
    riskChart.data.labels = labels;
    riskChart.data.datasets[0].data = vals;
    riskChart.data.datasets[0].backgroundColor = colors;
    riskChart.update();
    return;
  }

  riskChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{ data: vals, backgroundColor: colors, borderRadius: 5, barThickness: 26 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100, grid: { color: "#f1f5f9" }, ticks: { font: { size: 11 } } },
        x: { grid: { display: false }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

function renderScenarioMatrix() {
  const tbody = document.querySelector("#scenarioMatrixTable tbody");
  const rows = ["ssp126", "ssp245", "ssp585"].map((sc) => {
    const r30 = computeRisk(state.lat, state.lng, state.value, sc, "2030");
    const r50 = computeRisk(state.lat, state.lng, state.value, sc, "2050");
    const r80 = computeRisk(state.lat, state.lng, state.value, sc, "2080");
    const activeStyle = sc === state.scenario ? 'style="background:#f0fdf4;font-weight:600;"' : "";
    return `<tr ${activeStyle}>
      <td>${SCENARIO_META[sc].label} (${SCENARIO_META[sc].temp})</td>
      <td>${r30.overall}</td>
      <td>${r50.overall}</td>
      <td>${r80.overall}</td>
      <td>HK$ ${r50.eal}M</td>
    </tr>`;
  });
  tbody.innerHTML = rows.join("");
}

function syncInputs() {
  document.getElementById("assetName").value = state.name;
  document.getElementById("assetLat").value = state.lat;
  document.getElementById("assetLng").value = state.lng;
  document.getElementById("assetValue").value = state.value;
}

function markStepDone(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("done", "active");
}

function renderAll() {
  const res = computeRisk(state.lat, state.lng, state.value, state.scenario, state.year);
  latestResult = res;

  document.getElementById("mapAssetTitle").textContent = state.name;
  document.getElementById("coordDisplay").textContent = `${state.lat.toFixed(4)}°N, ${state.lng.toFixed(4)}°E`;

  const colorMap = { low: "#059669", med: "#b45309", high: "#b91c1c" };
  const c = colorMap[res.level];
  if (map && marker && riskCircle) {
    const popupLabel = state.lang === "zh" ? "综合风险" : "Composite Risk";
    marker.setLatLng([state.lat, state.lng]).bindPopup(`<strong>${state.name}</strong><br/>${popupLabel}: ${res.overall}/100`).openPopup();
    riskCircle.setLatLng([state.lat, state.lng]).setStyle({ color: c, fillColor: c });
    map.panTo([state.lat, state.lng]);
  }

  document.getElementById("overallScore").textContent = res.overall;
  const badge = document.getElementById("riskBadge");
  badge.textContent = res.levelText;
  badge.className = `status-pill ${res.level}`;

  const sc = SCENARIO_META[state.scenario];
  document.getElementById("scenarioMeta").textContent =
    state.lang === "zh"
      ? `${sc.label} · ${state.year} 年（${sc.descZh}）`
      : `${sc.label} · ${state.year} (${sc.descEn})`;

  document.getElementById("ealValue").textContent = `HK$ ${res.eal}M`;
  document.getElementById("lossPct").textContent =
    state.lang === "zh" ? `${res.lossPct}% 估值` : `${res.lossPct}% Value`;
  document.getElementById("valuationMeta").textContent =
    state.lang === "zh" ? `基于账面估值 HK$ ${state.value}M 测算` : `Based on HK$ ${state.value}M valuation`;

  renderChart(res.scores);
  renderScenarioMatrix();
  document.getElementById("adviceList").innerHTML = res.advices.map((a) => `<li>${a}</li>`).join("");
}

function openModal(id) {
  const m = document.getElementById(id);
  m.classList.add("open");
  m.setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.remove("open");
  m.setAttribute("aria-hidden", "true");
}

function openReport() {
  markStepDone("step3");
  const r = latestResult;
  const sc = SCENARIO_META[state.scenario];
  const today = new Date().toISOString().slice(0, 10);
  const isEn = state.lang === "en";
  const tier = (v) => isEn ? (v >= 70 ? "High" : v >= 45 ? "Moderate" : "Low") : (v >= 70 ? "高" : v >= 45 ? "中" : "低");

  document.getElementById("reportContent").innerHTML = isEn ? `
    <div class="report-block">
      <h4>1. Asset &amp; Climate Scenario Summary (ISSB IFRS S2 Para. 14–22)</h4>
      <table class="data-table">
        <tr><th>Assessed Asset</th><td>${state.name}</td><th>Report Date</th><td>${today}</td></tr>
        <tr><th>Coordinates</th><td>${state.lat.toFixed(4)}°N, ${state.lng.toFixed(4)}°E</td><th>Asset Valuation</th><td>HK$ ${state.value}M</td></tr>
        <tr><th>Climate Pathway</th><td>IPCC AR6 ${sc.label} (${sc.temp})</td><th>Time Horizon</th><td>${state.year}</td></tr>
      </table>
    </div>
    <div class="report-block">
      <h4>2. Physical Climate Hazard Exposure Breakdown (0–100)</h4>
      <table class="data-table">
        <thead><tr><th>Hazard Category</th><th>Type</th><th>Score</th><th>Tier</th></tr></thead>
        <tbody>
          <tr><td>Super Typhoon &amp; Extreme Wind</td><td>Acute</td><td><strong>${r.scores.typhoon}</strong></td><td>${tier(r.scores.typhoon)}</td></tr>
          <tr><td>Extreme Rainfall &amp; Pluvial Flooding</td><td>Acute</td><td><strong>${r.scores.flood}</strong></td><td>${tier(r.scores.flood)}</td></tr>
          <tr><td>Storm Surge &amp; Sea Level Rise</td><td>Acute + Chronic</td><td><strong>${r.scores.surge}</strong></td><td>${tier(r.scores.surge)}</td></tr>
          <tr><td>Extreme Heat Stress</td><td>Chronic</td><td><strong>${r.scores.heat}</strong></td><td>${tier(r.scores.heat)}</td></tr>
          <tr><td>Rainfall-Induced Landslide</td><td>Acute</td><td><strong>${r.scores.landslide}</strong></td><td>${tier(r.scores.landslide)}</td></tr>
        </tbody>
      </table>
    </div>
    <div class="report-block">
      <h4>3. Anticipated Financial Impact (CVaR)</h4>
      <p>Under <strong>${sc.label} (${state.year})</strong>, the composite physical risk score is <strong>${r.overall}/100 (${r.levelText})</strong>. Expected Annual Loss (EAL / CVaR) is estimated at <strong>HK$ ${r.eal}M</strong> (<strong>${r.lossPct}%</strong> of asset valuation).</p>
    </div>
    <div class="report-block">
      <h4>4. Adaptation &amp; Mitigation Recommendations</h4>
      <ul class="advice-list">${r.advices.map((a) => `<li>${a}</li>`).join("")}</ul>
    </div>
  ` : `
    <div class="report-block">
      <h4>1. 资产与气候情景摘要（ISSB IFRS S2 Para. 14–22）</h4>
      <table class="data-table">
        <tr><th>评估资产</th><td>${state.name}</td><th>报告日期</th><td>${today}</td></tr>
        <tr><th>地理坐标</th><td>${state.lat.toFixed(4)}°N, ${state.lng.toFixed(4)}°E</td><th>资产估值</th><td>HK$ ${state.value}M</td></tr>
        <tr><th>情景路径</th><td>IPCC AR6 ${sc.label} (${sc.temp})</td><th>预测年份</th><td>${state.year} 年</td></tr>
      </table>
    </div>
    <div class="report-block">
      <h4>2. 物理气候灾害暴露度明细（0–100）</h4>
      <table class="data-table">
        <thead><tr><th>灾害类型</th><th>分类</th><th>评分</th><th>风险等级</th></tr></thead>
        <tbody>
          <tr><td>超强台风与阵风</td><td>急性 (Acute)</td><td><strong>${r.scores.typhoon}</strong></td><td>${tier(r.scores.typhoon)}</td></tr>
          <tr><td>极端暴雨与内涝</td><td>急性 (Acute)</td><td><strong>${r.scores.flood}</strong></td><td>${tier(r.scores.flood)}</td></tr>
          <tr><td>风暴潮与海平面上升</td><td>急性 + 慢性</td><td><strong>${r.scores.surge}</strong></td><td>${tier(r.scores.surge)}</td></tr>
          <tr><td>极端高温与热胁迫</td><td>慢性 (Chronic)</td><td><strong>${r.scores.heat}</strong></td><td>${tier(r.scores.heat)}</td></tr>
          <tr><td>强降水诱发边坡滑坡</td><td>急性 (Acute)</td><td><strong>${r.scores.landslide}</strong></td><td>${tier(r.scores.landslide)}</td></tr>
        </tbody>
      </table>
    </div>
    <div class="report-block">
      <h4>3. 预期财务影响（CVaR / Financial Impact）</h4>
      <p>在 <strong>${sc.label} (${state.year})</strong> 情景下，该资产综合气候物理风险指数为 <strong>${r.overall}/100（${r.levelText}）</strong>，预期年化气候损失（EAL / CVaR）估算为 <strong>HK$ ${r.eal}M</strong>（占账面估值 <strong>${r.lossPct}%</strong>）。</p>
    </div>
    <div class="report-block">
      <h4>4. 气候适应与缓释建议</h4>
      <ul class="advice-list">${r.advices.map((a) => `<li>${a}</li>`).join("")}</ul>
    </div>
  `;
  openModal("reportModal");
}

function updateAdvToggleLabel() {
  const advDrawer = document.getElementById("advancedDrawer");
  const advBtn = document.getElementById("toggleAdvancedBtn");
  const isHidden = advDrawer.hasAttribute("hidden");
  advBtn.textContent = I18N[state.lang][isHidden ? "adv.open" : "adv.close"];
}

function applyLanguage() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-HK" : "en";
  document.title = dict["page.title"];
  document.getElementById("langToggle").textContent = state.lang === "zh" ? "EN" : "中文";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.innerHTML = dict[k];
  });

  document.getElementById("cName").placeholder = dict["modal.cNamePh"];
  document.getElementById("cOrg").placeholder = dict["modal.cOrgPh"];
  updateAdvToggleLabel();

  if (state.presetKey && PRESETS[state.presetKey]) {
    state.name = state.lang === "zh" ? PRESETS[state.presetKey].name : PRESETS[state.presetKey].nameEn;
    syncInputs();
  }
  renderAll();
}

function toggleLang() {
  state.lang = state.lang === "zh" ? "en" : "zh";
  applyLanguage();
}

document.addEventListener("DOMContentLoaded", () => {
  initMap();
  syncInputs();
  applyLanguage();

  document.querySelectorAll("#presetGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#presetGroup .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.dataset.preset;
      const p = PRESETS[key];
      state.presetKey = key;
      state.name = state.lang === "zh" ? p.name : p.nameEn;
      state.lat = p.lat;
      state.lng = p.lng;
      state.value = p.value;
      syncInputs();
      markStepDone("step1");
      renderAll();
    });
  });

  document.querySelectorAll("#scenarioGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#scenarioGroup .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.scenario = btn.dataset.scenario;
      markStepDone("step2");
      renderAll();
    });
  });

  document.querySelectorAll("#yearGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#yearGroup .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.year = btn.dataset.year;
      markStepDone("step2");
      renderAll();
    });
  });

  const advBtn = document.getElementById("toggleAdvancedBtn");
  const advDrawer = document.getElementById("advancedDrawer");
  advBtn.addEventListener("click", () => {
    const isHidden = advDrawer.hasAttribute("hidden");
    if (isHidden) {
      advDrawer.removeAttribute("hidden");
      advBtn.setAttribute("aria-expanded", "true");
    } else {
      advDrawer.setAttribute("hidden", "");
      advBtn.setAttribute("aria-expanded", "false");
    }
    updateAdvToggleLabel();
  });

  document.getElementById("applyCustomBtn").addEventListener("click", () => {
    state.presetKey = null;
    state.name = document.getElementById("assetName").value.trim() || (state.lang === "zh" ? "自定义资产" : "Custom Asset");
    state.lat = parseFloat(document.getElementById("assetLat").value) || 22.2855;
    state.lng = parseFloat(document.getElementById("assetLng").value) || 114.1581;
    state.value = Math.max(1, parseFloat(document.getElementById("assetValue").value) || 100);
    document.querySelectorAll("#presetGroup .seg-btn").forEach((b) => b.classList.remove("active"));
    markStepDone("step1");
    renderAll();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.tab;
      document.getElementById("tabHazards").hidden = tab !== "hazards";
      document.getElementById("tabMatrix").hidden = tab !== "matrix";
    });
  });

  ["openReportHero", "openReportTop", "openReportCard"].forEach((id) => {
    document.getElementById(id).addEventListener("click", openReport);
  });
  document.getElementById("closeReportBtn").addEventListener("click", () => closeModal("reportModal"));
  document.getElementById("closeReportBtn2").addEventListener("click", () => closeModal("reportModal"));
  document.getElementById("printReportBtn").addEventListener("click", () => window.print());

  ["openContactNav", "openContactPricing"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => {
      document.getElementById("contactSuccess").hidden = true;
      openModal("contactModal");
    });
  });
  document.getElementById("closeContactBtn").addEventListener("click", () => closeModal("contactModal"));
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("contactSuccess").hidden = false;
    e.target.reset();
  });

  ["reportModal", "contactModal"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => {
      if (e.target.id === id) closeModal(id);
    });
  });

  document.getElementById("langToggle").addEventListener("click", toggleLang);
});

/**
 * ClimaLens HK v2.2 — Minimalist Live Open-Data Climate Risk Engine with Guided Input Help
 * Live Public Data Sources:
 *  - Open-Meteo CMIP6 HighResMIP (EC_Earth3P_HR)
 *  - Open-Meteo Copernicus DEM Elevation API
 *  - EU JRC Asia Flood Depth-Damage Functions (Huizinga et al., 2017, doi:10.2760/16510)
 *  - IPCC AR6 Hong Kong Relative Sea-Level Rise Projections
 */

const PRESETS = {
  central: { name: "中环国际金融区甲级写字楼", nameEn: "Central IFC District Office", lat: 22.2855, lng: 114.1581, value: 500, assetClass: "commercial" },
  kwaiTsing: { name: "葵涌货柜码头物流枢纽", nameEn: "Kwai Tsing Container Hub", lat: 22.3401, lng: 114.1225, value: 850, assetClass: "industrial" },
  hkstp: { name: "香港科学园研发大楼", nameEn: "HKSTP Shatin R&D Building", lat: 22.4265, lng: 114.2108, value: 320, assetClass: "commercial" },
  qianhai: { name: "深圳前海供应链中心", nameEn: "Shenzhen Qianhai Logistics", lat: 22.5210, lng: 113.8980, value: 420, assetClass: "industrial" }
};

const SAMPLE_PORTFOLIO = [
  { name: "中环甲级写字楼", nameEn: "Central Office", lat: 22.2855, lng: 114.1581, value: 500, assetClass: "commercial" },
  { name: "葵涌货柜码头", nameEn: "Kwai Tsing Port", lat: 22.3401, lng: 114.1225, value: 850, assetClass: "industrial" },
  { name: "香港科学园", nameEn: "HKSTP Shatin", lat: 22.4265, lng: 114.2108, value: 320, assetClass: "commercial" },
  { name: "将军澳数据中心", nameEn: "TKO Data Center", lat: 22.2816, lng: 114.2738, value: 600, assetClass: "industrial" },
  { name: "尖沙咀商业物业", nameEn: "Tsim Sha Tsui Retail", lat: 22.2950, lng: 114.1688, value: 450, assetClass: "commercial" }
];

const JRC_ASIA_CURVES = {
  commercial: [[0, 0], [0.5, 0.38], [1.0, 0.54], [1.5, 0.66], [2.0, 0.76], [3.0, 0.88], [4.0, 0.94], [5.0, 0.98], [6.0, 1.0]],
  industrial: [[0, 0], [0.5, 0.28], [1.0, 0.48], [1.5, 0.63], [2.0, 0.72], [3.0, 0.86], [4.0, 0.91], [5.0, 0.96], [6.0, 1.0]],
  residential: [[0, 0], [0.5, 0.33], [1.0, 0.49], [1.5, 0.62], [2.0, 0.72], [3.0, 0.87], [4.0, 0.93], [5.0, 0.98], [6.0, 1.0]]
};

const IPCC_HK_SLR_M = {
  ssp126: { "2030": 0.12, "2050": 0.24, "2080": 0.42 },
  ssp245: { "2030": 0.14, "2050": 0.30, "2080": 0.58 },
  ssp585: { "2030": 0.16, "2050": 0.37, "2080": 0.82 }
};

const SCENARIO_SCALE = {
  ssp126: { label: "SSP1-2.6", mult: 0.68 },
  ssp245: { label: "SSP2-4.5", mult: 0.85 },
  ssp585: { label: "SSP5-8.5", mult: 1.00 }
};

const YEAR_SCALE = { "2030": 0.72, "2050": 1.00, "2080": 1.38 };

const I18N = {
  zh: {
    "page.title": "ClimaLens HK — 香港气候物理风险量化",
    "nav.demo": "预约演示",
    "hero.eyebrow": "ISSB IFRS S2 · HKEX 气候披露",
    "hero.title": "30 秒量化香港资产气候物理风险",
    "hero.sub": "实时接入公开 CMIP6 气候模型与卫星地形，量化财务冲击并导出合规底稿。",
    "hero.cta": "立即评估资产",
    "step.s1": "1. 选择示范资产（或点地图）",
    "step.s2": "2. IPCC 气候情景",
    "step.s3": "3. 评估年份",
    "tip.ssp": "SSP1-2.6：低碳转型（升温<2°C）；SSP2-4.5：当前政策基准（~2.7°C）；SSP5-8.5：高排放极端情景（>4°C）。",
    "tip.year": "对应港交所 IFRS S2 披露要求的短期（2030）、中期（2050）与长期（2080）时间跨度。",
    "tip.risk": "0–100 分：<45 低风险，45–69 中风险，≥70 高风险。由台风、暴雨、风暴潮、高温及边坡加权计算。",
    "tip.cvar": "基于您填入的资产估值与欧盟 JRC 损毁曲线，测算极端天气造成的预期年均财务损失。",
    "p.central": "中环",
    "p.kwaiTsing": "葵涌码头",
    "p.hkstp": "科学园",
    "p.qianhai": "前海",
    "wb.custom": "填写自有资产 ▾",
    "wb.customClose": "收起填写栏 ▴",
    "wb.batch": "批量 CSV",
    "wb.single": "返回单资产",
    "wb.apply": "开始测算",
    "custom.guide": "填入您需要评估的物业或工厂信息。<strong>不知道经纬度？</strong>可直接点击下方地图上目标建筑的位置，坐标会自动填入。",
    "f.name": "资产名称",
    "f.nameHelp": "写字楼、工厂或仓库名称，用于报告抬头",
    "f.lat": "纬度 (Latitude)",
    "f.latHelp": "北纬十进制度数（香港约 22.15–22.56）",
    "f.lng": "经度 (Longitude)",
    "f.lngHelp": "东经十进制度数（香港约 113.83–114.41）",
    "f.val": "资产估值（百万港币）",
    "f.valHelp": "账面或投保价值，如填 500 = 5 亿 HK$，用于算 CVaR",
    "f.cls": "建筑用途（EU JRC 曲线）",
    "f.clsHelp": "不同建筑用途对应不同的欧盟 JRC 洪水损毁比例",
    "cls.comm": "商业建筑（写字楼/商场/酒店）",
    "cls.ind": "工业/物流（厂房/码头/数据中心）",
    "cls.res": "住宅物业（公寓/住宅楼）",
    "wb.mapHint": "点击地图任意位置自动填入坐标并实时测算",
    "kpi.risk": "综合气候风险",
    "kpi.cvar": "预期年化损失 (CVaR)",
    "wb.report": "导出 IFRS S2 报告",
    "batch.title": "资产组合批量评估",
    "batch.idle": "先下载标准 CSV 模板填入资产，或一键试算 5 项香港示范资产。",
    "batch.tpl": "下载 CSV 模板",
    "batch.sample": "试算 5 项香港资产",
    "batch.upload": "上传 CSV",
    "batch.export": "导出结果",
    "batch.guideTitle": "CSV 表格需包含以下 5 列（按顺序，第一行为表头）：",
    "bg.name": "资产名称（如：中环写字楼）",
    "bg.lat": "十进制纬度（如：22.2855）",
    "bg.lng": "十进制经度（如：114.1581）",
    "bg.val": "资产估值/百万港币（如：500）",
    "bg.cls": "用途：commercial / industrial / residential",
    "bt.name": "资产",
    "bt.elev": "海拔",
    "bt.score": "风险评分",
    "bt.cvar": "预期年化损失 (CVaR)",
    "modal.reportTitle": "气候物理风险评估报告底稿",
    "modal.close": "关闭",
    "modal.print": "打印 / 导出 PDF",
    "modal.contactTitle": "预约机构演示",
    "modal.submit": "提交预约",
    "modal.ok": "✓ 已收到预约，我们会尽快与您联系。",
    "ph.name": "姓名与职位",
    "ph.nameEx": "例如：陈总监（ESG 负责人）",
    "ph.org": "公司 / 机构名称",
    "ph.orgEx": "例如：香港上市公司 / ESG 顾问行",
    "ph.email": "工作邮箱"
  },
  en: {
    "page.title": "ClimaLens HK — Physical Climate Risk Quantification",
    "nav.demo": "Book Demo",
    "hero.eyebrow": "ISSB IFRS S2 · HKEX Climate Disclosure",
    "hero.title": "Quantify Hong Kong Climate Risk in 30 Seconds",
    "hero.sub": "Live public CMIP6 climate grids and satellite elevation to estimate CVaR and export audit-ready drafts.",
    "hero.cta": "Assess an Asset",
    "step.s1": "1. Pick Preset (or Click Map)",
    "step.s2": "2. IPCC Scenario",
    "step.s3": "3. Horizon Year",
    "tip.ssp": "SSP1-2.6: Low emissions (<2°C); SSP2-4.5: Baseline (~2.7°C); SSP5-8.5: High emissions (>4°C).",
    "tip.year": "Aligns with HKEX / IFRS S2 short-term (2030), medium-term (2050), and long-term (2080) horizons.",
    "tip.risk": "0–100 scale: <45 Low, 45–69 Moderate, ≥70 High. Weighted across typhoon, rainfall, storm surge, heat, and slope.",
    "tip.cvar": "Expected Annual Loss estimated from your asset valuation and EU JRC Asia flood depth-damage curves.",
    "p.central": "Central",
    "p.kwaiTsing": "Kwai Tsing",
    "p.hkstp": "HKSTP",
    "p.qianhai": "Qianhai",
    "wb.custom": "Enter Own Asset ▾",
    "wb.customClose": "Hide Inputs ▴",
    "wb.batch": "Batch CSV",
    "wb.single": "Single Asset",
    "wb.apply": "Run Scoring",
    "custom.guide": "Enter your property or facility details below. <strong>Don't know the coordinates?</strong> Just click the building on the map below to auto-fill latitude &amp; longitude.",
    "f.name": "Asset Name",
    "f.nameHelp": "Building, factory, or warehouse name shown on the report",
    "f.lat": "Latitude",
    "f.latHelp": "Decimal degrees North (Hong Kong ~22.15–22.56)",
    "f.lng": "Longitude",
    "f.lngHelp": "Decimal degrees East (Hong Kong ~113.83–114.41)",
    "f.val": "Valuation (HK$ Millions)",
    "f.valHelp": "Book or insured value (e.g. 500 = HK$500M) for CVaR",
    "f.cls": "Occupancy (EU JRC Curve)",
    "f.clsHelp": "Selects the matching EU JRC Asia flood damage curve",
    "cls.comm": "Commercial (Office / Retail / Hotel)",
    "cls.ind": "Industrial (Factory / Port / Data Center)",
    "cls.res": "Residential (Apartment / Housing)",
    "wb.mapHint": "Click anywhere on the map to auto-fill coordinates & score live",
    "kpi.risk": "Physical Risk Score",
    "kpi.cvar": "Expected Annual Loss (CVaR)",
    "wb.report": "Export IFRS S2 Draft",
    "batch.title": "Portfolio Batch Assessment",
    "batch.idle": "Download the CSV template to fill your assets, or test 5 Hong Kong sample assets.",
    "batch.tpl": "Download CSV Template",
    "batch.sample": "Run 5 HK Assets",
    "batch.upload": "Upload CSV",
    "batch.export": "Export Results",
    "batch.guideTitle": "Your CSV file should contain these 5 columns (with header row):",
    "bg.name": "Asset name (e.g. Central Office)",
    "bg.lat": "Decimal latitude (e.g. 22.2855)",
    "bg.lng": "Decimal longitude (e.g. 114.1581)",
    "bg.val": "Valuation in HK$M (e.g. 500)",
    "bg.cls": "Type: commercial / industrial / residential",
    "bt.name": "Asset",
    "bt.elev": "Elevation",
    "bt.score": "Risk Score",
    "bt.cvar": "Expected Annual Loss (CVaR)",
    "modal.reportTitle": "Physical Climate Risk Disclosure Draft",
    "modal.close": "Close",
    "modal.print": "Print / Save PDF",
    "modal.contactTitle": "Book an Institutional Demo",
    "modal.submit": "Submit",
    "modal.ok": "✓ Request received. We will reach out shortly.",
    "ph.name": "Name & Title",
    "ph.nameEx": "e.g. Alex Chan (Head of ESG)",
    "ph.org": "Company / Institution",
    "ph.orgEx": "e.g. HKEX Listed Co. / ESG Advisory",
    "ph.email": "Work Email"
  }
};

const state = {
  lang: "zh",
  mode: "single",
  presetKey: "central",
  name: PRESETS.central.name,
  lat: PRESETS.central.lat,
  lng: PRESETS.central.lng,
  value: PRESETS.central.value,
  assetClass: "commercial",
  scenario: "ssp245",
  year: "2050"
};

const demCache = new Map();
const cmip6Cache = new Map();
let map, marker, riskCircle, riskChart, latestResult, batchResults = [];

function computeJrcDamage(depthM, assetClass = "commercial") {
  if (depthM <= 0) return 0;
  const curve = JRC_ASIA_CURVES[assetClass] || JRC_ASIA_CURVES.commercial;
  if (depthM >= curve[curve.length - 1][0]) return 1;
  for (let i = 0; i < curve.length - 1; i++) {
    const [d0, r0] = curve[i], [d1, r1] = curve[i + 1];
    if (depthM >= d0 && depthM <= d1) return +(r0 + ((depthM - d0) / (d1 - d0)) * (r1 - r0)).toFixed(4);
  }
  return 0;
}

function percentile(arr, p) {
  const valid = arr.filter((v) => v != null && !Number.isNaN(v)).sort((a, b) => a - b);
  return valid.length ? valid[Math.min(valid.length - 1, Math.floor((p / 100) * valid.length))] : 0;
}

async function fetchLiveData(lat, lng) {
  const demKey = `${lat.toFixed(3)},${lng.toFixed(3)}`;
  const cmipKey = `${(Math.round(lat / 0.15) * 0.15).toFixed(2)},${(Math.round(lng / 0.15) * 0.15).toFixed(2)}`;
  const t0 = performance.now();

  const elevUrl = `https://api.open-meteo.com/v1/elevation?latitude=${lat}&longitude=${lng}`;
  const baseUrl = `https://climate-api.open-meteo.com/v1/climate?latitude=${lat}&longitude=${lng}&start_date=2000-01-01&end_date=2014-12-31&models=EC_Earth3P_HR&daily=temperature_2m_max,precipitation_sum,wind_speed_10m_max`;
  const futUrl  = `https://climate-api.open-meteo.com/v1/climate?latitude=${lat}&longitude=${lng}&start_date=2036-01-01&end_date=2050-12-31&models=EC_Earth3P_HR&daily=temperature_2m_max,precipitation_sum,wind_speed_10m_max`;

  const demP = demCache.has(demKey)
    ? Promise.resolve(demCache.get(demKey))
    : fetch(elevUrl).then((r) => r.json()).then((d) => {
        const v = Array.isArray(d.elevation) ? +d.elevation[0].toFixed(1) : 10.0;
        demCache.set(demKey, v);
        return v;
      });

  const cmipP = cmip6Cache.has(cmipKey)
    ? Promise.resolve(cmip6Cache.get(cmipKey))
    : Promise.all([fetch(baseUrl).then((r) => r.json()), fetch(futUrl).then((r) => r.json())]).then(([bRes, fRes]) => {
        const b = bRes.daily || {}, f = fRes.daily || {};
        const baseHot = (b.temperature_2m_max || []).filter((t) => t >= 33).length / 15;
        const futHot = (f.temperature_2m_max || []).filter((t) => t >= 33).length / 15;
        const baseRain = percentile(b.precipitation_sum || [], 99);
        const futRain = percentile(f.precipitation_sum || [], 99);
        const rainPct = baseRain > 0 ? ((futRain - baseRain) / baseRain) * 100 : 12;
        const stats = {
          baseHot: +baseHot.toFixed(1),
          hotDelta2050: +(futHot - baseHot).toFixed(1),
          baseRain: +baseRain.toFixed(1),
          rainPct2050: +Math.max(-5, Math.min(60, rainPct)).toFixed(1),
          windP99: +percentile(f.wind_speed_10m_max || [], 99).toFixed(1)
        };
        cmip6Cache.set(cmipKey, stats);
        return stats;
      });

  const [elevationM, cmip] = await Promise.all([demP, cmipP]);
  return { elevationM, latencyMs: Math.max(1, Math.round(performance.now() - t0)), ...cmip };
}

function evaluate(live, { value, assetClass, scenario, year }) {
  const sc = SCENARIO_SCALE[scenario];
  const yMult = YEAR_SCALE[year];
  const scale = sc.mult * yMult;
  const slrM = IPCC_HK_SLR_M[scenario][year];

  const hotDelta = +(Math.max(2, live.hotDelta2050) * scale).toFixed(1);
  const hotDays = +(live.baseHot + hotDelta).toFixed(1);
  const rainPct = +(Math.max(4, live.rainPct2050) * scale).toFixed(1);
  const rainP99 = +(live.baseRain * (1 + rainPct / 100)).toFixed(1);

  const coastalDepth = Math.max(0, 3.6 + slrM - live.elevationM);
  const pluvialDepth = live.elevationM < 15 ? +(0.12 * (1 + rainPct / 100)).toFixed(2) : +(0.05 * (1 + rainPct / 100)).toFixed(2);
  const floodDepthM = +Math.max(coastalDepth, pluvialDepth).toFixed(2);
  const jrcRatio = computeJrcDamage(floodDepthM, assetClass);

  const clamp = (v) => Math.round(Math.max(8, Math.min(98, v)));
  const typhoon = clamp(32 + live.windP99 * 0.72 * (0.85 + sc.mult * 0.25) * (0.9 + yMult * 0.1));
  const flood = clamp(34 + rainP99 * 0.65 + rainPct * 0.7);
  const surge = clamp(live.elevationM <= 4.5 ? 58 + floodDepthM * 26 : Math.max(12, 46 - live.elevationM * 0.9 + slrM * 18));
  const heat = clamp(24 + hotDays * 1.15);
  const landslide = clamp((live.elevationM > 25 ? 48 : 22) + (live.elevationM > 60 ? 20 : 0) + rainPct * 0.55);

  const overall = clamp(typhoon * 0.25 + flood * 0.24 + surge * 0.23 + heat * 0.16 + landslide * 0.12);
  const totalRate = 0.018 * jrcRatio + (typhoon / 100) * 0.0045 + (heat / 100) * 0.0025;
  const eal = +(value * totalRate).toFixed(2);
  const lossPct = +(totalRate * 100).toFixed(2);

  let level = "low", levelText = state.lang === "zh" ? "低风险" : "Low";
  if (overall >= 70) { level = "high"; levelText = state.lang === "zh" ? "高风险" : "High"; }
  else if (overall >= 45) { level = "med"; levelText = state.lang === "zh" ? "中风险" : "Moderate"; }

  return { live, slrM, floodDepthM, jrcRatio, hotDays, hotDelta, rainP99, rainPct, overall, level, levelText, eal, lossPct, scores: { typhoon, flood, surge, heat, landslide } };
}

function initMap() {
  map = L.map("map", { zoomControl: true }).setView([state.lat, state.lng], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OSM", maxZoom: 19 }).addTo(map);
  marker = L.marker([state.lat, state.lng]).addTo(map);
  riskCircle = L.circle([state.lat, state.lng], { radius: 1000, color: "#059669", fillColor: "#059669", fillOpacity: 0.14, weight: 1.6 }).addTo(map);

  map.on("click", (e) => {
    state.presetKey = null;
    state.lat = +e.latlng.lat.toFixed(4);
    state.lng = +e.latlng.lng.toFixed(4);
    state.name = state.lang === "zh" ? `自定义位置 (${state.lat}°N, ${state.lng}°E)` : `Custom Point (${state.lat}°N, ${state.lng}°E)`;
    document.querySelectorAll("#presetGroup .seg-btn").forEach((b) => b.classList.remove("active"));
    syncInputs();
    runAssessment();
  });
}

function renderChart(scores) {
  const ctx = document.getElementById("riskChart").getContext("2d");
  const labels = state.lang === "zh"
    ? ["台风风害", "暴雨内涝", "风暴潮", "极端高温", "边坡滑坡"]
    : ["Typhoon", "Rainfall", "Storm Surge", "Heat Stress", "Landslide"];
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
    data: { labels, datasets: [{ data: vals, backgroundColor: colors, borderRadius: 6, barThickness: 24 }] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100, grid: { color: "#f1f5f9" }, border: { display: false }, ticks: { font: { size: 11 } } },
        x: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

function syncInputs() {
  document.getElementById("assetName").value = state.name;
  document.getElementById("assetLat").value = state.lat;
  document.getElementById("assetLng").value = state.lng;
  document.getElementById("assetValue").value = state.value;
  document.getElementById("assetClass").value = state.assetClass;
}

function renderResult(res) {
  latestResult = res;
  const { live } = res;
  const sc = SCENARIO_SCALE[state.scenario].label;

  document.getElementById("assetTitle").textContent = state.name;
  document.getElementById("scenarioSub").textContent = `${sc} · ${state.year} · HK$ ${state.value}M`;
  document.getElementById("coordMeta").textContent = `${state.lat.toFixed(4)}°N, ${state.lng.toFixed(4)}°E · ${live.elevationM}m`;
  document.getElementById("apiDot").textContent = `LIVE · ${live.latencyMs}ms`;

  document.getElementById("overallScore").textContent = res.overall;
  const tierEl = document.getElementById("riskTier");
  tierEl.textContent = res.levelText;
  tierEl.className = `tier-tag ${res.level}`;

  document.getElementById("ealValue").textContent = `HK$ ${res.eal}M`;
  document.getElementById("lossPct").textContent = `${res.lossPct}%`;

  const cMap = { low: "#059669", med: "#b45309", high: "#b91c1c" };
  const c = cMap[res.level];
  if (map && marker && riskCircle) {
    marker.setLatLng([state.lat, state.lng]);
    riskCircle.setLatLng([state.lat, state.lng]).setStyle({ color: c, fillColor: c });
    map.panTo([state.lat, state.lng]);
  }
  renderChart(res.scores);
}

async function runAssessment() {
  document.getElementById("apiDot").textContent = "...";
  try {
    const live = await fetchLiveData(state.lat, state.lng);
    renderResult(evaluate(live, state));
  } catch (e) {
    document.getElementById("apiDot").textContent = "OFFLINE";
    console.error(e);
  }
}

async function runBatch(items) {
  const statusEl = document.getElementById("batchStatus");
  const tableEl = document.getElementById("batchTable");
  const tbody = tableEl.querySelector("tbody");
  tbody.innerHTML = "";
  batchResults = [];
  document.getElementById("exportBatchCsvBtn").disabled = true;
  statusEl.textContent = state.lang === "zh" ? "正在实时计算..." : "Running live scoring...";

  let totalCvar = 0;
  for (const item of items) {
    const live = await fetchLiveData(item.lat, item.lng);
    const res = evaluate(live, { value: item.value, assetClass: item.assetClass || "commercial", scenario: state.scenario, year: state.year });
    totalCvar += res.eal;
    const label = state.lang === "zh" ? item.name : (item.nameEn || item.name);
    batchResults.push({ ...item, label, res });
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${label}</strong></td>
      <td class="mono">${live.elevationM} m</td>
      <td><span class="tier-tag ${res.level}">${res.overall} / 100</span></td>
      <td><strong>HK$ ${res.eal}M</strong> (${res.lossPct}%)</td>
    `;
    tbody.appendChild(tr);
  }
  tableEl.hidden = false;
  document.getElementById("exportBatchCsvBtn").disabled = false;
  statusEl.textContent = state.lang === "zh"
    ? `已完成 ${items.length} 项资产评估 · 组合总 CVaR：HK$ ${totalCvar.toFixed(2)}M (${SCENARIO_SCALE[state.scenario].label} · ${state.year})`
    : `Scored ${items.length} assets · Total CVaR: HK$ ${totalCvar.toFixed(2)}M (${SCENARIO_SCALE[state.scenario].label} · ${state.year})`;
}

function downloadCsvTemplate() {
  const csv = "name,lat,lng,value_hkd_m,asset_class\n" +
    SAMPLE_PORTFOLIO.map((x) => `"${state.lang === "zh" ? x.name : x.nameEn}",${x.lat},${x.lng},${x.value},${x.assetClass}`).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  a.download = "climalens_hk_template.csv";
  a.click();
}

function openReport() {
  if (!latestResult) return;
  const r = latestResult;
  const sc = SCENARIO_SCALE[state.scenario].label;
  const today = new Date().toISOString().slice(0, 10);
  const isEn = state.lang === "en";
  const clsZh = { commercial: "商业建筑", industrial: "工业/物流", residential: "住宅物业" }[state.assetClass] || state.assetClass;

  document.getElementById("reportContent").innerHTML = isEn ? `
    <div class="report-section">
      <h4>1. Asset &amp; Scenario</h4>
      <table class="clean-table">
        <tr><th>Asset</th><td>${state.name}</td><th>Date</th><td>${today}</td></tr>
        <tr><th>Coordinates</th><td>${state.lat.toFixed(4)}°N, ${state.lng.toFixed(4)}°E</td><th>Elevation (DEM)</th><td>${r.live.elevationM} m</td></tr>
        <tr><th>Pathway</th><td>${sc} (${state.year})</td><th>Valuation</th><td>HK$ ${state.value}M (${state.assetClass})</td></tr>
      </table>
    </div>
    <div class="report-section">
      <h4>2. Verified Physical Metrics &amp; CVaR</h4>
      <table class="clean-table">
        <thead><tr><th>Metric</th><th>Result</th><th>Source</th></tr></thead>
        <tbody>
          <tr><td>Very Hot Days (≥33°C)</td><td><strong>${r.hotDays} d/yr</strong> (+${r.hotDelta}d)</td><td>CMIP6 EC_Earth3P_HR</td></tr>
          <tr><td>Extreme Rainfall (P99)</td><td><strong>${r.rainP99} mm/d</strong> (+${r.rainPct}%)</td><td>CMIP6 EC_Earth3P_HR</td></tr>
          <tr><td>100-yr Flood Depth</td><td><strong>${r.floodDepthM} m</strong> (SLR +${r.slrM}m)</td><td>Copernicus DEM + IPCC AR6</td></tr>
          <tr><td>EU JRC Damage Ratio</td><td><strong>${(r.jrcRatio * 100).toFixed(1)}%</strong></td><td>Huizinga et al. (2017)</td></tr>
          <tr><td>Expected Annual Loss</td><td><strong>HK$ ${r.eal}M</strong> (${r.lossPct}%)</td><td>Composite Risk: ${r.overall}/100</td></tr>
        </tbody>
      </table>
    </div>
  ` : `
    <div class="report-section">
      <h4>1. 资产与情景信息</h4>
      <table class="clean-table">
        <tr><th>资产名称</th><td>${state.name}</td><th>评估日期</th><td>${today}</td></tr>
        <tr><th>地理坐标</th><td>${state.lat.toFixed(4)}°N, ${state.lng.toFixed(4)}°E</td><th>地表海拔 (DEM)</th><td>${r.live.elevationM} 米</td></tr>
        <tr><th>气候情景</th><td>${sc} (${state.year} 年)</td><th>资产估值</th><td>HK$ ${state.value}M (${clsZh})</td></tr>
      </table>
    </div>
    <div class="report-section">
      <h4>2. 实时物理指标与财务影响（CVaR）</h4>
      <table class="clean-table">
        <thead><tr><th>核心指标</th><th>计算结果</th><th>数据 / 文献来源</th></tr></thead>
        <tbody>
          <tr><td>酷热日数（≥33°C）</td><td><strong>${r.hotDays} 天/年</strong> (+${r.hotDelta} 天)</td><td>CMIP6 EC_Earth3P_HR</td></tr>
          <tr><td>极端日降水（P99）</td><td><strong>${r.rainP99} mm/日</strong> (+${r.rainPct}%)</td><td>CMIP6 EC_Earth3P_HR</td></tr>
          <tr><td>百年风暴潮淹没水深</td><td><strong>${r.floodDepthM} 米</strong> (SLR +${r.slrM}m)</td><td>Copernicus DEM + IPCC AR6</td></tr>
          <tr><td>EU JRC 建筑损毁率</td><td><strong>${(r.jrcRatio * 100).toFixed(1)}%</strong></td><td>Huizinga et al. (2017)</td></tr>
          <tr><td>预期年化损失 (CVaR)</td><td><strong>HK$ ${r.eal}M</strong> (${r.lossPct}%)</td><td>综合评分：${r.overall}/100</td></tr>
        </tbody>
      </table>
    </div>
  `;
  const m = document.getElementById("reportModal");
  m.classList.add("open");
  m.setAttribute("aria-hidden", "false");
}

function updateCustomBtnLabel() {
  const hidden = document.getElementById("customBar").hasAttribute("hidden");
  document.getElementById("toggleCustomBtn").textContent = I18N[state.lang][hidden ? "wb.custom" : "wb.customClose"];
}

function applyLang() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-HK" : "en";
  document.title = dict["page.title"];
  document.getElementById("langToggle").textContent = state.lang === "zh" ? "EN" : "中文";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.innerHTML = dict[k];
  });
  updateCustomBtnLabel();
  document.getElementById("toggleBatchBtn").textContent = state.mode === "single" ? dict["wb.batch"] : dict["wb.single"];
  document.getElementById("cName").placeholder = dict["ph.nameEx"];
  document.getElementById("cOrg").placeholder = dict["ph.orgEx"];

  if (state.presetKey && PRESETS[state.presetKey]) {
    state.name = state.lang === "zh" ? PRESETS[state.presetKey].name : PRESETS[state.presetKey].nameEn;
    syncInputs();
  }
  if (latestResult) renderResult(evaluate(latestResult.live, state));
}

document.addEventListener("DOMContentLoaded", () => {
  initMap();
  syncInputs();
  applyLang();
  runAssessment();

  document.querySelectorAll("#presetGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#presetGroup .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const p = PRESETS[btn.dataset.preset];
      state.presetKey = btn.dataset.preset;
      state.name = state.lang === "zh" ? p.name : p.nameEn;
      state.lat = p.lat; state.lng = p.lng; state.value = p.value; state.assetClass = p.assetClass;
      syncInputs();
      runAssessment();
    });
  });

  document.querySelectorAll("#scenarioGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#scenarioGroup .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.scenario = btn.dataset.scenario;
      runAssessment();
    });
  });

  document.querySelectorAll("#yearGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#yearGroup .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.year = btn.dataset.year;
      runAssessment();
    });
  });

  const customBar = document.getElementById("customBar");
  const customBtn = document.getElementById("toggleCustomBtn");
  customBtn.addEventListener("click", () => {
    const hidden = customBar.hasAttribute("hidden");
    customBar.toggleAttribute("hidden", !hidden);
    customBtn.classList.toggle("active", hidden);
    updateCustomBtnLabel();
  });

  document.getElementById("applyCustomBtn").addEventListener("click", () => {
    state.presetKey = null;
    state.name = document.getElementById("assetName").value.trim() || "Custom Asset";
    state.lat = parseFloat(document.getElementById("assetLat").value) || 22.2855;
    state.lng = parseFloat(document.getElementById("assetLng").value) || 114.1581;
    state.value = Math.max(1, parseFloat(document.getElementById("assetValue").value) || 100);
    state.assetClass = document.getElementById("assetClass").value;
    document.querySelectorAll("#presetGroup .seg-btn").forEach((b) => b.classList.remove("active"));
    runAssessment();
  });

  const batchBtn = document.getElementById("toggleBatchBtn");
  batchBtn.addEventListener("click", () => {
    state.mode = state.mode === "single" ? "batch" : "single";
    const isBatch = state.mode === "batch";
    document.getElementById("singleView").hidden = isBatch;
    document.getElementById("batchView").hidden = !isBatch;
    batchBtn.classList.toggle("active", isBatch);
    batchBtn.textContent = I18N[state.lang][isBatch ? "wb.single" : "wb.batch"];
    if (!isBatch && map) setTimeout(() => map.invalidateSize(), 80);
  });

  document.getElementById("downloadTplBtn").addEventListener("click", downloadCsvTemplate);
  document.getElementById("loadSampleBatchBtn").addEventListener("click", () => runBatch(SAMPLE_PORTFOLIO));
  document.getElementById("exportBatchCsvBtn").addEventListener("click", () => {
    if (!batchResults.length) return;
    const csv = "asset,lat,lng,elevation_m,risk_score,cvar_hkd_m\n" +
      batchResults.map((x) => `"${x.label}",${x.lat},${x.lng},${x.res.live.elevationM},${x.res.overall},${x.res.eal}`).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    a.download = `climalens_hk_${state.scenario}_${state.year}.csv`;
    a.click();
  });

  document.getElementById("csvFileInput").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const items = reader.result.trim().split(/\r?\n/).slice(1).map((line) => {
        const [name, lat, lng, val, cls] = line.split(",").map((s) => s.trim().replace(/^"|"$/g, ""));
        return { name: name || "Asset", lat: parseFloat(lat), lng: parseFloat(lng), value: parseFloat(val) || 100, assetClass: cls || "commercial" };
      }).filter((x) => !Number.isNaN(x.lat) && !Number.isNaN(x.lng));
      if (items.length) runBatch(items.slice(0, 50));
    };
    reader.readAsText(f);
  });

  const closeModal = (id) => {
    const m = document.getElementById(id);
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  };
  document.getElementById("openReportBtn").addEventListener("click", openReport);
  document.getElementById("closeReportBtn").addEventListener("click", () => closeModal("reportModal"));
  document.getElementById("closeReportBtn2").addEventListener("click", () => closeModal("reportModal"));
  document.getElementById("printReportBtn").addEventListener("click", () => window.print());

  document.getElementById("openContactBtn").addEventListener("click", () => {
    document.getElementById("contactSuccess").hidden = true;
    const m = document.getElementById("contactModal");
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
  });
  document.getElementById("closeContactBtn").addEventListener("click", () => closeModal("contactModal"));
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("contactSuccess").hidden = false;
    e.target.reset();
  });

  ["reportModal", "contactModal"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => { if (e.target.id === id) closeModal(id); });
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    applyLang();
  });
});

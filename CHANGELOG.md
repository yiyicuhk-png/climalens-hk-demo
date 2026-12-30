# Changelog

All notable changes to **ClimaLens HK** will be documented in this file.

The format follows [Semantic Versioning](https://semver.org/).

## [v2.4.0] - 2026-12-30

### Changed (Address-First UX & Optional Financials)
- **Live Address Search Bar**: Replaced manual latitude/longitude inputs with a live Hong Kong / GBA address search bar powered by OpenStreetMap Nominatim (supports Traditional Chinese, Simplified Chinese, and English building names with instant candidate dropdown).
- **Optional Financials**: Simplified the drawer to just 2 optional live-updating fields (`Asset Valuation` and `EU JRC Occupancy`). Leaving valuation blank cleanly displays Annual Damage Rate (%) without blocking scoring.
- **Address-Only Batch CSV**: Upgraded Batch CSV import/template so users only need an `address` column (auto-geocoded live), with `value_hkd_m` and `asset_class` optional.

## [v2.3.0] - 2026-12-30

### Added (Hong Kong Traditional Chinese Tri-Lingual Support)
- **Full `繁 / 简 / EN` Switcher**: Upgraded navbar language control to a 3-way segmented toggle (`繁體中文 zh-HK` · `简体中文 zh-CN` · `English`), defaulting to Hong Kong Traditional Chinese.
- **Authentic HK Terminology**: Added `Noto Sans TC` typography and localized Hong Kong ESG/financial terms (e.g., `寫字樓`, `貨櫃碼頭`, `山泥傾瀉`, `酷熱天氣日數`, `百萬港元`, `匯出報告`, `預約示範`) across the entire app, Chart.js labels, CSV templates, and IFRS S2 report drafts.

## [v2.2.0] - 2026-12-30

### Added (Guided Input & Field Explanations)
- **Clear Field Labels & Helper Copy**: Added explicit titles, units, valid Hong Kong coordinate ranges, and purpose explanations for every manual input (`assetName`, `lat`, `lng`, `assetValue` in HK$M, and `assetClass` JRC occupancy curve).
- **1-2-3 Step Labels & Inline Tooltips**: Added subtle numbered step labels above controls and `?` tooltips explaining IPCC SSP scenarios, IFRS S2 horizon years, risk score tiers, and financial CVaR.
- **CSV Column Guide & Template Download**: Added a 5-column CSV field reference guide and a 1-click **Download CSV Template** button in Batch CSV mode.

## [v2.1.0] - 2026-12-30

### Changed (Minimalist UI Declutter)
- **Radically Simplified Layout**: Removed redundant Hero telemetry cards, onboarding banners, multi-card KPI clutter, methodology walls, and pricing tables.
- **Core Focus Only**: Unified clean white canvas with minimal navbar, centered single-column Hero, 1-row controls, and a clean 2-column workspace (interactive map + 1 unified summary card).
- **On-Demand Details**: Moved custom coordinate inputs, batch CSV mode, and detailed CMIP6/DEM/JRC physical metrics into on-demand drawers and the IFRS S2 report modal.

## [v2.0.0] - 2026-12-30

### Added & Upgraded (Production Live Open-Data Release)
- **Live Authoritative Public API Integration (Zero Fake Numbers)**:
  - **Open-Meteo CMIP6 Climate API (`EC_Earth3P_HR`, HighResMIP)**: Live coordinate queries comparing 2000–2014 baseline vs 2036–2050 projections for HKO-defined Very Hot Days (≥33°C), P99 extreme daily precipitation, and P99 peak wind speeds.
  - **Copernicus DEM Elevation API**: Real ground elevation (meters) per coordinate combined with IPCC AR6 Hong Kong relative sea-level rise and HKO 100-year storm tide benchmarks.
  - **Hong Kong Observatory (HKO) Open Data API**: Live Hong Kong temperature and active weather warning status in the navbar.
  - **EU JRC Asia Flood Depth-Damage Curves** (*Huizinga et al., 2017, doi:10.2760/16510*): Occupancy-aware (`commercial`, `industrial`, `residential`) vulnerability curves driving financial CVaR.
- **World-Class ClimateTech UI Redesign**:
  - Dark Editorial Hero (Stripe / Linear / Watershed aesthetic) with a live science telemetry terminal card, paired with a crisp light analytical workbench.
  - **Live Physical Telemetry Strip** & **Live API Provenance Tab** showing exact CMIP6 grid coordinates, latency, elevation, and literature citations.
- **Batch CSV Portfolio Mode**:
  - Upload custom CSV portfolios or run a 1-click live 5-asset Hong Kong portfolio test, with aggregated portfolio CVaR KPIs and CSV export.

## [v1.1.0-alpha] - 2026-12-30

### Added
- **FastAPI Backend Scaffold (`backend/`)**:
  - `GET /api/v1/health`, `GET /api/v1/provenance`, `POST /api/v1/assess`, and `POST /api/v1/assess/batch` (up to 50 assets).
  - Strict Pydantic v2 schemas (`backend/schemas.py`) outputting physical metrics (elevation, slope distance, 1-in-100-yr flood depth, Very Hot Days delta) and transparent `audit_trail` data status.
- **Modular Scientific & Financial Engines (`backend/engines/`)**:
  - `jrc_damage.py`: Verified EU JRC Asia flood depth-damage curves (*Huizinga et al., 2017, doi:10.2760/16510*) for commercial, industrial, and residential assets.
  - `spatial_hk.py`: Spatial query layer for Hong Kong CSDI 5m DEM (`rasterio`) and GEO Catalogue of Slopes (`geopandas`, EPSG:2326).
  - `climate_cmip6.py`: NASA NEX-GDDP-CMIP6 NetCDF query interface (`xarray`) with published IPCC AR6 / HKO regional benchmarks.
  - `risk_aggregator.py`: IPCC AR6 `Risk = f(Hazard, Exposure, Vulnerability)` aggregator & financial EAL/CVaR calculator.
- **Open Data Ingestion Helper**: Added `backend/scripts/fetch_open_data.py` and updated `.gitignore` to exclude large local geospatial raster/NetCDF datasets.

## [v1.0.0] - 2026-12-28

### Added
- **Institutional ClimateTech UI**: Clean light-mode layout aligned with ISSB IFRS S2, HKEX Appendix C2, IPCC AR6 (CMIP6), TCFD, ISO 14091, and HKO calibration standards.
- **Interactive Risk Workbench**:
  - Real-time OpenStreetMap + Leaflet geospatial view covering Hong Kong & GBA.
  - 4 real-coordinate asset presets (Central IFC District, Kwai Tsing Container Terminals, HKSTP Shatin, Shenzhen Qianhai) plus click-anywhere map evaluation.
  - 3-step interactive onboarding progress bar and segmented controls with progressive disclosure for custom coordinates and asset valuation.
  - IPCC AR6 scenario switching (`SSP1-2.6`, `SSP2-4.5`, `SSP5-8.5`) and time horizons (`2030`, `2050`, `2080`).
- **Quantification & Disclosure**:
  - 5-hazard exposure breakdown chart (`Chart.js`) and 3×3 Multi-Scenario Comparison Matrix.
  - Financial Climate Value at Risk (EAL / CVaR) estimation and targeted adaptation advice.
  - One-click ISSB IFRS S2 / HKEX Appendix C2 compliance report draft modal with Print / Save as PDF support.
- **Full Bilingual i18n**: 100% Chinese (`zh-HK`) and English (`en`) switching across all sections, charts, popups, and modals.

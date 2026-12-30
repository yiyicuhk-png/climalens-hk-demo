# ClimaLens HK (`v2.4.0`)

**Address-First Live CMIP6 Physical Climate Risk & ISSB IFRS S2 Disclosure Platform for Hong Kong & the Greater Bay Area.**

> Version: **v2.4.0** (Address Search · Tri-Lingual `繁 / 简 / EN` · Live Open-Data Release · [Live Site](https://yiyicuhk-png.github.io/climalens-hk-demo/))

## Overview

ClimaLens HK is a lightweight ClimateTech SaaS prototype designed to help HKEX-listed companies, ESG advisory firms, and GBA asset managers quantify asset-level physical climate risks and generate audit-ready **HKEX Appendix C2 / ISSB IFRS S2** disclosure drafts in seconds.

### Key Features in `v1.0.0`
- **Geospatial Exposure Workbench**: Interactive Hong Kong / GBA map (OpenStreetMap + Leaflet) supporting preset assets and click-anywhere coordinate evaluation.
- **IPCC AR6 Scenario Engine**: Compare `SSP1-2.6`, `SSP2-4.5`, and `SSP5-8.5` across `2030`, `2050`, and `2080` time horizons.
- **5-Hazard & Financial CVaR Modeling**: Quantifies Typhoon, Extreme Rainfall/Flood, Storm Surge, Heat Stress, and Landslide exposure alongside Expected Annual Loss (EAL / CVaR).
- **Multi-Scenario Matrix & IFRS S2 Report Draft**: Switch between 5-hazard bar charts and a 3×3 scenario comparison matrix; export a structured compliance draft via Print / Save as PDF.
- **100% Bilingual (EN / 中文)**: Seamless full-site switching between Chinese and English.

## Quick Start

No build step required — open `index.html` directly in a modern browser, or serve locally:

```bash
# Using Python
python -m http.server 8088

# Or open directly
start index.html
```

## Roadmap
- `v1.1.0`: Python FastAPI backend integrating downscaled CMIP6/ERA5 grids and Google Earth Engine (GEE) Sentinel-2 / DEM layers.
- `v1.2.0`: Batch CSV portfolio upload (up to 50 assets) and white-label PDF export for ESG advisory partners.

## License
Prototype for educational, incubation, and pilot demonstration purposes.

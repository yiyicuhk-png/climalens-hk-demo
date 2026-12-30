# Changelog

All notable changes to **ClimaLens HK** will be documented in this file.

The format follows [Semantic Versioning](https://semver.org/).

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

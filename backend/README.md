# ClimaLens HK — Backend Architecture (`v1.1.0-alpha`)

Modular **Python + FastAPI** backend scaffold designed to replace the `v1.0.0` frontend demo formula with **auditable, open-data Earth & Environmental Science calculations** aligned with **ISSB IFRS S2** and **HKEX Appendix C2**.

## Directory Structure

```text
backend/
├── main.py                    # FastAPI app, CORS, /health, /provenance, /assess, /assess/batch
├── config.py                  # GBA bounds, dataset paths, authoritative provenance registry
├── schemas.py                 # Strict Pydantic v2 I/O models with physical metrics & audit trail
├── engines/
│   ├── jrc_damage.py          # Verified EU JRC Asia flood depth-damage curves (Huizinga et al., 2017)
│   ├── spatial_hk.py          # HK CSDI 5m DEM & GEO Slope Catalogue spatial query layer
│   ├── climate_cmip6.py       # NASA NEX-GDDP-CMIP6 NetCDF & HKO baseline query layer
│   └── risk_aggregator.py     # IPCC AR6 Risk = f(Hazard, Exposure, Vulnerability) aggregator
├── scripts/
│   └── fetch_open_data.py     # Helper script & instructions to download official HK & NASA datasets
└── data/                      # Local preprocessed GeoTIFF / Parquet / NetCDF slices (gitignored)
```

## Quick Start

```bash
# From project root (climalens-hk-demo/)
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload --port 8000
```

Open interactive API docs at: `http://localhost:8000/docs`

## Honesty & Auditability Design

Every `/api/v1/assess` response includes an explicit `audit_trail`:
- `verified_local_dataset`: Computed directly from local official NASA CMIP6 NetCDF / HK CSDI DEM / GEO Slope files in `backend/data/`.
- `pending_local_dataset`: Local raster/NetCDF files have not yet been downloaded into `backend/data/`; the engine transparently flags this status instead of disguising placeholder numbers as verified data.

## Step-by-Step Upgrade to 100% Verified Local Data

1. Install the optional geospatial packages in `requirements.txt` (`xarray`, `netCDF4`, `rasterio`, `geopandas`, `pyarrow`).
2. Run `python backend/scripts/fetch_open_data.py` to view exact download URLs and crop instructions for:
   - **HK CSDI 5m DTM** → `backend/data/hk_csdi_dem_5m.tif`
   - **HK GEO Catalogue of Slopes** → `backend/data/hk_geo_slopes.parquet`
   - **NASA NEX-GDDP-CMIP6 (GBA slice)** → `backend/data/nex_gddp_cmip6_gba.nc`
3. Restart `uvicorn`; `/api/v1/health` will automatically detect the installed files and switch `audit_trail` to `verified_local_dataset`.

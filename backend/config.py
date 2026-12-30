"""
ClimaLens HK Backend Configuration & Authoritative Data Provenance Registry.

Every external dataset and scientific methodology referenced by the API is
explicitly registered here so that every assessment response carries a full
audit trail aligned with ISSB IFRS S2 & HKEX ESG Appendix C2.
"""

from pathlib import Path
from typing import Dict, Any

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"

# Supported Hong Kong & Greater Bay Area bounding box
GBA_BOUNDS = {
    "min_lat": 21.5,
    "max_lat": 23.5,
    "min_lng": 113.0,
    "max_lng": 115.0,
}

# Local preprocessed dataset paths (populated via scripts/fetch_open_data.py)
DATASET_PATHS = {
    "hk_dem_tif": DATA_DIR / "hk_csdi_dem_5m.tif",
    "hk_geo_slopes_parquet": DATA_DIR / "hk_geo_slopes.parquet",
    "cmip6_gba_nc": DATA_DIR / "nex_gddp_cmip6_gba.nc",
    "hko_extremes_json": DATA_DIR / "hko_historical_extremes.json",
}

# Authoritative Data & Methodology Registry (returned in /api/v1/provenance and audit trails)
PROVENANCE_REGISTRY: Dict[str, Dict[str, Any]] = {
    "climate_projections": {
        "name": "NASA Earth Exchange Global Daily Downscaled Projections (NEX-GDDP-CMIP6)",
        "provider": "NASA / IPCC AR6",
        "spatial_resolution": "0.25 deg (~25 km), statistically downscaled",
        "scenarios": ["ssp126", "ssp245", "ssp585"],
        "url": "https://www.nccs.nasa.gov/services/data-collections/land-based-products/nex-gddp-cmip6",
    },
    "historical_reanalysis": {
        "name": "ERA5-Land Hourly/Daily Reanalysis & HKO Station Extremes",
        "provider": "ECMWF Copernicus CDS & Hong Kong Observatory (HKO)",
        "spatial_resolution": "~9 km (ERA5-Land) + point station calibration (HKO)",
        "url": "https://data.gov.hk/en-datasets/provider/hk-hko",
    },
    "elevation_terrain": {
        "name": "Hong Kong 5m Digital Terrain Model (DTM)",
        "provider": "Lands Department, HKSAR Government (CSDI Portal)",
        "spatial_resolution": "5m x 5m",
        "url": "https://portal.csdi.gov.hk/",
    },
    "slope_landslide": {
        "name": "Catalogue of Slopes (Man-made Slopes)",
        "provider": "Geotechnical Engineering Office (GEO), CEDD, HKSAR",
        "spatial_resolution": "Feature-level polygon/point geometry",
        "url": "https://hkss.cedd.gov.hk/",
    },
    "damage_functions": {
        "name": "Global Flood Depth-Damage Functions (Asia Regional Curves)",
        "provider": "European Commission Joint Research Centre (Huizinga et al., 2017)",
        "citation": "Huizinga, J., de Moel, H., & Szewczyk, W. (2017). EUR 28552 EN. doi:10.2760/16510",
        "url": "https://publications.jrc.ec.europa.eu/repository/handle/JRC105688",
    },
    "regulatory_standards": {
        "standards": [
            "ISSB IFRS S2 (Climate-related Disclosures, Para. 14-22)",
            "HKEX Listing Rules Appendix C2 (ESG Reporting Code)",
            "ISO 14091 (Adaptation to climate change - Vulnerability, impacts and risk assessment)",
        ]
    },
}

SCENARIO_DESCRIPTIONS = {
    "ssp126": {"label": "SSP1-2.6", "warming_2100": "+1.5°C to +1.8°C", "name": "Low Emissions / Sustainability"},
    "ssp245": {"label": "SSP2-4.5", "warming_2100": "+2.4°C to +2.7°C", "name": "Intermediate / Baseline"},
    "ssp585": {"label": "SSP5-8.5", "warming_2100": "+3.9°C to +4.4°C", "name": "Very High Emissions"},
}

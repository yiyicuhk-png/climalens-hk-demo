"""
Data Ingestion Helper for ClimaLens HK (v1.1.0).

Checks which authoritative open datasets are installed in `backend/data/`
and prints exact official URLs and preprocessing steps to build the local
Hong Kong / GBA spatial & CMIP6 data slices.

Usage:
    python backend/scripts/fetch_open_data.py
"""

from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from backend.config import DATASET_PATHS, GBA_BOUNDS


def main():
    print("=" * 72)
    print("ClimaLens HK — Authoritative Open Dataset Status Check")
    print("=" * 72)
    for key, path in DATASET_PATHS.items():
        status = "INSTALLED" if path.exists() else "MISSING"
        print(f"  [{status:9s}] {key:24s} -> {path}")

    print("\n--- How to populate 100% verified local datasets ---")
    print("1. Hong Kong 5m Digital Terrain Model (DTM):")
    print("   Portal : https://portal.csdi.gov.hk/ (Search: 'Digital Terrain Model 5m')")
    print("   Save to: backend/data/hk_csdi_dem_5m.tif")

    print("\n2. Hong Kong GEO Catalogue of Slopes:")
    print("   Portal : https://portal.csdi.gov.hk/ (Search: 'Catalogue of Slopes')")
    print("   Convert GeoJSON/Shapefile via geopandas -> backend/data/hk_geo_slopes.parquet")

    print("\n3. NASA NEX-GDDP-CMIP6 (GBA Cropped NetCDF Slice):")
    print("   AWS S3 : s3://nex-gddp-cmip6/ (public, no AWS account required with --no-sign-request)")
    print(f"   Crop to: lat [{GBA_BOUNDS['min_lat']}, {GBA_BOUNDS['max_lat']}], lon [{GBA_BOUNDS['min_lng']}, {GBA_BOUNDS['max_lng']}]")
    print("   Save to: backend/data/nex_gddp_cmip6_gba.nc")

    print("\n4. Hong Kong Observatory (HKO) Historical Extremes:")
    print("   Portal : https://data.gov.hk/en-datasets/provider/hk-hko")
    print("   Save to: backend/data/hko_historical_extremes.json")
    print("=" * 72)


if __name__ == "__main__":
    main()

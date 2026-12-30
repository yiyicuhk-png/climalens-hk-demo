"""
Hong Kong Spatial Exposure Engine (HK CSDI 5m DEM & GEO Catalogue of Slopes).

When local authoritative datasets exist in `backend/data/`:
  - `hk_csdi_dem_5m.tif`       -> sampled via `rasterio` for exact ground elevation (m HKPD)
  - `hk_geo_slopes.parquet`    -> queried via `geopandas` for nearest GEO registered slope distance (m)

When local files are NOT yet downloaded, returns `data_status="pending_local_dataset"`
so downstream audit trails never misrepresent placeholder values as verified government data.
"""

from dataclasses import dataclass
from typing import Optional

from backend.config import DATASET_PATHS


@dataclass
class SpatialExposureResult:
    elevation_m: Optional[float]
    nearest_slope_m: Optional[float]
    data_status: str  # "verified_local_dataset" | "pending_local_dataset"
    source_note: str


def query_hk_spatial_exposure(lat: float, lng: float) -> SpatialExposureResult:
    """Query ground elevation and nearest registered slope for a Hong Kong / GBA coordinate."""
    dem_path = DATASET_PATHS["hk_dem_tif"]
    slopes_path = DATASET_PATHS["hk_geo_slopes_parquet"]

    elevation_m: Optional[float] = None
    nearest_slope_m: Optional[float] = None
    verified_parts = []

    # 1. Exact DEM sampling via rasterio (if local HK CSDI GeoTIFF is present)
    if dem_path.exists():
        try:
            import rasterio
            from rasterio.warp import transform

            with rasterio.open(dem_path) as src:
                xs, ys = transform("EPSG:4326", src.crs, [lng], [lat])
                val = next(src.sample([(xs[0], ys[0])]))[0]
                if src.nodata is None or val != src.nodata:
                    elevation_m = round(float(val), 2)
                    verified_parts.append("HK LandsD CSDI 5m DTM")
        except ImportError:
            pass

    # 2. Nearest GEO man-made slope distance via geopandas (if local Parquet is present)
    if slopes_path.exists():
        try:
            import geopandas as gpd
            from shapely.geometry import Point

            gdf = gpd.read_parquet(slopes_path)
            # Project to Hong Kong 1980 Grid System (EPSG:2326) for metric distance
            pt = gpd.GeoSeries([Point(lng, lat)], crs="EPSG:4326").to_crs("EPSG:2326").iloc[0]
            if gdf.crs is None or gdf.crs.to_epsg() != 2326:
                gdf = gdf.to_crs("EPSG:2326")
            min_dist = float(gdf.geometry.distance(pt).min())
            nearest_slope_m = round(min_dist, 1)
            verified_parts.append("HK GEO Catalogue of Slopes")
        except ImportError:
            pass

    if verified_parts:
        return SpatialExposureResult(
            elevation_m=elevation_m,
            nearest_slope_m=nearest_slope_m,
            data_status="verified_local_dataset",
            source_note=", ".join(verified_parts),
        )

    return SpatialExposureResult(
        elevation_m=None,
        nearest_slope_m=None,
        data_status="pending_local_dataset",
        source_note="Local HK CSDI DEM & GEO Slope files not yet installed in backend/data/.",
    )

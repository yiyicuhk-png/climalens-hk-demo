"""
IPCC AR6 Physical Climate Risk Aggregator: Risk = f(Hazard, Exposure, Vulnerability).

Combines:
  - Climate hazard projections (NASA NEX-GDDP-CMIP6 / HKO benchmarks)
  - Hong Kong local spatial exposure (HK CSDI 5m DEM & GEO Catalogue of Slopes)
  - Financial vulnerability curves (EU JRC Asia Flood Depth-Damage Functions, Huizinga et al., 2017)
"""

from typing import List

from backend.engines.climate_cmip6 import query_climate_projection
from backend.engines.jrc_damage import JRC_CITATION, compute_jrc_flood_damage_ratio
from backend.engines.spatial_hk import query_hk_spatial_exposure
from backend.schemas import (
    AssetAssessRequest,
    AssetAssessResponse,
    AuditTrail,
    FinancialImpact,
    HazardScores,
    PhysicalMetrics,
)


def _clamp_score(val: float) -> int:
    return int(round(max(0.0, min(100.0, val))))


def assess_single_asset(req: AssetAssessRequest, api_version: str) -> AssetAssessResponse:
    climate = query_climate_projection(req.lat, req.lng, req.scenario, req.horizon_year)
    spatial = query_hk_spatial_exposure(req.lat, req.lng)

    # 1. Estimate 1-in-100-year coastal + pluvial flood depth (meters above ground)
    # Hong Kong Victoria Harbour baseline 100-yr extreme storm tide ~3.6m HKPD (HKO historical reference)
    hk_100yr_surge_hkpd_m = 3.6 + climate.projected_slr_m
    if spatial.elevation_m is not None:
        surge_depth_m = max(0.0, hk_100yr_surge_hkpd_m - spatial.elevation_m)
    else:
        # Conservative coastal-baseline assumption when DEM is not yet installed
        surge_depth_m = round(0.15 + climate.projected_slr_m * 0.85, 2)

    pluvial_depth_m = round(0.10 * (1.0 + climate.extreme_rainfall_pct_change / 100.0), 2)
    flood_depth_100yr_m = round(max(surge_depth_m, pluvial_depth_m), 2)

    # 2. Compute 5 physical hazard scores (0-100) from physical metrics
    typhoon_score = _clamp_score(climate.typhoon_intensity_index * 100)
    rainfall_score = _clamp_score(42 + climate.extreme_rainfall_pct_change * 1.65)
    surge_score = _clamp_score(20 + flood_depth_100yr_m * 62)
    heat_score = _clamp_score(30 + climate.hot_days_over_33c_delta * 0.8)

    if spatial.nearest_slope_m is not None:
        # Closer to a registered GEO slope => higher landslide exposure
        landslide_score = _clamp_score(max(10.0, 92.0 - spatial.nearest_slope_m * 0.35))
    else:
        landslide_score = _clamp_score(35 + climate.extreme_rainfall_pct_change * 0.9)

    composite = _clamp_score(
        typhoon_score * 0.26
        + rainfall_score * 0.24
        + surge_score * 0.22
        + heat_score * 0.16
        + landslide_score * 0.12
    )
    risk_tier = "high" if composite >= 70 else "moderate" if composite >= 45 else "low"

    # 3. Financial Impact via verified EU JRC Asia Flood Depth-Damage curve
    # Expected Annual Loss (EAL) = Return-period annual probability (e.g. 0.01 for 100-yr) * JRC damage + chronic uplift
    jrc_ratio = compute_jrc_flood_damage_ratio(flood_depth_100yr_m, req.asset_class)
    annualized_flood_rate = 0.015 * jrc_ratio  # Multi-return-period annualized proxy
    chronic_wind_heat_rate = (typhoon_score / 100.0) * 0.004 + (heat_score / 100.0) * 0.0025
    total_eal_rate = annualized_flood_rate + chronic_wind_heat_rate

    eal_hkd_m = round(req.asset_value_hkd_m * total_eal_rate, 3)
    loss_pct = round(total_eal_rate * 100.0, 3)

    # 4. Targeted adaptation recommendations
    recs: List[str] = []
    if surge_score >= 65 or flood_depth_100yr_m >= 0.4:
        recs.append(
            f"1-in-100-yr inundation depth estimated at {flood_depth_100yr_m}m: verify basement MEP/switchgear elevation and deploy demountable flood barriers."
        )
    if typhoon_score >= 68:
        recs.append(
            "High typhoon wind exposure: audit curtain-wall wind-load ratings and Typhoon Signal No. 8/10 Business Continuity Plans (BCP)."
        )
    if heat_score >= 60:
        recs.append(
            f"Projected +{climate.hot_days_over_33c_delta} Very Hot Days (>=33°C)/yr: evaluate AI HVAC optimization and cool-roof retrofits."
        )
    if landslide_score >= 55:
        recs.append(
            "Check Hong Kong GEO Catalogue of Slopes maintenance responsibilities and monitor wet-season slope drainage."
        )
    if not recs:
        recs.append(
            "Physical exposure remains moderate-to-low under this pathway; schedule annual re-assessment aligned with HKEX ESG reporting cycles."
        )

    datasets_used = [climate.source_note, spatial.source_note, JRC_CITATION]

    return AssetAssessResponse(
        asset_name=req.asset_name,
        lat=req.lat,
        lng=req.lng,
        asset_class=req.asset_class,
        scenario=req.scenario,
        horizon_year=req.horizon_year,
        composite_risk_score=composite,
        risk_tier=risk_tier,
        hazard_scores=HazardScores(
            typhoon_wind=typhoon_score,
            extreme_rainfall_flood=rainfall_score,
            storm_surge_slr=surge_score,
            heat_stress=heat_score,
            landslide_slope=landslide_score,
        ),
        physical_metrics=PhysicalMetrics(
            elevation_m=spatial.elevation_m,
            nearest_registered_slope_m=spatial.nearest_slope_m,
            projected_slr_m=climate.projected_slr_m,
            return_100yr_flood_depth_m=flood_depth_100yr_m,
            hot_days_over_33c_delta=climate.hot_days_over_33c_delta,
            extreme_rainfall_pct_change=climate.extreme_rainfall_pct_change,
        ),
        financial_impact=FinancialImpact(
            jrc_flood_damage_ratio=jrc_ratio,
            expected_annual_loss_hkd_m=eal_hkd_m,
            loss_pct_of_valuation=loss_pct,
            damage_curve_source=JRC_CITATION,
        ),
        adaptation_recommendations=recs,
        audit_trail=AuditTrail(
            api_version=api_version,
            climate_data_status=climate.data_status,
            spatial_data_status=spatial.data_status,
            datasets_used=datasets_used,
            methodology_note=(
                "IPCC AR6 Risk = f(Hazard, Exposure, Vulnerability); "
                "financial flood damage ratio strictly interpolated from EU JRC Asia curves (Huizinga et al., 2017)."
            ),
        ),
    )

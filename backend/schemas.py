"""
Pydantic v2 request and response schemas for ClimaLens HK API v1.1.0.
"""

from typing import List, Literal, Optional
from pydantic import BaseModel, Field

ScenarioType = Literal["ssp126", "ssp245", "ssp585"]
HorizonYear = Literal[2030, 2050, 2080]
AssetClassType = Literal["commercial", "industrial", "residential"]
DataStatusType = Literal["verified_local_dataset", "pending_local_dataset"]


class AssetAssessRequest(BaseModel):
    asset_name: str = Field(..., min_length=1, max_length=120, examples=["Central IFC District Grade-A Office"])
    lat: float = Field(..., ge=21.5, le=23.5, description="Latitude within Hong Kong / GBA bounds (21.5 - 23.5)")
    lng: float = Field(..., ge=113.0, le=115.0, description="Longitude within Hong Kong / GBA bounds (113.0 - 115.0)")
    asset_value_hkd_m: float = Field(..., gt=0, description="Book or insured valuation in HKD Millions")
    asset_class: AssetClassType = Field(default="commercial", description="Building occupancy class for JRC damage curves")
    scenario: ScenarioType = Field(default="ssp245", description="IPCC AR6 SSP scenario")
    horizon_year: HorizonYear = Field(default=2050, description="Target projection horizon year")


class BatchAssessRequest(BaseModel):
    assets: List[AssetAssessRequest] = Field(..., min_length=1, max_length=50)


class PhysicalMetrics(BaseModel):
    elevation_m: Optional[float] = Field(None, description="Ground elevation in meters (HKPD) from HK CSDI 5m DEM")
    nearest_registered_slope_m: Optional[float] = Field(None, description="Distance in meters to nearest GEO registered slope")
    projected_slr_m: float = Field(..., description="Projected relative sea-level rise (m) vs 1995-2014 baseline")
    return_100yr_flood_depth_m: float = Field(..., description="Estimated 1-in-100-year inundation depth (m) at asset ground level")
    hot_days_over_33c_delta: float = Field(..., description="Projected annual increase in Very Hot Days (>=33°C)")
    extreme_rainfall_pct_change: float = Field(..., description="Projected % change in extreme daily precipitation (Rx1day)")


class HazardScores(BaseModel):
    typhoon_wind: int = Field(..., ge=0, le=100)
    extreme_rainfall_flood: int = Field(..., ge=0, le=100)
    storm_surge_slr: int = Field(..., ge=0, le=100)
    heat_stress: int = Field(..., ge=0, le=100)
    landslide_slope: int = Field(..., ge=0, le=100)


class FinancialImpact(BaseModel):
    jrc_flood_damage_ratio: float = Field(..., ge=0, le=1, description="Damage fraction from EU JRC Asia curve (Huizinga et al., 2017)")
    expected_annual_loss_hkd_m: float = Field(..., ge=0, description="Expected Annual Loss (EAL / CVaR) in HKD Millions")
    loss_pct_of_valuation: float = Field(..., ge=0, description="EAL as percentage of asset valuation")
    damage_curve_source: str


class AuditTrail(BaseModel):
    api_version: str
    climate_data_status: DataStatusType
    spatial_data_status: DataStatusType
    datasets_used: List[str]
    methodology_note: str


class AssetAssessResponse(BaseModel):
    asset_name: str
    lat: float
    lng: float
    asset_class: AssetClassType
    scenario: ScenarioType
    horizon_year: HorizonYear
    composite_risk_score: int = Field(..., ge=0, le=100)
    risk_tier: Literal["low", "moderate", "high"]
    hazard_scores: HazardScores
    physical_metrics: PhysicalMetrics
    financial_impact: FinancialImpact
    adaptation_recommendations: List[str]
    audit_trail: AuditTrail

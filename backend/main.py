"""
ClimaLens HK — FastAPI Backend Entrypoint (v1.1.0-alpha).

Run locally:
    uvicorn backend.main:app --reload --port 8000
Interactive Swagger docs:
    http://localhost:8000/docs
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.config import DATASET_PATHS, GBA_BOUNDS, PROVENANCE_REGISTRY
from backend.engines.risk_aggregator import assess_single_asset
from backend.schemas import AssetAssessRequest, AssetAssessResponse, BatchAssessRequest

APP_VERSION = "1.1.0-alpha"

app = FastAPI(
    title="ClimaLens HK Climate Risk API",
    version=APP_VERSION,
    description=(
        "Auditable asset-level physical climate risk and financial CVaR engine "
        "for Hong Kong & the Greater Bay Area, aligned with ISSB IFRS S2 and HKEX Appendix C2."
    ),
)

# Allow local frontend & GitHub Pages origin during development/pilot
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/api/v1/health", tags=["System"])
def health_check():
    """Return service status and which local authoritative datasets are installed."""
    installed = {k: p.exists() for k, p in DATASET_PATHS.items()}
    return {
        "status": "ok",
        "version": APP_VERSION,
        "supported_bounds": GBA_BOUNDS,
        "local_datasets_present": installed,
    }


@app.get("/api/v1/provenance", tags=["Governance & Audit"])
def get_provenance():
    """Return full registry of scientific datasets, citations, and regulatory standards."""
    return {
        "version": APP_VERSION,
        "provenance": PROVENANCE_REGISTRY,
    }


@app.post("/api/v1/assess", response_model=AssetAssessResponse, tags=["Climate Risk Assessment"])
def assess_asset(payload: AssetAssessRequest):
    """Assess physical climate hazards and financial CVaR for a single asset coordinate."""
    return assess_single_asset(payload, api_version=APP_VERSION)


@app.post("/api/v1/assess/batch", tags=["Climate Risk Assessment"])
def assess_batch(payload: BatchAssessRequest):
    """Batch assess up to 50 Hong Kong / GBA assets in a single portfolio request."""
    results = [assess_single_asset(item, api_version=APP_VERSION) for item in payload.assets]
    total_val = sum(a.asset_value_hkd_m for a in payload.assets)
    total_eal = round(sum(r.financial_impact.expected_annual_loss_hkd_m for r in results), 2)
    return {
        "portfolio_count": len(results),
        "total_valuation_hkd_m": round(total_val, 2),
        "total_expected_annual_loss_hkd_m": total_eal,
        "portfolio_loss_pct": round((total_eal / total_val) * 100, 3) if total_val else 0.0,
        "results": results,
    }

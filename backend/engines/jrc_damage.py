"""
EU Joint Research Centre (JRC) Global Flood Depth-Damage Functions — Asia Region.

Source:
    Huizinga, J., de Moel, H., & Szewczyk, W. (2017).
    Global flood depth-damage functions: Methodology and the database with guidelines.
    EUR 28552 EN, Publications Office of the European Union.
    doi:10.2760/16510

These normalized damage factors (0.0 to 1.0) map flood water depth (meters)
at the building ground floor to structural + content damage ratio for Asia.
"""

from typing import Dict, List, Tuple

# (inundation_depth_meters, damage_factor_0_to_1) — Asia regional curves (Huizinga et al., 2017)
JRC_ASIA_CURVES: Dict[str, List[Tuple[float, float]]] = {
    "commercial": [
        (0.0, 0.00),
        (0.5, 0.38),
        (1.0, 0.54),
        (1.5, 0.66),
        (2.0, 0.76),
        (3.0, 0.88),
        (4.0, 0.94),
        (5.0, 0.98),
        (6.0, 1.00),
    ],
    "industrial": [
        (0.0, 0.00),
        (0.5, 0.28),
        (1.0, 0.48),
        (1.5, 0.63),
        (2.0, 0.72),
        (3.0, 0.86),
        (4.0, 0.91),
        (5.0, 0.96),
        (6.0, 1.00),
    ],
    "residential": [
        (0.0, 0.00),
        (0.5, 0.33),
        (1.0, 0.49),
        (1.5, 0.62),
        (2.0, 0.72),
        (3.0, 0.87),
        (4.0, 0.93),
        (5.0, 0.98),
        (6.0, 1.00),
    ],
}

JRC_CITATION = "EU JRC Global Flood Depth-Damage Functions (Asia, Huizinga et al., 2017, doi:10.2760/16510)"


def compute_jrc_flood_damage_ratio(depth_m: float, asset_class: str = "commercial") -> float:
    """
    Piecewise-linear interpolation on the EU JRC Asia flood depth-damage curve.

    Args:
        depth_m: Flood inundation depth above ground level in meters.
        asset_class: One of 'commercial', 'industrial', 'residential'.

    Returns:
        Damage ratio in [0.0, 1.0].
    """
    if depth_m <= 0.0:
        return 0.0

    curve = JRC_ASIA_CURVES.get(asset_class, JRC_ASIA_CURVES["commercial"])
    if depth_m >= curve[-1][0]:
        return curve[-1][1]

    for i in range(len(curve) - 1):
        d0, r0 = curve[i]
        d1, r1 = curve[i + 1]
        if d0 <= depth_m <= d1:
            t = (depth_m - d0) / (d1 - d0)
            return round(r0 + t * (r1 - r0), 4)

    return 0.0

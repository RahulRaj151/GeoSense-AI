from fastapi import APIRouter
from typing import List
from pydantic import BaseModel

router = APIRouter(
  prefix="/recommendations",
  tags=["recommendations"]
)

class RecommendationResponse(BaseModel):
  id: str
  policy_key: str
  title: str
  description: str
  driver_source: str
  aqi_reduction: int
  cost_daily: str
  carbon_reduction_daily: str
  priority_score: int
  impact_level: str

@router.get("/optimized/{city_name}", response_model=List[RecommendationResponse])
def get_optimized_recommendations(city_name: str):
  return [
    RecommendationResponse(
      id="rec-1",
      policy_key="stopConstruction",
      title="Pause high-emission construction excavations",
      description="Issue temporary stop-work orders on major excavation zones (Sites 12, 14, and 18).",
      driver_source="Construction Dust (42%)",
      aqi_reduction=-45,
      cost_daily="4.5M INR",
      carbon_reduction_daily="8.4 Tons CO2eq",
      priority_score=96,
      impact_level="Critical"
    ),
    RecommendationResponse(
      id="rec-2",
      policy_key="closeIndustries",
      title="Halt stack operations in Mayapuri cluster",
      description="Shutdown heavy smelting and recycling stack operations temporarily to arrest SO2 plumes.",
      driver_source="Industrial Emissions (15%)",
      aqi_reduction=-38,
      cost_daily="12.0M INR",
      carbon_reduction_daily="24.5 Tons CO2eq",
      priority_score=89,
      impact_level="High"
    ),
    RecommendationResponse(
      id="rec-3",
      policy_key="banDieselTrucks",
      title="Divert heavy freight diesel corridors",
      description="Divert diesel transport freights away from main city center routes between 8 AM and 10 PM.",
      driver_source="Vehicular Traffic (28%)",
      aqi_reduction=-32,
      cost_daily="1.8M INR",
      carbon_reduction_daily="18.2 Tons CO2eq",
      priority_score=84,
      impact_level="High"
    ),
    RecommendationResponse(
      id="rec-4",
      policy_key="increaseEvBuses",
      title="Inject feeder electric buses in congested corridors",
      description="Deploy additional EV commuter buses to reduce single-occupancy motorcycle volumes.",
      driver_source="Vehicular Traffic (28%)",
      aqi_reduction=-15,
      cost_daily="0.8M INR",
      carbon_reduction_daily="5.2 Tons CO2eq",
      priority_score=78,
      impact_level="Medium"
    )
  ]

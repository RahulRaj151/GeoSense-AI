from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from pydantic import BaseModel

router = APIRouter(
  prefix="/forecasting",
  tags=["forecasting"]
)

class ForecastItem(BaseModel):
  timeframe: str
  aqi: int
  min_aqi: int
  max_aqi: int
  expected_weather: str
  expected_traffic: str
  explanation: str

@router.get("/projections/{city_name}", response_model=List[ForecastItem])
def get_projections(city_name: str):
  city_clean = city_name.lower().strip()
  
  # Standard baseline base values
  base_aqi = 100
  if city_clean == "delhi":
    base_aqi = 312
  elif city_clean == "mumbai":
    base_aqi = 135
  elif city_clean == "bengaluru":
    base_aqi = 94

  # Build 6h, 12h, 24h, 48h, 72h projections
  return [
    ForecastItem(
      timeframe="Current",
      aqi=base_aqi,
      min_aqi=max(35, base_aqi - 5),
      max_aqi=base_aqi + 5,
      expected_weather="Windy",
      expected_traffic="Moderate",
      explanation="Baseline sensor calibration."
    ),
    ForecastItem(
      timeframe="6 Hours",
      aqi=int(base_aqi * 1.05),
      min_aqi=int(base_aqi * 0.98),
      max_aqi=int(base_aqi * 1.12),
      expected_weather="Cooling",
      expected_traffic="Rush Hour Peak",
      explanation="Evening boundary layer cooling trapping local vehicular emission plumes."
    ),
    ForecastItem(
      timeframe="12 Hours",
      aqi=int(base_aqi * 0.92),
      min_aqi=int(base_aqi * 0.82),
      max_aqi=int(base_aqi * 1.02),
      expected_weather="High Wind Speed",
      expected_traffic="Heavy Commercial Freight",
      explanation="Freight lane congestion countered by increased wind velocity dispersion."
    ),
    ForecastItem(
      timeframe="24 Hours",
      aqi=int(base_aqi * 0.85),
      min_aqi=int(base_aqi * 0.72),
      max_aqi=int(base_aqi * 0.98),
      expected_weather="Dry Clear Sky",
      expected_traffic="Standard",
      explanation="Improved horizontal mixing and solar radiation dispersing particulate clouds."
    ),
    ForecastItem(
      timeframe="48 Hours",
      aqi=int(base_aqi * 0.78),
      min_aqi=int(base_aqi * 0.62),
      max_aqi=int(base_aqi * 0.94),
      expected_weather="Scattered Showers",
      expected_traffic="Standard",
      explanation="Precipitation-induced wet deposition scavenging suspended PM10/PM2.5."
    ),
    ForecastItem(
      timeframe="72 Hours",
      aqi=int(base_aqi * 0.74),
      min_aqi=int(base_aqi * 0.55),
      max_aqi=int(base_aqi * 0.92),
      expected_weather="Steady Wind Flow",
      expected_traffic="Reduced Weekend Load",
      explanation="Low weekend road traffic volume combined with steady regional ventilation."
    )
  ]

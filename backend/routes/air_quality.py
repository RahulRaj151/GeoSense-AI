from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from pydantic import BaseModel

from backend.database import get_db
from backend.models.record import AQIRecord, SourceAttribution
from backend.models.inspection import EnforcementAlert

router = APIRouter(
  prefix="/air-quality",
  tags=["air-quality"]
)

class TelemetryResponse(BaseModel):
  city: str
  aqi: int
  pm25: float
  pm10: float
  co: float
  so2: float
  no2: float
  o3: float
  temp: float
  humidity: float
  wind_speed: float
  wind_dir: float

class ApportionmentResponse(BaseModel):
  construction: float
  traffic: float
  industrial: float
  garbage: float
  natural: float
  confidence: float
  reasoning: str

# Seed dictionary containing base telemetry metrics
MOCK_CITY_TELEMETRY: Dict[str, Dict[str, Any]] = {
  "delhi": {
    "aqi": 312, "pm25": 245, "pm10": 380, "co": 2.8, "so2": 18, "no2": 68, "o3": 45,
    "temp": 31.0, "humidity": 72.0, "wind_speed": 8.0, "wind_dir": 290.0,
    "attribution": {"construction": 42.0, "traffic": 28.0, "industrial": 15.0, "garbage": 9.0, "natural": 6.0, "confidence": 94.0, "reasoning": "High construction dust and freight traffic entrapment."}
  },
  "mumbai": {
    "aqi": 135, "pm25": 78, "pm10": 145, "co": 1.2, "so2": 12, "no2": 34, "o3": 31,
    "temp": 29.0, "humidity": 88.0, "wind_speed": 14.0, "wind_dir": 230.0,
    "attribution": {"construction": 35.0, "traffic": 30.0, "industrial": 20.0, "garbage": 5.0, "natural": 10.0, "confidence": 88.0, "reasoning": "Refined stacks and highway emissions under marine dispersal."}
  },
  "bengaluru": {
    "aqi": 94, "pm25": 42, "pm10": 88, "co": 0.9, "so2": 8, "no2": 24, "o3": 28,
    "temp": 24.0, "humidity": 65.0, "wind_speed": 12.0, "wind_dir": 90.0,
    "attribution": {"construction": 38.0, "traffic": 40.0, "industrial": 8.0, "garbage": 4.0, "natural": 10.0, "confidence": 89.0, "reasoning": "High traffic road load in Dwarka and ORR sectors."}
  }
}

@router.get("/telemetry/{city_name}", response_model=TelemetryResponse)
def get_telemetry(city_name: str, db: Session = Depends(get_db)):
  city_clean = city_name.lower().strip()
  
  # Attempt to read latest record from the database
  latest_record = db.query(AQIRecord).filter(AQIRecord.city == city_name).order_by(AQIRecord.timestamp.desc()).first()
  
  if latest_record:
    return TelemetryResponse(
      city=latest_record.city,
      aqi=latest_record.aqi,
      pm25=latest_record.pm25,
      pm10=latest_record.pm10,
      co=latest_record.co,
      so2=latest_record.so2,
      no2=latest_record.no2,
      o3=latest_record.o3,
      temp=latest_record.temperature,
      humidity=latest_record.humidity,
      wind_speed=latest_record.wind_speed,
      wind_dir=latest_record.wind_dir
    )
  
  # Fallback to mock dictionary seeds
  if city_clean in MOCK_CITY_TELEMETRY:
    data = MOCK_CITY_TELEMETRY[city_clean]
    return TelemetryResponse(
      city=city_name,
      aqi=data["aqi"],
      pm25=data["pm25"],
      pm10=data["pm10"],
      co=data["co"],
      so2=data["so2"],
      no2=data["no2"],
      o3=data["o3"],
      temp=data["temp"],
      humidity=data["humidity"],
      wind_speed=data["wind_speed"],
      wind_dir=data["wind_dir"]
    )
  
  raise HTTPException(status_code=404, detail=f"City {city_name} telemetry profile not found")


@router.get("/source-apportionment/{city_name}", response_model=ApportionmentResponse)
def get_source_apportionment(city_name: str, db: Session = Depends(get_db)):
  city_clean = city_name.lower().strip()

  latest_record = db.query(AQIRecord).filter(AQIRecord.city == city_name).order_by(AQIRecord.timestamp.desc()).first()
  if latest_record and latest_record.source_attribution:
    sa = latest_record.source_attribution
    return ApportionmentResponse(
      construction=sa.construction_pct,
      traffic=sa.traffic_pct,
      industrial=sa.industrial_pct,
      garbage=sa.garbage_pct,
      natural=sa.natural_pct,
      confidence=sa.confidence_score,
      reasoning=sa.reasoning or "Telemetry analyzed."
    )

  if city_clean in MOCK_CITY_TELEMETRY:
    attr = MOCK_CITY_TELEMETRY[city_clean]["attribution"]
    return ApportionmentResponse(
      construction=attr["construction"],
      traffic=attr["traffic"],
      industrial=attr["industrial"],
      garbage=attr["garbage"],
      natural=attr["natural"],
      confidence=attr["confidence"],
      reasoning=attr["reasoning"]
    )

  raise HTTPException(status_code=404, detail="Source apportionment details unavailable")


@router.get("/inspections", response_model=List[Dict[str, Any]])
def get_active_inspections(db: Session = Depends(get_db)):
  alerts = db.query(EnforcementAlert).filter(EnforcementAlert.status == "Pending").order_by(EnforcementAlert.priority_score.desc()).all()
  
  return [
    {
      "id": a.id,
      "name": a.name,
      "type": a.type,
      "lat": a.lat,
      "lng": a.lng,
      "priorityScore": a.priority_score,
      "reason": a.reason,
      "permitStatus": a.permit_status,
      "evidence": {
        "photoUrl": a.photo_url,
        "satelliteLog": a.satellite_log,
        "historicalViolations": a.violations_count
      }
    } for a in alerts
  ]

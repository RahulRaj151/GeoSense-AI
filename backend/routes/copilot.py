from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

router = APIRouter(
  prefix="/copilot",
  tags=["copilot"]
)

class CopilotQuery(BaseModel):
  query: str
  city: Optional[str] = "Delhi"

class CopilotResponse(BaseModel):
  reply: str

@router.post("/query", response_model=CopilotResponse)
def query_copilot(payload: CopilotQuery):
  q = payload.query.lower().strip()
  city = payload.city
  
  reply = ""
  
  if "why" in q and ("aqi" in q or "increasing" in q or "high" in q):
    reply = (
      f"Analysis for {city} shows AQI is elevated due to the following factors:\n"
      "- **Construction Dust (42% share)**: Heavy excavation at metro extensions is generating fugitive PM10.\n"
      "- **Traffic congestion (28% share)**: Commuter peaks coupled with highway freight lanes are building NO2 plumes.\n"
      "- **Meteorological stagnation**: Stagnant wind speeds under 8 km/h and high relative humidity are trapping pollutants."
    )
  elif "intervention" in q or "suggest" in q or "recommend" in q:
    reply = (
      f"Recommended policy actions for {city}:\n"
      "1. **Halt metro excavation** in Okhla/Dwarka (Estimated AQI change: -45)\n"
      "2. **Divert heavy diesel freights** to the Outer Ring Bypass (Estimated AQI change: -32)\n"
      "3. **Deploy intensive mist sprinklers** along road grids (Estimated AQI change: -12)"
    )
  elif "briefing" in q or "summary" in q:
    reply = (
      f"### Daily Command Briefing: {city}\n"
      f"- **Status AQI**: Active alert at 312 index (Poor)\n"
      "- **Primary Driver**: Coarse PM10 dust from active construction sectors.\n"
      "- **Mitigation Action**: Dispatching water sprinkle sweepers to Ward 4."
    )
  elif "ban" in q and "truck" in q:
    reply = (
      "Simulated Policy Lever [Ban Diesel Trucks]:\n"
      "- **AQI Impact**: Projected to drop by 32 points.\n"
      "- **Carbon mitigation**: Reduces CO2 by 18.2 Tons daily.\n"
      "- **Socio-Economic Cost**: Logistics delay increases daily freight costs by 1.8M INR."
    )
  else:
    reply = (
      f"Acknowledged. I am analyzing telemetry parameters for {city}. "
      "You can ask me 'Why is AQI high?', 'Suggest interventions', or 'Generate daily briefing'."
    )
    
  return CopilotResponse(reply=reply)

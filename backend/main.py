from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import engine, Base, SessionLocal
from backend.models import User, EnforcementAlert, AQIRecord, SourceAttribution
from backend.routes import auth, air_quality, forecasting, recommendations, copilot
from passlib.context import CryptContext
import uvicorn

app = FastAPI(
  title="GeoSense AI - Decision Intelligence API",
  description="API operating center for urban air pollution forecasting and enforcement dispatching.",
  version="1.0.0"
)

# Configure CORS to allow Vite frontend connection
app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"], # In production, restrict to frontend domain
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

# Register route modules
app.include_router(auth.router, prefix="/api")
app.include_router(air_quality.router, prefix="/api")
app.include_router(forecasting.router, prefix="/api")
app.include_router(recommendations.router, prefix="/api")
app.include_router(copilot.router, prefix="/api")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Seeding script for SQLite/PostgreSQL
@app.on_event("startup")
def startup_db_seed():
  Base.metadata.create_all(bind=engine)
  db = SessionLocal()
  try:
    # 1. Seed Admin User
    admin_exists = db.query(User).filter(User.username == "admin").first()
    if not admin_exists:
      hashed_pwd = pwd_context.hash("password123")
      admin_user = User(
        username="admin",
        email="admin@geosense.gov",
        hashed_password=hashed_pwd,
        role="Admin"
      )
      db.add(admin_user)

    # 2. Seed Enforcement Alerts (Construction / Industrial Sites)
    alert_exists = db.query(EnforcementAlert).first()
    if not alert_exists:
      db.add_all([
        EnforcementAlert(
          name="Metro Phase IV Site 12",
          type="Construction",
          lat=28.6250,
          lng=77.2150,
          priority_score=94.0,
          reason="High PM10 spikes (380 ug/m3). Active digging without dust screening.",
          status="Pending",
          permit_status="Active",
          violations_count=2,
          photo_url="/assets/images/construction_dust.jpg",
          satellite_log="Sentinel-5P Albedo Index threshold exceeded."
        ),
        EnforcementAlert(
          name="Commercial Complex Sec 21",
          type="Construction",
          lat=28.5850,
          lng=77.1850,
          priority_score=85.0,
          reason="Operating with EXPIRED emission permit. Minor dust suppression.",
          status="Pending",
          permit_status="Expired",
          violations_count=4,
          photo_url="/assets/images/construction_dust.jpg",
          satellite_log="Albedo anomaly detected at coord 28.5850, 77.1850"
        ),
        EnforcementAlert(
          name="Okhla Industrial Area Ph III",
          type="Industrial",
          lat=28.5350,
          lng=77.2750,
          priority_score=90.0,
          reason="SO2 stack plume reading 32 ppb. Suspicion of filtration failure.",
          status="Pending",
          permit_status="Active",
          violations_count=2,
          photo_url="/assets/images/factory_smoke.jpg",
          satellite_log="Sentinel-5P SO2 column density plume alert."
        ),
        EnforcementAlert(
          name="Landfill Site Ghazipur",
          type="Hotspot",
          lat=28.6230,
          lng=77.3270,
          priority_score=92.0,
          reason="NASA FIRMS Thermal anomaly detected. Active open biomass burning.",
          status="Pending",
          permit_status="N/A",
          violations_count=1,
          photo_url="/assets/images/stubble_burning.jpg",
          satellite_log="MODIS thermal anomaly alert at coordinate 28.6230, 77.3270"
        )
      ])

    # 3. Seed AQI records
    record_exists = db.query(AQIRecord).first()
    if not record_exists:
      # Delhi Record
      delhi_record = AQIRecord(
        city="Delhi",
        aqi=312,
        pm25=245.0,
        pm10=380.0,
        co=2.8,
        so2=18.0,
        no2=68.0,
        o3=45.0,
        temperature=31.0,
        humidity=72.0,
        wind_speed=8.0,
        wind_dir=290.0,
        rainfall=0.0,
        pressure=1008.0
      )
      db.add(delhi_record)
      db.flush() # Flushes to get ID

      delhi_attr = SourceAttribution(
        record_id=delhi_record.id,
        construction_pct=42.0,
        traffic_pct=28.0,
        industrial_pct=15.0,
        garbage_pct=9.0,
        natural_pct=6.0,
        confidence_score=94.0,
        reasoning="High local construction works, combined with regional stubble fires."
      )
      db.add(delhi_attr)

    db.commit()
  except Exception as e:
    db.rollback()
    print(f"Error seeding database: {e}")
  finally:
    db.close()

if __name__ == "__main__":
  uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)

from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from backend.database import Base
import datetime

class AQIRecord(Base):
  __tablename__ = "aqi_records"

  id = Column(Integer, primary_key=True, index=True)
  city = Column(String, index=True, nullable=False)
  timestamp = Column(DateTime, default=datetime.datetime.utcnow, index=True)
  aqi = Column(Integer, nullable=False)
  
  # Chemical composition
  pm25 = Column(Float, nullable=True)
  pm10 = Column(Float, nullable=True)
  co = Column(Float, nullable=True)
  so2 = Column(Float, nullable=True)
  no2 = Column(Float, nullable=True)
  o3 = Column(Float, nullable=True)

  # Meteorology
  temperature = Column(Float, nullable=True)
  humidity = Column(Float, nullable=True)
  wind_speed = Column(Float, nullable=True)
  wind_dir = Column(Float, nullable=True)
  rainfall = Column(Float, nullable=True)
  pressure = Column(Float, nullable=True)

  source_attribution = relationship("SourceAttribution", uselist=False, back_populates="aqi_record")


class SourceAttribution(Base):
  __tablename__ = "source_attributions"

  id = Column(Integer, primary_key=True, index=True)
  record_id = Column(Integer, ForeignKey("aqi_records.id"), unique=True)
  construction_pct = Column(Float, nullable=False)
  traffic_pct = Column(Float, nullable=False)
  industrial_pct = Column(Float, nullable=False)
  garbage_pct = Column(Float, nullable=False)
  natural_pct = Column(Float, nullable=False)
  
  confidence_score = Column(Float, default=90.0)
  reasoning = Column(String, nullable=True)

  aqi_record = relationship("AQIRecord", back_populates="source_attribution")

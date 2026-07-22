from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean
from backend.database import Base
import datetime

class EnforcementAlert(Base):
  __tablename__ = "enforcement_alerts"

  id = Column(Integer, primary_key=True, index=True)
  name = Column(String, nullable=False)
  type = Column(String, nullable=False) # Construction, Industrial, Hotspot
  
  # Coordinates as standard floats for universal SQLite/PostgreSQL cross-compatibility
  lat = Column(Float, nullable=False)
  lng = Column(Float, nullable=False)
  
  priority_score = Column(Float, nullable=False)
  reason = Column(String, nullable=False)
  status = Column(String, default="Pending") # Pending, Dispatched, Resolved
  permit_status = Column(String, default="Active")
  
  # Evidence Package
  photo_url = Column(String, nullable=True)
  satellite_log = Column(String, nullable=True)
  violations_count = Column(Integer, default=0)
  
  created_at = Column(DateTime, default=datetime.datetime.utcnow)
  resolved_at = Column(DateTime, nullable=True)

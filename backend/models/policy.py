from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from backend.database import Base
import datetime

class PolicyLever(Base):
  __tablename__ = "policy_levers"

  id = Column(Integer, primary_key=True, index=True)
  key = Column(String, unique=True, index=True, nullable=False)
  title = Column(String, nullable=False)
  description = Column(String, nullable=True)
  cost_daily = Column(Float, nullable=False) # In millions INR
  aqi_mitigation = Column(Float, nullable=False) # In points index drop


class SimulatedScenario(Base):
  __tablename__ = "simulated_scenarios"

  id = Column(Integer, primary_key=True, index=True)
  name = Column(String, nullable=False)
  timestamp = Column(DateTime, default=datetime.datetime.utcnow)
  created_by_user_id = Column(Integer, nullable=True)
  
  # List of policy keys that were active in this simulation run
  active_levers = Column(JSON, nullable=False)
  
  # Projected impacts saved
  projected_aqi = Column(Integer, nullable=False)
  hospital_reduction_pct = Column(Float, nullable=True)
  net_economic_cost = Column(Float, nullable=True)
  citizen_satisfaction_pct = Column(Float, nullable=True)

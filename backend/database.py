from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from backend.config import settings

# Determine if connecting to SQLite fallback
is_sqlite = settings.DATABASE_URL.startswith("sqlite")

connect_args = {}
if is_sqlite:
  connect_args = {"check_same_thread": False}

# Initialize engine
engine = create_engine(
  settings.DATABASE_URL,
  connect_args=connect_args
)

SessionLocal = sessionmaker(
  autocommit=False,
  autoflush=False,
  bind=engine
)

Base = declarative_base()

# Dependency injection for endpoints
def get_db():
  db = SessionLocal()
  try:
    yield db
  finally:
    db.close()

import os

class Settings:
  PROJECT_NAME: str = "GeoSense AI API"
  VERSION: str = "1.0.0"
  
  # Security configuration
  SECRET_KEY: str = os.getenv("SECRET_KEY", "09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7")
  ALGORITHM: str = "HS256"
  ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440 # 24 hours

  # Database settings (Fallback to local SQLite if PostgreSQL is absent)
  POSTGRES_USER: str = os.getenv("POSTGRES_USER", "postgres")
  POSTGRES_PASSWORD: str = os.getenv("POSTGRES_PASSWORD", "postgres")
  POSTGRES_SERVER: str = os.getenv("POSTGRES_SERVER", "")
  POSTGRES_PORT: str = os.getenv("POSTGRES_PORT", "5432")
  POSTGRES_DB: str = os.getenv("POSTGRES_DB", "geosense")

  @property
  def DATABASE_URL(self) -> str:
    custom_url = os.getenv("DATABASE_URL")
    if custom_url:
      return custom_url
    
    # Check if PostgreSQL configs are provided
    if self.POSTGRES_SERVER:
      return f"postgresql://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_SERVER}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
    
    # Fallback to local developer SQLite file
    return "sqlite:///./geosense.db"

  # API Keys & Third-Party Integrations
  OPENAQ_API_KEY: str = os.getenv("OPENAQ_API_KEY", "mock_openaq_key")
  OPENWEATHER_API_KEY: str = os.getenv("OPENWEATHER_API_KEY", "mock_openweather_key")
  NASA_FIRMS_API_KEY: str = os.getenv("NASA_FIRMS_API_KEY", "mock_nasa_firms_key")
  OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "mock_openai_key")

settings = Settings()

-- ==========================================
-- GEOSENSE AI DATABASE SCHEMA (POSTGRESQL + PostGIS)
-- Production Spatial DDL and Query Indexes
-- ==========================================

-- Enable PostGIS extension for Geospatial processing
CREATE EXTENSION IF NOT EXISTS postgis;

-- 1. User accounts and RBAC configuration
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'Citizen', -- 'Admin', 'Citizen', 'Government'
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Air quality and chemical telemetry records
CREATE TABLE aqi_records (
    id SERIAL PRIMARY KEY,
    city VARCHAR(100) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    aqi INT NOT NULL,
    pm25 FLOAT,
    pm10 FLOAT,
    co FLOAT,
    so2 FLOAT,
    no2 FLOAT,
    o3 FLOAT,
    temperature FLOAT,
    humidity FLOAT,
    wind_speed FLOAT,
    wind_dir FLOAT,
    rainfall FLOAT,
    pressure FLOAT
);

-- Index telemetry by city and timestamp for fast diagnostic ranges
CREATE INDEX idx_aqi_city_timestamp ON aqi_records (city, timestamp DESC);

-- 3. AI Source apportionment attribution tables
CREATE TABLE source_attributions (
    id SERIAL PRIMARY KEY,
    record_id INT UNIQUE REFERENCES aqi_records(id) ON DELETE CASCADE,
    construction_pct FLOAT NOT NULL,
    traffic_pct FLOAT NOT NULL,
    industrial_pct FLOAT NOT NULL,
    garbage_pct FLOAT NOT NULL,
    natural_pct FLOAT NOT NULL,
    confidence_score FLOAT DEFAULT 90.0,
    reasoning TEXT
);

-- 4. Policy levers catalog and impact projections
CREATE TABLE policy_levers (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    cost_daily FLOAT NOT NULL, -- Millions INR
    aqi_mitigation FLOAT NOT NULL -- Projected AQI points drop
);

-- 5. Saved simulation scenarios
CREATE TABLE simulated_scenarios (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT REFERENCES users(id),
    active_levers JSONB NOT NULL, -- List of keys active
    projected_aqi INT NOT NULL,
    hospital_reduction_pct FLOAT,
    net_economic_cost FLOAT,
    citizen_satisfaction_pct FLOAT
);

-- 6. Enforcement alerts queue with PostGIS geometry points
CREATE TABLE enforcement_alerts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL, -- 'Construction', 'Industrial', 'Hotspot'
    
    -- Coordinates as PostGIS Spatial Point (srid 4326 for WGS 84 GPS coordinates)
    geom GEOMETRY(Point, 4326),
    
    priority_score FLOAT NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending', -- 'Pending', 'Dispatched', 'Resolved'
    permit_status VARCHAR(50) DEFAULT 'Active',
    
    -- Evidence Package
    photo_url VARCHAR(512),
    satellite_log TEXT,
    violations_count INT DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);

-- Add spatial index to map markers for rapid spatial querying (GIST index)
CREATE INDEX idx_enforcement_alerts_geom ON enforcement_alerts USING GIST(geom);


-- ==========================================
-- PRODUCTION GIS SPATIAL QUERIES EXAMPLES
-- ==========================================

-- Query 1: Find all active construction sites within 500 meters of a School
-- SELECT s.name AS school_name, c.name AS construction_site, ST_Distance(s.geom::geography, c.geom::geography) AS distance_meters
-- FROM institutions s, enforcement_alerts c
-- WHERE s.type = 'School' AND c.type = 'Construction' AND c.status = 'Pending'
-- AND ST_DWithin(s.geom::geography, c.geom::geography, 500);

-- Query 2: Apportion ward-level population density affected by high SO2 plumes (containment)
-- SELECT w.name AS ward_name, w.population_density, c.name AS factory_name
-- FROM wards w, enforcement_alerts c
-- WHERE c.type = 'Industrial' AND c.priority_score > 80
-- AND ST_Contains(w.geom, c.geom);

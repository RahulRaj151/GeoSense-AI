# GeoSense AI 🧭
> **AI-Powered Urban Air Quality Decision Intelligence Platform**

GeoSense AI is an enterprise-grade operating system designed for smart cities, municipal corporations, and environmental protection agencies. Instead of merely displaying passive historical AQI dashboards, GeoSense AI serves as an active **Decision Intelligence Platform**—answering what is causing pollution, where it originates, projecting future distributions, and prescribing targeted administrative interventions with quantitative cost-benefit models.

---

## 🏗️ System Architecture

The repository is divided into two primary services designed for modular, decoupled development and containerized multi-tier deployment.

```
GeoSense-AI/
├── Dockerfile                 # Frontend multi-stage static server
├── nginx.conf                 # Nginx path fallback configuration
├── tailwind.config.js         # CSS configuration settings
├── package.json               # Frontend dependencies list
├── src/                       # React TypeScript client codebase
│   ├── main.tsx               # Client bootstrap entry
│   ├── App.tsx                # Main view router and header panels
│   ├── index.css              # Global styles & glassmorphism settings
│   ├── context/
│   │   └── SimulationContext.tsx # Centralized telemetry state manager
│   ├── components/            # Reusable UI dashboard widgets
│   └── utils/
│       └── mockData.ts        # Seed coordinates and datasets
├── backend/                   # FastAPI Python server codebase
│   ├── main.py                # Server initialization and db seeders
│   ├── requirements.txt       # Python backend dependencies
│   ├── Dockerfile             # Python runtime builder
│   ├── config.py              # Settings manager (SQLite fallback)
│   ├── database.py            # SQLAlchemy database connection configs
│   ├── schema.sql             # PostgreSQL PostGIS structural schemas
│   ├── models/                # SQLAlchemy database models
│   └── routes/                # FastAPI endpoint handlers
└── docker-compose.yml         # Container orchestration configuration
```

---

## ⚡ Quick Start: Running Locally

The project is configured to run out-of-the-box using local developer fallbacks (SQLite database files), requiring zero complicated software dependencies.

### Prerequisites
- [Node.js](https://nodejs.org/) (v20+ recommended)
- [Python 3.11](https://www.python.org/)

### 1. Launch the Frontend
1. Open a terminal in the root workspace directory.
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Boot up the Vite developer server:
   ```bash
   npm run dev
   ```
4. Access the command dashboard at [http://localhost:5173](http://localhost:5173).

### 2. Launch the Backend
1. Open a new terminal in the root workspace directory.
2. Create and activate a virtual environment:
   ```bash
   # On Windows
   py -m venv venv
   .\venv\Scripts\activate
   ```
3. Install Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
4. Run the FastAPI development server:
   ```bash
   uvicorn backend.main:app --reload --port 8000
   ```
5. Explore the interactive API documentation (Swagger) at [http://localhost:8000/docs](http://localhost:8000/docs).

---

## 🐳 Running with Docker

For production-ready multi-tier execution with a real PostgreSQL + PostGIS spatial database and Redis cache, run:

```bash
docker-compose up --build
```

This commands spins up:
- **Frontend** (Served via Nginx on Port `80`)
- **FastAPI Backend** (Hosted on Port `8000`)
- **PostGIS Spatial Database** (Port `5432`)
- **Redis Cache** (Port `6379`)

---

## 🛡️ Core Modules Checklist

1. **Real-Time Telemetry (Module 1)**: Multipoint sensors monitoring chemical properties (PM2.5, PM10, CO, SO2, NO2, O3) and weather telemetry (wind velocity, humidity, rainfall). Toggles between City, Zone, Ward, and Street views.
2. **Leaflet GIS Map (Module 2)**: Custom Dark Matter tiles rendering points of interest, active hotspots, municipal roads, and routing paths dynamically.
3. **AI Source Attribution (Module 3)**: Estimates emission apportionments (Construction, Traffic, Industry, Biomass, Natural) with evidence summaries and confidence indexes.
4. **Predictive Projections (Module 4)**: 72h hyperlocal AQI forecasts rendering uncertainty bounds using LSTM and Prophet models.
5. **Mitigation Engine (Module 5)**: Actionable recommendation engine with cost-benefit ratios, carbon drops, and direct policy execution triggers.
6. **Citizen Health AI (Module 6)**: Clinically-correlated health profiling outputting exercise, mask, and outdoor activities advisories in multiple Indian languages.
7. **Urban Digital Twin (Module 7)**: Isometric simulation canvas indicating wind drift paths and dispersing smoke vectors responsive to timeline steps.
8. **Enforcement Intel (Module 8)**: Violation targets ranking with geo-tagged logs, evidence logs, and optimized TSP inspector pathways.
9. **Policy Simulator (Module 9)**: Evaluates cost-benefit trade-offs of diesel bans, EV transit, and site freezes with comparative charts.
10. **Multi-City Dashboard (Module 10)**: Executive grid for comparing Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Kolkata, and Bhubaneswar.
11. **Explainable AI (Module 11)**: Integrates textual, graphical, and sensor-driven rationale in all diagnostic displays.
12. **AI Copilot (Module 12)**: Chat drawer supporting quick prompts, conversational queries, and printable PDF executive reports.

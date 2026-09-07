# ARCTOS — Polar Energy Management System (P-EMS)

> **Mission-Critical Polar Microgrid Monitoring & Automated Load Shedding Orchestrator**  
> Supporting India\'s Antarctic Research Stations: **Bharati Station** (Larsemann Hills) & **Maitri Station** (Schirmacher Oasis) — National Centre for Polar and Ocean Research (NCAOR / MoES).

---

## ❄️ Design Philosophy & Polar Atmosphere

ARCTOS is crafted with the rigor, typography, and micro-interaction polish of high-end engineering products (such as Vercel, Linear, and Stripe). It deliberately rejects generic "AI hackathon" tropes (no default purple/violet gradients, no glowing neon on pure black, and no washed-out glassmorphism cards).

- **Original Polar Color System**:
  - **Glacial Light Mode**: Soft off-white glacier base (`#F5F8FA`), deep slate-navy typography (`#142330`), and a single restrained cyan-teal accent (`#0E8388`).
  - **Polar Dark Mode**: Arctic midnight navy/graphite (`#091017`), dark card surfaces (`#131E2A`), soft off-white text (`#E6F0F6`), and high-contrast cyan-teal (`#1EADC1`).
  - **Strict Legibility Surface Rule**: KPI metric cards, charts, tables, and sensor panels sit on **solid or near-solid surfaces (96–100% opacity)** with crisp 1px borders, ensuring critical numbers and status alerts remain readable at a glance over the negative space.
- **Cinematic Environmental Backdrop (`<PolarBackdrop />`)**:
  - Full-bleed HTML5 looping polar video backdrop layered with an interactive **60fps canvas snow particle simulation**.
  - **Legibility Scrim**: Gradient overlay dynamically tuned for light and dark modes.
  - **Adaptive Blizzard Response**: When "Simulate Blizzard Event" is activated, the backdrop smoothly intensifies with increased storm particle velocity and darker storm scrim.
  - **Accessibility & Battery Protection**: Automatically pauses on `document.hidden` (`visibilitychange`), respects `prefers-reduced-motion`, and can be toggled manually in Settings. Includes high-resolution polar photography poster fallbacks (`poster.svg` / `poster.jpg`).

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** v18+ (tested on v24.19 LTS)
- **Python** 3.10+ (tested on 3.14)

### 1. Start the FastAPI Backend
```bash
# Install Python backend dependencies
pip install fastapi uvicorn pydantic

# Launch the FastAPI service (from workspace root)
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```
API Documentation & Interactive OpenAPI Swagger will be available at:  
👉 **`http://127.0.0.1:8000/docs`**

### 2. Start the React Frontend
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies (if not already installed)
npm install

# Launch the Vite development server
npm run dev
```
Open your browser at:  
👉 **`http://localhost:5173`**

*(The frontend automatically proxies `/api/*` requests to `http://localhost:8000`).*

---

## 🔐 Operator Authentication & Demo Credentials

ARCTOS includes a mock authentication gateway guarding all terminal screens:

| Station Profile | Username | Password | Role & Clearance |
| :--- | :--- | :--- | :--- |
| **Bharati Station** | `operator` | `arctos2026` | Lead Energy Systems Operator |
| **Maitri Station** | `scientist` | `maitri2026` | Atmospheric Physicist & Science Lead |

> 💡 **Quick Login**: The login screen features one-click "Quick-Fill Seeded Credentials" buttons for rapid grading and review.

---

## 🧭 Pages & Operational Capabilities

1. **Overview (Dashboard Home)** (`/`):
   - Hero header with polar backdrop strip, station coordinates, and ambient weather telemetry.
   - 5 Primary KPI cards with animated tabular counters and % delta indicators:
     - **Current Station Load** (kW)
     - **Solar PV Generation** (kW)
     - **Wind Turbines Output** (kW)
     - **BESS State of Charge** (%) with charge/discharge flow
     - **Diesel Generator (DG-1)** status and output
   - **24-Hour Energy Mix Chart**: Recharts stacked area & multi-line chart with 6h / 12h / 24h filters.
   - **Microgrid Bus Telemetry**: Frequency (50.0 Hz), DC bus voltage (650 V), power factor, and inverter efficiency.
   - **Recent Activity & Safety Logs**: Real-time event feed.

2. **Live Monitoring** (`/monitoring`):
   - Real-time SVG radial gauges for BESS SoC, Solar PV, Wind, Station Demand, and DG-1.
   - **60-Second Real-Time Telemetry Stream**: Rolling continuous line chart updating every polling cycle (3.5s).
   - **Physical Sensor Matrix**: 8 physical Antarctic sensors (Anemometer, Pyranometer, BESS Core Temp, DG Exhaust Temp, Glycol Loop, Bus Frequency, DC Voltage, Fuel Reserves).
   - ⚡ **Interactive "Simulate Sensor Fault"**: Clicking any sensor immediately injects a hardware breakdown, turns the sensor red, updates grid health to DEGRADED/CRITICAL, and logs an alarm in the Alerts center.

3. **Forecasting (Preview)** (`/forecasting`):
   - **Roadmap Preview**: Dual-head LSTM / XGBoost 48h Neural Predictor.
   - **48-Hour Forecast Visualization**: Multi-horizon curve featuring a **shaded 95% Bayesian confidence band** (upper and lower bounds) for Wind, Solar, and Load.
   - Technical explainer cards on Katabatic wind dynamics, bifacial snow albedo modeling, and containerized thermal inertia.

4. **Load Management** (`/loads`):
   - Three-tiered Antarctic load architecture:
     - **Tier 1: Life Support** (Habitat HVAC, Oxygen Scrubbers, Medical Bay, Emergency Satcom) — *Non-Sheddable*
     - **Tier 2: Science & Research** (LIDAR, Cryo-Vaults, Ionospheric Array, Wet Lab) — *Eco-Hold Throttlable*
     - **Tier 3: Comfort & Auxiliary** (Sauna, Quarters Heating, Desalination, Skidoo Chargers) — *Priority 1 Sheddable*
   - ❄️ **"Simulate Blizzard Event"**: One-click storm protocol that suppresses solar PV, drops Tier 3 loads to OFF, shifts Tier 2 to Eco-Hold, starts DG-1 in Burst Mode, and accelerates storm snowfall on the backdrop.
   - 🛠️ **"Manual Operator Override"**: Allows operators to manually dispatch individual tiers (Force ON / Eco-Hold / Shed OFF).

5. **Alerts & Sensor Health** (`/alerts`):
   - Comprehensive audit table with severity badges (Critical, Warning, Info).
   - Client-side severity filters and instant search.
   - Operator actions: **Acknowledge** and **Resolve/Clear**.
   - Polished empty state when all systems are nominal.

6. **Settings** (`/settings`):
   - Global Glacial Light / Polar Dark mode toggle (persisted in localStorage).
   - **Atmospheric Motion & Video Backdrop Toggle**: Pause/play video & canvas particles.
   - Station selector (Bharati vs Maitri).
   - Internationalization dictionary (English active; Hindi, French, Norwegian placeholders).
   - Engineering unit preferences (°C/°F, kW/MW).
   - Operator session identity card.

---

## 🏗️ Project Architecture

```
ARCTOS/
├── backend/
│   ├── main.py              # FastAPI app, CORS, routes & REST contracts
│   ├── mock_data.py         # Antarctic telemetry engine & state machines (Blizzard, Faults, Forecast)
│   ├── auth.py              # Mock session manager, token validator & operator profiles
│   └── requirements.txt     # fastapi, uvicorn, pydantic
├── frontend/
│   ├── public/
│   │   ├── media/           # Polar poster fallbacks, placeholder video clips
│   │   └── favicon.svg      # Polar crystal SVG icon
│   ├── src/
│   │   ├── components/
│   │   │   ├── atmosphere/  # PolarBackdrop (HTML5 video, canvas snow, dynamic scrim)
│   │   │   ├── layout/      # Sidebar, Topbar, AppShell, ProtectedRoute
│   │   │   ├── common/      # StatCard, MetricGauge, StatusBadge, AnimatedCounter
│   │   │   ├── charts/      # EnergyMixChart (24h), LiveTelemetryChart, ForecastConfidenceChart
│   │   │   └── loads/       # TierCard, BlizzardBanner, ManualOverrideControls
│   │   ├── context/
│   │   │   ├── AuthContext.jsx      # Session management & operator profile
│   │   │   └── SystemContext.jsx    # Live polled state & interactive actions
│   │   ├── pages/           # Login, Overview, LiveMonitoring, Forecasting, LoadManagement, Alerts, Settings
│   │   ├── services/
│   │   │   └── api.js               # Resilient API client with seamless offline fallback
│   │   ├── theme/
│   │   │   └── tokens.js            # Polar design tokens & chart color scales
│   │   ├── i18n/
│   │   │   └── strings.js           # Structured localization dictionary
│   │   ├── App.jsx                  # React Router routes
│   │   ├── main.jsx                 # Entrypoint
│   │   └── index.css                # Polar design system, tabular numbers, animations
│   ├── tailwind.config.js           # Custom Arctic color theme
│   ├── vite.config.js               # Vite config + backend API proxy
│   └── package.json
└── README.md
```

---

## 🔮 Future Roadmap (Phase 2 & 3)

1. **Neural Model Integration**:
   - Replace `get_forecast_data()` with ONNX Runtime serving trained LSTM and XGBoost models.
   - Ingest real-time weather feeds via INSAT-3DR satellite albedo data.
2. **Reinforcement Learning (RL) Microgrid Dispatcher**:
   - PPO / SAC agent to optimize battery degradation vs diesel fuel consumption in sub-zero environments.
3. **Database Migration**:
   - Wire TimescaleDB / PostgreSQL for telemetry logging and audit trail persistence.

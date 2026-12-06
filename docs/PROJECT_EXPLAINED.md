# ArcTos: Polar Energy Management System (P-EMS) & Satellite Monitoring
## Complete Beginner-Friendly Project Guide

---

## 1. The Big Picture

### What is ArcTos?
**ArcTos** is a mission-critical web dashboard built to monitor, manage, and safeguard energy generation and consumption at remote scientific research stations in Antarctica and the Arctic. 

Think of it as the **mission control center** for polar scientists and engineers. It displays how much energy is being produced by solar panels, wind turbines, and diesel generators, how much charge remains in heavy-duty battery banks, whether life-support heating systems are safe, and what weather hazards are approaching from space via real NASA satellite imagery.

### What Problem Does It Solve?
Polar research stations operate in the most hostile climate on Earth:
- Temperatures plunge below **-40°C** to **-80°C**.
- Fierce polar winds (called *katabatic winds*) can exceed **150 km/h**.
- During the polar winter, stations experience months of continuous darkness (**polar night**).
- During the polar summer, stations experience 24 hours of daylight (**polar day**).

If power fails in Antarctica, life-support heating systems shut down within hours, science experiments worth decades of research are destroyed, and human lives are in immediate danger. Diesel fuel is extremely expensive to transport by icebreaker ships, so stations must maximize clean renewable energy (wind and solar) while keeping diesel generators ready as an emergency lifeline. 

**ArcTos solves this by providing:**
1. A live overview of microgrid energy flows.
2. Automated and manual emergency load-shedding (turning off non-essential equipment during storms).
3. Real satellite monitoring from NASA satellites to observe sea ice, snow cover, and approaching blizzard fronts.
4. Early warnings and sensor health monitoring.

### Who Is It For?
- **Station Operators & Electricians:** Who ensure 24/7 power stability and fuel conservation.
- **Scientific Teams:** (e.g., glaciologists, atmospheric physicists) Who need stable power for deep ice-core freezers and laser LIDAR systems.
- **Polar Expedition Agencies:** Such as India's **NCAOR / MoES** (National Centre for Polar and Ocean Research, operating the *Bharati* and *Maitri* stations in Antarctica and *Himadri* in the Arctic).

---

### ArcTos in 5 Lines
1. ArcTos is an operations dashboard for polar research bases.
2. It tracks real-time power from solar arrays, wind turbines, battery storage (BESS), and backup diesel generators.
3. During blizzards, it automatically cuts non-critical power (like saunas and snowmobile chargers) to protect life support (oxygen and heat).
4. It connects to NASA satellite servers to show real, daily satellite photos of ice conditions directly in special polar circle map projections.
5. It helps polar stations stay safe, minimize expensive fossil fuel, and keep scientific expeditions running.

---

### The 1-Minute Story
> Imagine you are living in a shipping container habitat in East Antarctica, 3,000 kilometers away from civilization. Outside, a whiteout blizzard suddenly strikes with 120 km/h katabatic winds and zero visibility. Your solar panels are buried under swirling snow and produce zero watts. 
>
> Inside the control room, ArcTos detects the storm. The dashboard sounds an alert, switches non-essential power off (turning off recreational heaters and vehicle chargers), directs stored energy from high-capacity lithium battery banks to oxygen scrubbers and medical bays, and fires up the backup diesel generator before the habitat freezes. 
>
> You open the new **Satellite Monitoring** tab, pull up today's NASA MODIS satellite pass, see how the ice shelf and coastal leads are fracturing around your promontory, and export a watermarked tactical report to send to headquarters in New Delhi via satellite radio. That is ArcTos.

---

### Feature List: What Works Today vs. Future Scope

| Feature Area | Built & Working Today (Prototype) | Future Scope (Planned) |
| :--- | :--- | :--- |
| **Microgrid Overview** | Live KPI gauges, renewable percentage, battery SoC, station status badge | Integration with physical Modbus/BACnet PLCs |
| **Load Shedding** | 3-tier priority system (Life Support, Science, Auxiliary) with Blizzard mode toggle | AI-driven dynamic load shedding based on battery degradation models |
| **Forecasting** | 48-hour synthetic neural prediction curve with 95% confidence intervals | Live PyTorch/ONNX inference on local station hardware |
| **Sensor Telemetry** | 8 simulated station sensors with interactive hardware fault injection | Physical IoT sensor network ingestion over MQTT |
| **Alerts & SCADA** | Real-time alert feed with acknowledgment and resolution workflow | Automated SMS / Iridium satellite pager dispatch |
| **Satellite Imagery** | Real NASA GIBS daily imagery in Antarctic (EPSG:3031) & Arctic (EPSG:3413) projections | Synthetic Aperture Radar (SAR) for imaging during polar winter darkness |
| **Date Comparison** | Draggable swipe divider to visually compare two historical dates side-by-side | Automated computer vision diff calculating ice area shrinkage in km² |
| **Image Capture** | Snapshot extraction, canvas watermarking (`ArcTos_Station_Date.png`), download | Direct export to encrypted tactical PDF dossier |
| **Timeline Scrubber** | 14-day date scrubber with 1.8s time-lapse playback and seasonal presets | Multi-year climate archive scrubber (2000–present) |

> **In one line:** ArcTos is a polar microgrid and satellite command center that protects Antarctic and Arctic scientific bases from power loss and extreme polar weather.

---

## 2. Basics You Need First

Before looking at code, here are simple real-life analogies for the core concepts used in this project:

```mermaid
flowchart LR
    Browser["User's Browser (Frontend)"] -- "Order via HTTP / API" --> Server["FastAPI Backend"]
    Server -- "Serves Data / JSON" --> Browser
    Browser -- "Fetches Tiles" --> NASA["NASA GIBS Tile Servers"]
```

### 1. Frontend vs. Backend
* **Frontend:** Everything the user sees and clicks on the screen (buttons, graphs, maps, animations). Built using React.
  * *Analogy:* The dining room of a restaurant — the tables, menus, lights, and food presentation.
* **Backend:** The background server that does calculations, tracks station states, and prepares information. Built using Python and FastAPI.
  * *Analogy:* The restaurant kitchen where meals are cooked out of sight.

### 2. API (Application Programming Interface)
* A structured way for software programs to talk to each other. When our React frontend needs battery status, it asks the Python backend: `GET /api/system/status`.
* *Analogy:* A restaurant waiter who takes your order to the kitchen and brings back your food.

### 3. JSON (JavaScript Object Notation)
* A standard text format for sending structured data across the internet. Looks like key-value pairs inside curly braces `{ "solar_kw": 34.2, "temperature": -26.5 }`.
* *Analogy:* A standard order slip written clearly so any cook can read it.

### 4. Mock / Simulated Data
* Artificially generated numbers that behave just like real physical systems (with small random fluctuations, waves, and realistic physical limits), used when real hardware sensors are not yet wired up.
* *Analogy:* A high-tech flight simulator used to train pilots before they step into a real Boeing 777.

### 5. Map Projections & The "Polar Problem"
* The Earth is a round 3D ball (sphere), but computer screens and paper maps are flat 2D rectangles. A **map projection** is a mathematical formula that flattens a round globe onto a flat screen.
* Standard maps (like Google Maps) use **Web Mercator (EPSG:3857)**. Mercator stretches the North and South poles to infinity! On Google Maps, Antarctica looks like an enormous endless white stripe stretched across the bottom of the world, and you cannot view the South Pole.
* To see polar stations properly, cartographers use **Polar Stereographic Projections**:
  * **EPSG:3031:** South Polar Stereographic (looks straight down onto Antarctica like a circular clock face).
  * **EPSG:3413:** North Polar Stereographic (looks straight down onto the Arctic and Greenland).
* *Analogy:* Peeling an orange. If you try to flatten orange peel into a rectangle, it tears and distorts. But if you flatten the bottom disc of the peel on a table, you see the bottom clearly.

### 6. Map Tiles & Tile Pyramids (WMTS)
* An ultra-high-resolution photo of the whole Earth would be many gigabytes in size and crash your browser.
* Instead, web maps cut the picture into thousands of tiny square image pieces called **tiles** (usually 256×256 or 512×512 pixels).
* When you zoom in, the map loads a higher level of detail with more tiles. This system is called a **Tile Pyramid** or **WMTS** (Web Map Tile Service).
* *Analogy:* Looking through a microscope: at low magnification you see the whole leaf; at high magnification you zoom in on one cell, loading only the tiny slice under the lens.

### 7. Coordinates (Latitude & Longitude)
* **Latitude (Lat):** How far North (+90° at North Pole) or South (-90° at South Pole) you are from the Equator (0°).
* **Longitude (Lng):** How far East (+180°) or West (-180°) you are from the Prime Meridian in Greenwich, UK.
* *Example:* Bharati Station is at **-69.41° Lat, 76.19° Long**.

### 8. Time-Series Data
* Data recorded continuously over time (e.g., wind speed recorded every minute or solar power recorded every hour).
* *Analogy:* A medical heart monitor (ECG) drawing peaks and valleys on a paper scroll.

> **In one line:** ArcTos combines a React interface with a Python simulation engine and NASA satellite tile streams to create an intuitive polar mission control system.

---

## 3. Tech Stack

Every technology used in ArcTos was inspected directly from `package.json` and `backend/requirements.txt`:

| Layer | Technology | Version | What it is (simple) | Why we use it here | Where in the code |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | `^18.3.1` | JavaScript component UI library | Builds interactive, state-driven user interface components | `frontend/src/` |
| **Frontend DOM** | React-DOM | `^18.3.1` | React renderer for web browsers | Mounts the React component tree into the HTML document root | `frontend/src/main.jsx` |
| **Client Routing** | React Router DOM | `^6.26.2` | Single-page app client-side router | Navigates between Overview, Live Monitoring, Satellite, and Alerts without page reloads | `frontend/src/App.jsx` |
| **Build & Dev Tool** | Vite | `^5.4.2` | Modern frontend bundling server | Provides instantaneous Hot Module Replacement (HMR) and fast production builds | `frontend/vite.config.js` |
| **CSS Utility Framework** | Tailwind CSS | `^3.4.10` | Utility-first styling framework | Enables clean design system tokens (polar blues, glassmorphic cards, responsive grids) | `frontend/tailwind.config.js` |
| **CSS Helper** | Clsx & Tailwind-Merge | `^2.1.1` / `^2.5.2` | Class combination utilities | Conditionally merges dynamic CSS classes without specificity conflicts | `frontend/src/components/` |
| **PostCSS & Autoprefixer**| PostCSS / Autoprefixer | `^8.4.45` / `^10.4.20` | CSS transformation engine | Compiles Tailwind directives and vendor prefixes for cross-browser support | `frontend/postcss.config.js` |
| **Icons Library** | Lucide React | `^0.441.0` | Crisp SVG icon collection | Provides standard iconography for solar panels, wind, blizzards, satellites, and gauges | `frontend/src/components/` |
| **Data Visualization** | Recharts | `^2.12.7` | Declarative SVG charting library | Renders 24h stacked energy area charts, telemetry line charts, and 48h forecast spreads | `frontend/src/components/charts/` |
| **Mapping Engine** | Leaflet | `^1.9.4` | Interactive mobile-friendly mapping library | Renders draggable interactive maps, tile layers, and station markers | `frontend/src/satellite-module/` |
| **Geographic Math** | Proj4 | `^2.22.0` | Coordinate transformation engine | Converts latitude/longitude coordinates into polar stereographic meter coordinates | `frontend/src/satellite-module/gibsService.js` |
| **Leaflet Proj Bridge** | Proj4Leaflet | `^1.0.2` | Leaflet plugin for custom projections | Provides CRS class definitions for non-Mercator map systems | `frontend/package.json` |
| **Backend Language** | Python | `3.11+ / 3.14` | High-level programming language | Powers backend telemetry simulation, mathematical curves, and API endpoints | `backend/` |
| **Backend Web Framework**| FastAPI | `>=0.110.0` | High-performance Python web framework | Exposes asynchronous REST endpoints with automatic OpenAPI documentation (`/docs`) | `backend/main.py` |
| **ASGI Web Server** | Uvicorn | `>=0.28.0` | Lightning-fast ASGI server implementation | Serves the FastAPI application on `127.0.0.1:8000` | `backend/main.py` |
| **Data Validation** | Pydantic | `>=2.6.0` | Type enforcement & schema library | Validates request payloads (such as login requests and blizzard toggle payloads) | `backend/main.py`, `backend/auth.py` |
| **Satellite Data Source** | NASA GIBS | Remote Web API | Global Imagery Browse Services | Delivers daily satellite passes (MODIS, VIIRS) as standard WMTS map tiles and snapshots | `gibs.earthdata.nasa.gov` |

> **In one line:** ArcTos runs on a lightweight, modern stack: React + Vite + Leaflet + Tailwind on the frontend, and Python + FastAPI on the backend.

---

## 4. Project Folder Structure

```
ARCTOS/
│
├── docs/                                  # Complete Project Documentation
│   ├── PROJECT_EXPLAINED.md               # Main beginner-to-advanced guide
│   ├── GLOSSARY.md                        # A-Z dictionary of all terms used
│   └── PITCH_AND_QA.md                    # 2-min pitch, 5-min demo, and 30+ Q&As
│
├── backend/                               # Python FastAPI SCADA Telemetry Service
│   ├── main.py                            # Primary API routes (/api/system/status, loads, alerts)
│   ├── mock_data.py                       # Physical stochastic microgrid simulator & math engine
│   ├── auth.py                            # Session management and operator role profiles
│   └── requirements.txt                   # Backend Python dependencies (fastapi, uvicorn, pydantic)
│
├── frontend/                              # React 18 + Tailwind CSS Web Application
│   ├── package.json                       # Frontend libraries and build scripts
│   ├── vite.config.js                     # Vite build configuration and /api proxy routing
│   ├── tailwind.config.js                 # Custom polar design tokens (colors, fonts, glassmorphism)
│   ├── index.html                         # Single-page HTML entrypoint
│   │
│   └── src/
│       ├── main.jsx                       # Application bootstrapping and React DOM mounting
│       ├── App.jsx                        # Master Router and Global Context wrapping
│       ├── index.css                      # Global styles and Tailwind directives
│       │
│       ├── context/                       # Global React State Management
│       │   ├── AuthContext.jsx            # Operator login state, token handling, and profiles
│       │   └── SystemContext.jsx          # SCADA telemetry polling (3.5s cycle) & station controls
│       │
│       ├── services/
│       │   └── api.js                     # Fetch API client with automatic offline fallback state
│       │
│       ├── pages/                         # Core Application Screens (Original Prototype)
│       │   ├── Overview.jsx               # Executive KPI dashboard and energy mix summary
│       │   ├── LiveMonitoring.jsx         # Real-time sensor telemetry and fault injection panel
│       │   ├── Forecasting.jsx            # 48h neural energy forecast with confidence bands
│       │   ├── LoadManagement.jsx         # 3-Tier load shedding orchestrator & Blizzard mode toggle
│       │   ├── Alerts.jsx                 # System alarm feed with acknowledge/resolve buttons
│       │   ├── Settings.jsx               # Station parameters, theme toggles, and units
│       │   └── Login.jsx                  # Polar operator authentication terminal
│       │
│       ├── components/                    # Reusable UI Widgets (Original Prototype)
│       │   ├── layout/                    # AppShell, Sidebar navigation, Topbar header
│       │   ├── charts/                    # EnergyMixChart, ForecastConfidenceChart, LiveTelemetryChart
│       │   ├── common/                    # MetricGauge, StatCard, StatusBadge, AnimatedCounter
│       │   ├── loads/                     # BlizzardBanner, TierCard
│       │   └── atmosphere/                # PolarBackdrop subtle ambient canvas
│       │
│       └── satellite-module/              # NEW MODULE: Satellite Image Capture & Monitoring
│           ├── SatelliteMonitoring.jsx    # Module container, toolbar, and error boundary
│           ├── SatelliteMap.jsx           # Leaflet polar renderer with draggable compare swipe
│           ├── gibsService.js             # NASA GIBS WMTS endpoints & EPSG:3031/3413 polar CRS math
│           ├── stationRegistry.js         # Polar station coordinates, regions, and metadata
│           ├── SatelliteTimeline.jsx      # 14-day date scrubber with 1.8s time-lapse playback
│           ├── SatelliteCaptureModal.jsx  # Watermarked canvas snapshot export & download modal
│           ├── SatelliteInsights.jsx      # Telemetry cross-correlation cards (albedo vs. solar PV)
│           └── satellite.css              # Isolated namespaced styling (.arctos-sat-*)
│
└── README.md                              # Repository overview and quick start guide
```

> **In one line:** The project is cleanly partitioned into a Python backend simulator, an original React SCADA dashboard, and an isolated `/satellite-module/` that adds NASA polar imagery.

---

## 5. System Architecture

```mermaid
flowchart TD
    subgraph Browser ["User's Browser (React 18 + Vite)"]
        User(["Station Operator / Judge"])
        
        subgraph StateLayer ["Global State Contexts"]
            AuthCtx["AuthContext\n(Operator Credentials)"]
            SysCtx["SystemContext\n(Telemetry Polling every 3.5s)"]
        end
        
        subgraph CorePages ["Original Prototype Screens"]
            OverviewPage["Overview & KPIs"]
            LiveMon["Live Sensor Monitoring"]
            LoadMgmt["3-Tier Load Management"]
            ForecastPage["48h AI Forecasting"]
            AlertsPage["SCADA Alerts Feed"]
        end
        
        subgraph SatModule ["New Satellite Module (/satellite)"]
            SatContainer["SatelliteMonitoring Container"]
            SatMap["SatelliteMap (Leaflet)"]
            Timeline["SatelliteTimeline (Scrubber)"]
            Insights["SatelliteInsights (Albedo Correlation)"]
            Capture["SatelliteCaptureModal (Canvas Watermark)"]
        end
    end

    subgraph BackendServer ["Local Python Backend (Port 8000)"]
        FastAPIApp["FastAPI Server (main.py)"]
        Simulator["Telemetry Math Engine (mock_data.py)"]
        AuthService["Auth Manager (auth.py)"]
    end

    subgraph RemoteNASA ["NASA Earthdata Cloud"]
        GIBS_WMTS["NASA GIBS Tile Servers\n(wmts/epsg3031 & epsg3413)"]
        WVS_Snapshot["NASA Earthdata WVS API\n(api/v1/snapshot)"]
    end

    User -->|Interacts| CorePages
    User -->|Interacts| SatModule
    CorePages <-->|Consumes| SysCtx
    SatModule <-->|Reads Station & Energy| SysCtx
    
    SysCtx -->|HTTP GET/POST via /api proxy| FastAPIApp
    FastAPIApp --> Simulator
    FastAPIApp --> AuthService
    
    SatMap -->|Direct HTTPS Tile Requests| GIBS_WMTS
    Capture -->|Direct HTTPS Snapshot Request| WVS_Snapshot
```

### Explaining the Architecture
1. **The Operator / User:** Interacts with the React Single Page Application in any modern web browser.
2. **Context State Layer:** 
   - `SystemContext` periodically asks the backend for telemetry every **3.5 seconds** (polling).
   - If the backend is running, it receives live fluctuating numbers. If the backend is temporarily offline, an internal resilience fallback keeps the UI alive.
3. **Core Dashboard Pages:** Render energy charts, load shed switches, and sensor tables.
4. **The Satellite Module:** Plugs cleanly into `SystemContext`. When an operator changes the station from *Bharati* to *Maitri*, the Satellite map automatically detects the new coordinates, recalculates the polar projection, pans to the new location, and recalculates the environmental correlations.
5. **NASA Earthdata Cloud:** The satellite map does *not* route heavy satellite images through the Python backend. Instead, the user's browser requests map tiles directly from NASA's high-speed Content Delivery Network (CDN) at zero cost.

> **In one line:** The architecture decouples local lightweight SCADA telemetry (via FastAPI) from heavy remote satellite imagery (streamed directly from NASA GIBS).

---

## 6. Full Pipelines, Step by Step

### Pipeline A: Dashboard Microgrid Data Flow

```mermaid
sequenceDiagram
    autonumber
    actor Operator as Station Operator
    participant UI as React UI (Dashboard)
    participant Ctx as SystemContext
    participant Client as api.js Client
    participant Backend as FastAPI (main.py)
    participant Sim as Math Simulator (mock_data.py)

    loop Every 3.5 Seconds
        Ctx->>Client: Call api.getSystemStatus()
        Client->>Backend: HTTP GET /api/system/status
        Backend->>Sim: get_live_system_status()
        Sim->>Sim: Calculate sine oscillations + solar + wind - load
        Sim-->>Backend: Return JSON status payload
        Backend-->>Client: 200 OK (JSON)
        Client-->>Ctx: Update React State
        Ctx-->>UI: Re-render Gauges, Charts & Badges
    end

    Operator->>UI: Clicks "Trigger Simulated Blizzard"
    UI->>Ctx: toggleBlizzard(true)
    Ctx->>Client: api.toggleBlizzard(true)
    Client->>Backend: HTTP POST /api/loads/blizzard {active: true}
    Backend->>Sim: toggle_blizzard_simulation(true)
    Sim->>Sim: Solar drops to 0, Wind surges, Tier 3 shed
    Backend-->>Client: Return updated state
    Client-->>Ctx: Force instant telemetry refresh
    Ctx-->>UI: Blizzard banner appears, sirens sound, Tier 3 turns OFF
```

#### Step-by-Step Walkthrough:
1. Every 3.5 seconds, `SystemContext` triggers a batch telemetry request.
2. The browser makes parallel `fetch` calls to `/api/system/status`, `/api/sensors`, `/api/loads`, and `/api/alerts`.
3. The Python backend runs `get_live_system_status()` in `mock_data.py`.
4. The simulator computes the physical energy balance:
   $$\text{Total Generation} = \text{Solar} + \text{Wind} + \text{Diesel}$$
   $$\text{Net Power} = \text{Total Generation} - \text{Total Load}$$
5. If net power is positive, excess power charges the Battery Energy Storage System (BESS). If negative, the battery discharges.
6. The updated state is returned to React, causing animated counters and gauges to update smoothly.
7. **What could go wrong?** If the Python backend is killed, `api.js` catches the network error, prints a console warning, and activates its built-in client-side mock fallback so the dashboard never goes blank.

---

### Pipeline B: Satellite Imagery Flow

```mermaid
flowchart TD
    A["Operator selects Station (e.g., Bharati)"] --> B{"Check Latitude"}
    B -->|Lat <= -60°| C["Choose EPSG:3031\n(Antarctic Polar Stereographic)"]
    B -->|Lat >= +60°| D["Choose EPSG:3413\n(Arctic Polar Stereographic)"]
    B -->|Mid Latitudes| E["Choose EPSG:3857\n(Web Mercator)"]
    
    C --> F["Initialize Leaflet Map with Proj4 Polar CRS"]
    D --> F
    E --> F
    
    F --> G["Operator picks Date (e.g., 2024-01-15) and Layer"]
    G --> H["Build NASA GIBS Tile URL:\nwmts/{endpoint}/best/{layer}/default/{date}/{tms}/{z}/{y}/{x}.jpg"]
    H --> I["Leaflet streams 512x512 tiles from NASA"]
    I --> J["Render High-Resolution Satellite Map"]
    
    J --> K{"Compare Mode Active?"}
    K -->|Yes| L["Add Secondary Tile Layer (Date B)"]
    L --> M["Apply CSS clip-path based on Draggable Split Slider"]
    M --> N["User visually swipes before/after ice changes"]
    K -->|No| O["Single View Displayed"]
```

#### Step-by-Step Walkthrough:
1. Operator selects a station from the dropdown (or clicks a pulsing map pin).
2. `getProjectionForCoordinates(station.lat)` inspects the latitude. Since Bharati is at -69.41°, it selects **EPSG:3031** (Antarctic Polar).
3. `SatelliteMap.jsx` creates a Leaflet map using our custom mathematical projection (`CRS_ANTARCTIC_3031`), setting the center to the station.
4. The operator selects a date (e.g., Austral Summer, `2024-01-15`) and a layer (e.g., *MODIS Terra True Color*).
5. `getGibsTileUrl()` builds the URL template pointing to NASA GIBS.
6. Leaflet determines which tiles are in the view and downloads 512×512 JPEG tiles directly from NASA.
7. If "Compare Dates" is turned on, a second tile layer is loaded for Date B, and a draggable divider cuts between them using CSS `clip-path`.
8. **What could go wrong?** In the deep polar winter, Antarctica is in total darkness. True-color optical satellites only see blackness. To handle this, the UI provides recommended dates during the sunlit Austral summer and includes the false-color ice band (Bands 7-2-1).

---

### Pipeline C: Satellite & Energy Insights Generation Flow

```mermaid
flowchart LR
    A["Selected Satellite Layer + Date"] --> C["SatelliteInsights.jsx"]
    B["Live SystemContext Telemetry\n(Solar kW, Wind Speed, Blizzard Status)"] --> C
    C --> D{"Evaluate Rules"}
    D --> E["Rule 1: Albedo Gain\n(Snow cover reflection +14.2% bifacial PV boost)"]
    D --> F["Rule 2: Katabatic Alignment\n(Cloud streaks match 18.2 m/s wind vector)"]
    D --> G["Rule 3: Storm Warning\n(If Blizzard active: Whiteout warning)"]
    E --> H["Render Clean Insight Cards in Floating Glass Panel"]
    F --> H
    G --> H
```

#### Step-by-Step Walkthrough:
1. `SatelliteInsights.jsx` listens to both the active satellite parameters and `useSystem()` SCADA telemetry.
2. It verifies if the station has real-time telemetry (`station.hasTelemetry`). If an external station like *Concordia* is selected, it displays a polite badge stating that telemetry is linked to Bharati and Maitri.
3. For Bharati or Maitri, it correlates the visual environment with station metrics:
   - **Ground Albedo:** High snow reflectance boosts bifacial solar panels from below.
   - **Katabatic Vectors:** Cloud streaks align with local wind speeds measured by the mast anemometer.
   - **Blizzard Sync:** If Blizzard mode is toggled, an amber alert card replaces the normal weather status to explain why optical satellite visibility is obscured.

---

### Pipeline D: Image Capture & Watermarked Export Flow

```mermaid
sequenceDiagram
    autonumber
    actor Operator as Station Operator
    participant UI as SatelliteMonitoring.jsx
    participant Modal as SatelliteCaptureModal.jsx
    participant NASA as NASA Earthdata WVS API
    participant Canvas as HTML5 Offscreen Canvas

    Operator->>UI: Clicks "Capture Image"
    UI->>UI: Trigger Shutter Flash Animation (450ms white pulse)
    UI->>Modal: Open Modal with Station, Layer & Date props
    Modal->>NASA: Fetch GetSnapshot image (900x650 PNG)
    NASA-->>Modal: Returns Satellite Image Blob
    Modal->>Canvas: Draw Satellite Image onto Canvas
    Modal->>Canvas: Draw Bottom Watermark Banner (rgba 9, 16, 23)
    Modal->>Canvas: Render Station Name, Coordinates, Date & "Source: NASA GIBS"
    Canvas-->>Modal: Export canvas.toBlob('image/png')
    Operator->>Modal: Clicks "Download Image"
    Modal->>Operator: Triggers browser download: ArcTos_Bharati_Research_Station_2024-01-15.png
```

#### Step-by-Step Walkthrough:
1. The operator clicks the **Capture Image** button in the floating toolbar.
2. The screen executes a 450ms white shutter flash animation simulating an optical camera exposure.
3. `SatelliteCaptureModal.jsx` computes the bounding box around the station coordinates and fetches a high-definition snapshot from NASA Earthdata WVS (`https://wvs.earthdata.nasa.gov/api/v1/snapshot`).
4. An offscreen HTML5 `<canvas>` element loads the image blob and paints an official mission banner across the bottom.
5. The banner stamps the station name, coordinates, elevation, observation date, satellite sensor, and official NASA GIBS attribution.
6. The operator clicks "Download Image", generating a clean `.png` file named `ArcTos_<Station>_<Date>.png`.
7. **What could go wrong?** If cross-origin security (CORS) blocks direct canvas pixel manipulation in certain browsers, the modal automatically falls back to downloading the raw snapshot directly or opening the high-resolution source link in NASA Earthdata.

> **In one line:** Every piece of data follows a clear path: microgrid power is calculated in Python and polled every 3.5s, while satellite imagery streams directly from NASA with built-in fallbacks.

---

## 7. Algorithms and Logic in the Code

Here is an honest explanation of every algorithm and mathematical rule found in the ArcTos code:

---

### Algorithm 1: Dynamic Polar Coordinate Reference System (CRS) Selection
* **What it does:** Automatically picks the correct map projection based on the station's latitude.
* **Why it is needed:** Web Mercator cannot display the North or South poles. Antarctic stations need EPSG:3031; Arctic stations need EPSG:3413.
* **How it works:**
  1. Inspect the latitude of the selected station.
  2. If $\text{latitude} \le -60^\circ$, use Antarctic Polar Stereographic (`EPSG:3031`).
  3. If $\text{latitude} \ge +60^\circ$, use Arctic Polar Stereographic (`EPSG:3413`).
  4. Otherwise, fallback to standard Web Mercator (`EPSG:3857`).
* **Example:** 
  - Bharati Station (Lat: $-69.41^\circ$) $\rightarrow$ EPSG:3031.
  - Himadri Station (Lat: $+78.92^\circ$) $\rightarrow$ EPSG:3413.
* **Pseudocode:**
  ```javascript
  function getProjectionForCoordinates(lat) {
    if (lat <= -60) return { code: 'EPSG:3031', crs: CRS_ANTARCTIC_3031, tileSize: 512 }
    if (lat >= 60)  return { code: 'EPSG:3413', crs: CRS_ARCTIC_3413, tileSize: 512 }
    return { code: 'EPSG:3857', crs: CRS_MERCATOR_3857, tileSize: 256 }
  }
  ```
* **Where in the code:** `frontend/src/satellite-module/gibsService.js`, function `getProjectionForCoordinates`.
* **Limitations:** Does not support custom regional obliques outside the polar circles.

---

### Algorithm 2: Self-Contained Leaflet Polar Stereographic Engine
* **What it does:** Implements forward and inverse coordinate projections and fractional zoom interpolation for polar stereographic grids directly in Leaflet.
* **Why it is needed:** Third-party packaging issues in modern ESM bundlers (Vite) often break legacy CommonJS `proj4leaflet` plugins. This native implementation guarantees that Leaflet can place markers and calculate tile coordinates without external wrapper crashes.
* **How it works:**
  1. Uses `proj4` to project $[lng, lat] \rightarrow [x, y]$ in meters, and unproject back.
  2. Applies an affine transformation:
     $$x_{\text{pixel}} = s \cdot (x - x_0), \quad y_{\text{pixel}} = s \cdot (-y + y_0)$$
     where $[x_0, y_0] = [-4194304, 4194304]$ is the NASA GIBS polar origin.
  3. Uses standard NASA resolutions: $[8192, 4096, 2048, 1024, 512, 256]$ meters per pixel.
  4. Implements continuous zoom interpolation for smooth pinch-zooming:
     $$\text{zoom}(s) = \frac{s - s_{\text{down}}}{s_{\text{next}} - s_{\text{down}}} + \text{zoom}_{\text{down}}$$
* **Where in the code:** `frontend/src/satellite-module/gibsService.js`, function `createPolarCRS`.
* **Limitations:** Zoom levels are calibrated for zoom 0 to 5 (NASA GIBS maximum 250m resolution).

---

### Algorithm 3: Microgrid Energy Balance & Stochastic Fluctuation Engine
* **What it does:** Simulates realistic physical variations in solar irradiance, wind gusts, and electrical load on the station microgrid.
* **Why it is needed:** Real polar power does not stay completely flat; wind speeds gust and solar irradiance flickers with atmospheric clarity.
* **How it works:**
  1. Computes time-based harmonic sine and cosine waves:
     $$\text{jitter} = 0.5 \cdot \sin(t / 4.0) + 0.3 \cdot \cos(t / 7.0)$$
  2. Under normal conditions:
     - $\text{Solar} = 34.2 + 2.1 \cdot \text{jitter}$ kW
     - $\text{Wind} = 42.8 + 4.2 \cdot \text{jitter}$ kW
     - $\text{Diesel} = 0$ kW (Standby)
  3. Computes net power balance:
     $$\text{Net} = (\text{Solar} + \text{Wind} + \text{Diesel}) - \text{Total Load}$$
  4. Adjusts Battery State of Charge (SoC) accordingly.
* **Where in the code:** `backend/mock_data.py`, function `get_live_system_status()`.
* **Limitations:** Uses synthetic trigonometric jitter rather than real numerical weather prediction models.

---

### Algorithm 4: Automated 3-Tier Blizzard Load-Shedding Protocol
* **What it does:** Sheds electrical loads in order of criticality when an extreme weather event or blizzard occurs.
* **Why it is needed:** Protects station life support from sudden blackout when solar yield collapses.
* **How it works:**
  - **Tier 1 (Non-Sheddable Life Support):** Oxygen scrubbers, habitat heating, medical bay, emergency satellite beacon ($26.5\text{ kW}$). **Always ON.**
  - **Tier 2 (Sheddable Science & Research):** Atmospheric LIDAR, deep ice core freezers, spectroscopy labs ($21.0\text{ kW}$). Put on **ECO_HOLD** ($9.5\text{ kW}$).
  - **Tier 3 (Auxiliary Comfort):** Sauna, secondary radiant heat, vehicle fast chargers ($16.5\text{ kW}$). Switched completely **OFF** ($0.0\text{ kW}$).
  - Diesel generator immediately transitions from `STANDBY` to `BURST_MODE` ($48.0\text{ kW}$).
* **Where in the code:** `backend/mock_data.py` lines 217–240, and `frontend/src/pages/LoadManagement.jsx`.
* **Limitations:** The prototype toggles all components within a tier simultaneously rather than shedding individual circuits one-by-one.

---

### Algorithm 5: Compare Dates Split-Screen Swipe Shader
* **What it does:** Clips two overlapping tile layers along a vertical line so the operator can drag a slider to compare changes over time.
* **Why it is needed:** Allows scientists to compare seasonal ice melt (e.g., November ice vs. February melt) side-by-side.
* **How it works:**
  1. The user drags a handle horizontally across the map container.
  2. The slider position is calculated as a percentage:
     $$\text{pos} = \frac{\text{clientX} - \text{rect.left}}{\text{rect.width}} \times 100\%$$
  3. Constrained between $5\%$ and $95\%$.
  4. Uses modern CSS `clip-path`:
     - Layer A (Left): `inset(0 calc(100% - pos%) 0 0)`
     - Layer B (Right): `inset(0 0 0 pos%)`
* **Where in the code:** `frontend/src/satellite-module/SatelliteMap.jsx` lines 192–213.
* **Limitations:** Both layers must share the same projection and zoom level.

---

### Algorithm 6: Time-Lapse Loop & 14-Day Chronological Date Generator
* **What it does:** Generates a rolling 14-day chronological timeline backwards from the selected date and advances it automatically every 1.8 seconds.
* **Why it is needed:** Allows operators to watch ice pack motion or cloud front approaches like a movie.
* **How it works:**
  1. Takes base date $D_0$. Generates $[D_{-13}, D_{-12}, \dots, D_0]$ by subtracting $86,400,000\text{ ms} \times i$.
  2. When "Play Time-Lapse" is clicked, an interval timer increments the index every 1,800 ms.
  3. When it reaches the end, it loops seamlessly back to day 0.
* **Where in the code:** `frontend/src/satellite-module/SatelliteTimeline.jsx` lines 10–37.
* **Limitations:** Daily satellite passes only have one image per day, so the time-lapse resolution is 1 frame per day (not hourly).

---

### Algorithm 7: Offscreen Canvas Watermarking & Attribution Engine
* **What it does:** Converts remote satellite image data into an official watermarked PNG image with metadata.
* **Why it is needed:** Satellite captures shared with headquarters must have verified coordinates, date stamps, and legal NASA attribution.
* **How it works:**
  1. Fetches the image blob from NASA WVS API into an HTML `Image` object.
  2. Creates an offscreen `<canvas>` with identical pixel width and height.
  3. Renders the image, then paints an 85% opacity dark ribbon (`rgba(9, 16, 23, 0.85)`) across the bottom 50 pixels.
  4. Uses HTML5 Canvas 2D Text API to draw the station name, coordinates, date, layer ID, and `Source: NASA GIBS`.
  5. Converts the canvas to a Blob and initiates a programmatic browser download.
* **Where in the code:** `frontend/src/satellite-module/SatelliteCaptureModal.jsx` lines 40–80.
* **Limitations:** Requires browser canvas blob support; falls back to raw download if canvas security is restricted.

---

### Algorithm 8: 48-Hour Synthetic Neural Forecast with Widening Confidence Bands
* **What it does:** Simulates what an LSTM (Long Short-Term Memory) or XGBoost machine learning model would predict for solar and wind energy over the next 48 hours.
* **Why it is needed:** Allows testing the station battery planning UI before the real ML models are trained.
* **How it works:**
  1. Models daylight hours using a half-sine curve during Antarctic daytime ($04:00$ to $20:00$).
  2. Models periodic katabatic wind gusts using a wave function:
     $$\text{Wind} = 34.0 + 14.0 \cdot \sin((h + 6) \cdot 0.35)$$
  3. Widens the **95% Confidence Interval** as time increases into the future:
     $$\text{Spread}_{\text{solar}} = 4.5 + (h \cdot 0.12)\text{ kW}, \quad \text{Spread}_{\text{wind}} = 6.0 + (h \cdot 0.18)\text{ kW}$$
* **Where in the code:** `backend/mock_data.py`, function `get_forecast_data()`.
* **Limitations:** This is simulated data. Real trained ML models are planned for future phases.

> **In one line:** All algorithms in ArcTos are tailored for polar realities: polar stereographic projections, tiered safety load shedding, and time-lapse satellite comparisons.

---

## 8. Data Sources and Data Honesty

We believe in **100% transparency**. Here is the exact status of every piece of data in the ArcTos project:

### Data Sources Table

| Data Element | Type | Source | Update Rate | Cost / Auth | Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Satellite Imagery Tiles** | **REAL** | NASA GIBS (Global Imagery Browse Services) | Daily passes (MODIS Terra, Aqua, VIIRS) | Free / Open Public API (No key required) | Polar night darkness in winter; cloud cover can obscure ground |
| **Satellite Snapshot Exports** | **REAL** | NASA Earthdata WVS API (`wvs.earthdata.nasa.gov`) | Daily snapshots on-demand | Free / Open Public API | 250m to 1km resolution limits fine building-level inspection |
| **Station Coordinates & Metadata** | **REAL** | Official NCAOR / MoES & COMNAP polar records | Static reference registry | Free / Public Geographic Data | Stations do not move, but ice shelves can calve |
| **Microgrid Power (kW)** | **SIMULATED** | Python `mock_data.py` (Stochastic harmonic model) | Updated every 3.5 seconds | Local Python server | Simulated physics; not connected to physical inverters |
| **Sensor Telemetry (8 sensors)** | **SIMULATED** | Python `mock_data.py` (Registry with fault toggle) | Updated every 3.5 seconds | Local Python server | Realistic physical ranges, but simulated in software |
| **48-Hour Energy Forecast** | **ESTIMATED** | Synthetic neural projection with widening error bands | Generated on request | Local Python server | Placeholder for future trained PyTorch / ONNX ML models |
| **Bifacial Albedo Gain** | **ESTIMATED** | `SatelliteInsights.jsx` rule-based heuristic | Real-time correlation | Computed in client | Formula estimate (+14.2%) based on surface snow reflection |

### Real-World Polar Constraints You Must Know
1. **The Polar Night (Winter Darkness):** From May to August in Antarctica, the sun never rises above the horizon. Visible optical satellite channels (MODIS True Color) will appear pitch black because there is no sunlight! In real life, polar stations rely on radar satellites (Synthetic Aperture Radar / SAR) or infrared channels during winter.
2. **Cloud Cover & Whiteouts:** Satellites cannot see through thick storm clouds. On stormy days, satellite images show swirling cloud tops rather than ground ice.
3. **No "Live Video" from Space:** Polar satellites orbit the Earth from pole to pole (polar sun-synchronous orbit). They fly over an Antarctic station only 1 to 2 times per day. Therefore, satellite imagery is always **archived daily passes**, never a real-time live webcam stream.

> **In one line:** Satellite imagery is 100% real from NASA; electrical telemetry and neural forecasts are realistic simulations clearly labeled as prototypes.

---

## 9. UI/UX Walkthrough

The ArcTos user interface follows a modern, dark/light polar design system inspired by mission-critical aerospace consoles (Stripe, Linear, and Vercel standards).

```mermaid
flowchart TD
    Login["Login Screen (/login)\noperator / arctos2026"] --> Shell["AppShell Layout\n(Sidebar + Topbar)"]
    Shell --> Overview["Overview Tab (/)\nSystem KPIs & Energy Mix"]
    Shell --> Monitoring["Live Monitoring Tab (/monitoring)\nSensor Health & Fault Injection"]
    Shell --> Forecasting["Forecasting Tab (/forecasting)\n48h Solar/Wind Projections"]
    Shell --> Loads["Load Management Tab (/loads)\n3 Tiers & Blizzard Trigger"]
    Shell --> Satellite["Satellite Monitoring Tab (/satellite)\nNASA Imagery & Capture"]
    Shell --> Alerts["Alerts Tab (/alerts)\nAlarm Feed & Acknowledgement"]
```

### Screen-by-Screen Tour

#### 1. Overview Page (`/`)
* **What you see:** Big clean numbers for Station Load, Solar Generation, Wind Generation, and Battery State of Charge (SoC).
* **Key Visuals:** A 24-hour stacked energy area chart showing how renewable energy offsets diesel fuel.
* **Interactive Element:** Station status pill displaying `NOMINAL`, `WARNING`, or `CRITICAL` with pulse indicator.

#### 2. Live Monitoring Page (`/monitoring`)
* **What you see:** A grid of 8 physical station sensors (anemometers, pyranometers, battery temperatures, diesel exhaust).
* **Behind the Scenes:** Operators can click **"Toggle Fault"** on any sensor. The system immediately simulates a hardware breakdown, changes the badge to red `FAULT`, alters the system health, and logs an alarm.

#### 3. Forecasting Page (`/forecasting`)
* **What you see:** 48-hour forward projections of solar PV, wind generation, and station demand.
* **Key Visuals:** Recharts area chart with shaded 95% confidence intervals that widen over time to reflect real-world forecast uncertainty.

#### 4. Load Management Page (`/loads`)
* **What you see:** The 3-Tier safety hierarchy.
* **Interactive Button: "Trigger Simulated Blizzard"**: 
  - When clicked, a high-contrast amber emergency banner appears.
  - Solar generation drops to near zero.
  - Tier 3 loads (saunas, vehicle chargers) are immediately shed.
  - Diesel generator automatically spins up in burst mode to prevent station freezing.

#### 5. Satellite Image Capture & Monitoring Page (`/satellite`)
* **Floating Glassmorphic Toolbar:** Positioned over the polar map with low-profile frosted glass aesthetics.
  - **Station Selector:** Choose between Bharati, Maitri, Himadri (Arctic), Concordia, or McMurdo.
  - **Layer Selector:** Choose True Color, VIIRS High Definition, False-Color Snow/Ice (Bands 7-2-1), or Sea Ice Concentration.
  - **Date Picker:** Choose historical observation dates.
  - **Action Button: "Compare Dates"**: Enables the split-screen swipe slider.
  - **Action Button: "Capture Image"**: Triggers camera flash and opens the export modal.
* **Interactive Polar Map:** Smooth drag, scroll-zoom, and station markers with glowing pulse rings.
* **Horizontal Date Scrubber:** 14-day history scrubber with a single-click **"Play Time-Lapse"** button that loops through days.
* **Environmental & Energy Insights Panel:** Correlates satellite albedo with live solar PV generation.

> **In one line:** Every screen is purposeful, responsive, and designed for high-stress polar environments with clear status indicators and zero visual clutter.

---

## 10. How to Run ArcTos (Beginner's Step-by-Step)

### Prerequisites
Make sure you have installed on your computer:
1. **Node.js** (version 18 or higher) — [Download Node.js](https://nodejs.org/)
2. **Python** (version 3.10 or higher) — [Download Python](https://python.org/)
3. **Git** — [Download Git](https://git-scm.com/)

---

### Step 1: Open Terminal in the Project Folder
Open your command prompt or terminal in the project directory:
```bash
cd ARCTOS
```

---

### Step 2: Start the Python Backend Server
1. Open a terminal window:
   ```bash
   cd backend
   pip install -r requirements.txt
   python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
   ```
2. You will see:
   ```
   INFO: Uvicorn running on http://127.0.0.1:8000
   INFO: Application startup complete.
   ```
3. You can verify it works by opening [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) in your browser to see the interactive Swagger API documentation.

---

### Step 3: Start the React Frontend Server
1. Open a **second** terminal window:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. You will see:
   ```
   VITE v5.4.2 ready in 350 ms
   ➜ Local: http://localhost:5173/
   ```
3. Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

---

### Step 4: Log In as Polar Station Operator
* **Demo Username:** `operator`
* **Demo Password:** `arctos2026`
*(Or click the "Fill Demo Operator Credentials" quick-login button on the login screen).*

---

### Common Troubleshooting Table

| Problem / Error | Cause | Beginner-Friendly Solution |
| :--- | :--- | :--- |
| `Cannot find module 'leaflet'` or build errors | Missing npm dependencies | In `frontend/`, run `npm install`. |
| Port 8000 already in use | Another program or old backend instance is running | Kill existing python process or run on port 8001: `uvicorn main:app --port 8001` (update `vite.config.js` proxy). |
| Satellite map appears black | Total darkness during polar winter | Pick an **Austral Summer** date (e.g., `2024-01-15`) from the presets or dropdown. |
| Backend terminal shows CORS errors | Accessing from an unusual host IP | FastAPI backend has `allow_origins=["*"]` configured; ensure you access through `localhost:5173`. |
| "Network Error" in frontend console | Backend server is not running | Start the backend in terminal 1. The frontend will still run in fallback mode regardless! |

> **In one line:** Running ArcTos is two commands: `uvicorn main:app --port 8000` in backend, and `npm run dev` in frontend.

---

## 11. How to Extend ArcTos (Simple Recipes)

### Recipe 1: How to Add a New Polar Station
Open `frontend/src/satellite-module/stationRegistry.js` and add an entry to the `POLAR_STATIONS` array:
```javascript
{
  id: 'HALLEY_VI',
  name: 'Halley VI Research Station',
  lat: -75.5833,
  lng: -26.6667,
  coordinatesFormatted: "75°35'00\"S, 26°40'00\"W",
  region: 'Brunt Ice Shelf, Antarctica',
  hemisphere: 'South',
  country: 'United Kingdom (BAS)',
  hasTelemetry: false,
  elevationMeters: 30,
  description: 'World-first relocatable polar research facility on hydraulic skis.',
}
```
*Save the file. The new station will immediately appear in the station dropdown and on the polar map!*

---

### Recipe 2: How to Add a New NASA GIBS Satellite Layer
Open `frontend/src/satellite-module/gibsService.js` and add to `SATELLITE_LAYERS`:
```javascript
{
  id: 'MODIS_Aqua_CorrectedReflectance_TrueColor',
  name: 'MODIS Aqua True Color',
  resolution: '250m',
  format: 'jpg',
  description: 'Afternoon polar pass from the NASA Aqua satellite.',
  category: 'Visible',
  tms: '250m',
  mercatorTms: 'GoogleMapsCompatible_Level9',
}
```
*Save the file. The new layer will appear in the satellite layer selector.*

---

### Recipe 3: How to Add a New Energy Insight Card
Open `frontend/src/satellite-module/SatelliteInsights.jsx` and add a new card in the JSX body:
```jsx
{/* Card: Sea Ice Edge Distance */}
<div className="p-3 rounded-lg bg-polar-50/80 dark:bg-polar-850/80 border border-polar-100 dark:border-polar-800 text-xs">
  <div className="flex items-center justify-between mb-1">
    <span className="font-semibold text-polar-800 dark:text-polar-200">
      Fast-Ice Stability
    </span>
    <span className="font-mono text-emerald-500 font-bold">STABLE</span>
  </div>
  <p className="text-[11px] text-polar-500">
    Land-fast ice perimeter intact up to 14 km seaward of the station promontory.
  </p>
</div>
```

> **In one line:** Adding stations, satellite layers, or energy insights takes just a few lines of clean, structured JavaScript.

---

## 12. Limitations and Future Scope

### Current Limitations (Honest Assessment)
1. **Simulated SCADA Telemetry:** The station energy numbers fluctuate realistically via mathematical formulas, but are not yet connected to real hardware PLCs in Antarctica.
2. **Synthetic Neural Forecast:** The 48-hour forecast is generated algorithmically with calibrated confidence intervals rather than an active PyTorch machine learning model.
3. **Optical Satellite Winter Blindness:** NASA optical satellite passes cannot see in the dark during polar winter months (May–August).
4. **Daily Satellite Refresh:** Imagery updates once daily, not by the minute or hour.

---

### Future Roadmap & Difficulty Ratings

| Planned Improvement | Difficulty | Description |
| :--- | :---: | :--- |
| **Sentinel-1 SAR Radar Imagery** | **Medium** | Ingest European Space Agency (ESA) Synthetic Aperture Radar (SAR) tiles. Radar shoots through darkness and clouds, solving the polar night problem. |
| **Active Machine Learning Model** | **Medium** | Train an LSTM/XGBoost model on historical Antarctic weather data from the British Antarctic Survey (BAS) or IMD, exporting to ONNX runtime. |
| **Automated Computer Vision Ice Segmentation** | **Hard** | Run client-side or server-side U-Net neural networks to automatically calculate sea ice crack percentage from satellite photos. |
| **Modbus / MQTT Hardware Ingestion** | **Medium** | Connect to physical microgrid industrial controllers (Schneider / Siemens SCADA) over Modbus TCP or MQTT message brokers. |
| **Encrypted Tactical PDF Dossier Export** | **Easy** | Generate automated expedition mission PDF reports including satellite photos, fuel projections, and weather warnings. |
| **Iridium Satellite SMS Paging** | **Medium** | Trigger automated satellite pager alerts to station leaders' handheld radios during severe blizzard warnings. |

> **In one line:** ArcTos has a solid architectural foundation today that is ready to scale into machine learning models and radar satellite streams tomorrow.

---

## 13. Quick Revision Cheat Sheet

### The Tech Stack in One Table
* **Frontend:** React 18 + Vite + Tailwind CSS + Leaflet (with Proj4 math) + Recharts + Lucide Icons.
* **Backend:** Python + FastAPI + Uvicorn + Pydantic.
* **Data:** NASA GIBS (real satellite tiles) + Python stochastic physical engine (simulated SCADA telemetry).

### The Entire Pipeline in 6 Lines
1. Python simulator computes solar, wind, diesel, and battery power balance.
2. React frontend polls the backend every 3.5 seconds to refresh gauges and charts.
3. If an operator triggers Blizzard mode, non-essential loads are shed automatically.
4. When an operator views Satellite Monitoring, the system detects latitude and applies Antarctic (EPSG:3031) or Arctic (EPSG:3413) polar projections.
5. High-resolution daily satellite tiles stream directly from NASA GIBS into Leaflet.
6. The operator can compare historical dates with a split-screen swipe slider and export watermarked mission images.

### The 10 Most Important Things to Remember
1. **ArcTos stands for Polar Energy Management System (P-EMS).**
2. **Target stations:** In support of India's *Bharati* and *Maitri* stations in Antarctica and *Himadri* in the Arctic.
3. **The Polar Problem:** Standard Google Maps (EPSG:3857) stretches the poles to infinity. ArcTos solves this using **EPSG:3031** and **EPSG:3413** Polar Stereographic projections.
4. **Satellite source:** Real open imagery from NASA GIBS (Global Imagery Browse Services).
5. **No live satellite video exists:** Satellites pass 1–2 times per day; all imagery is archived daily passes.
6. **Load Shedding:** 3 tiers. Tier 1 (Life Support) is NEVER cut; Tier 2 (Science) is put on hold; Tier 3 (Comfort) is shed during blizzards.
7. **Telemetry is simulated:** Power numbers and sensor readings are simulated via an advanced stochastic engine in Python.
8. **Offline Resilience:** If the Python backend restarts or drops, the React frontend automatically continues running using an internal fallback.
9. **Compare Dates Feature:** Uses CSS `clip-path` on two overlapping Leaflet tile layers with a draggable slider.
10. **Image Export:** Stamps an official mission watermark onto an offscreen canvas containing coordinates and NASA GIBS attribution.

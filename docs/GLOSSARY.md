# ArcTos Glossary: A to Z Technical Terms Explained

Every technical term, acronym, and concept used in the ArcTos project is explained below in simple, beginner-friendly English with real-life analogies.

---

## A

### Albedo
* **What it means:** The measure of how much sunlight a surface reflects back into space instead of absorbing it.
* **In ArcTos:** White Antarctic snow and ice have a very high albedo (~0.85 to 0.90), reflecting up to 90% of sunlight. This reflected light hits the backside of bifacial solar panels, boosting energy generation.
* **Analogy:** Wearing a white t-shirt on a hot sunny day keeps you cooler than wearing a black t-shirt because white reflects sunlight.

### Anemometer
* **What it means:** A meteorological instrument that measures wind speed and direction.
* **In ArcTos:** Sensor `sens_anemometer` simulates an ultrasonic anemometer on the 10-meter meteorological mast at Bharati Station.
* **Analogy:** A digital speedometer for the wind.

### API (Application Programming Interface)
* **What it means:** A standardized communication bridge that allows two computer programs to talk to each other and exchange information.
* **In ArcTos:** The React web frontend uses HTTP calls (`fetch`) to request energy metrics from the FastAPI backend at `/api/system/status`.
* **Analogy:** A waiter at a restaurant who takes your order from the dining table, carries it to the kitchen, and brings your food back.

### ASGI (Asynchronous Server Gateway Interface)
* **What it means:** A modern Python standard that allows web servers to handle multiple incoming requests simultaneously without blocking.
* **In ArcTos:** Uvicorn acts as the ASGI server that runs the FastAPI backend application.
* **Analogy:** A supermarket checkout with multiple self-service lanes moving at once, rather than one slow single cashier.

### Autoprefixer
* **What it means:** A developer build tool that automatically adds CSS vendor prefixes (like `-webkit-` or `-moz-`) to stylesheet rules so modern styles work properly across all web browsers.
* **In ArcTos:** Configured in `postcss.config.js` to ensure Tailwind styles render properly on Chrome, Firefox, Safari, and Edge.

---

## B

### BESS (Battery Energy Storage System)
* **What it means:** Heavy-duty rechargeable battery banks (often Lithium Iron Phosphate, $\text{LiFePO}_4$) housed in climate-controlled shipping containers.
* **In ArcTos:** BESS buffers renewable energy. When wind and solar generate excess power, the battery charges. When the sun goes down or winds die, the battery discharges to keep the station warm.
* **Analogy:** A home power bank, but scaled up to the size of a shipping truck to power a mini city.

### Bifacial Solar Panels
* **What it means:** Solar panels that have photovoltaic cells on both the front and the back faces.
* **In ArcTos:** The front face absorbs direct sunlight from the sky, while the back face absorbs sunlight reflected off the surrounding snow and ice (albedo).
* **Analogy:** Two-sided sunglasses that capture ambient light from both front and behind.

### Blizzard
* **What it means:** A severe polar snowstorm characterized by high sustained winds (exceeding 56 km/h / 15 m/s), extreme cold, and near-zero visibility (whiteout).
* **In ArcTos:** The dashboard includes an emergency "Trigger Simulated Blizzard" switch that sheds non-critical power loads and activates backup generators.

---

## C

### Canvas (HTML5 Canvas)
* **What it means:** A web browser element that lets programs draw graphics, shapes, text, and images pixel by pixel using JavaScript.
* **In ArcTos:** `SatelliteCaptureModal.jsx` draws satellite photos onto an offscreen canvas to stamp an official mission watermark banner before saving the PNG file.
* **Analogy:** A digital drawing easel that creates an image file in computer memory.

### Clip-Path (CSS)
* **What it means:** A CSS styling property that cuts out a specific visible region of an HTML element, hiding the rest.
* **In ArcTos:** Used by the Compare Dates split slider. Layer A is clipped on the right, and Layer B is clipped on the left, creating a seamless draggable before/after comparison.
* **Analogy:** Placing an adjustable cardboard stencil over a photo so you only see half of it.

### CORS (Cross-Origin Resource Sharing)
* **What it means:** A browser security mechanism that restricts a web page from requesting data or images from a different domain or server unless permitted.
* **In ArcTos:** Configured in `backend/main.py` using `CORSMiddleware` so the React frontend on port `5173` can freely communicate with the backend on port `8000`.

### CRS (Coordinate Reference System)
* **What it means:** A mathematical system that uses coordinates (numbers) to determine unique physical positions on the surface of the Earth.
* **In ArcTos:** We switch between `EPSG:3031` (Antarctica), `EPSG:3413` (Arctic), and `EPSG:3857` (Mercator).
* **Analogy:** A city street grid system (5th Avenue & 42nd Street), but wrapped mathematically around a curved planet.

---

## D

### Desalination Plant
* **What it means:** Industrial equipment that removes salt and minerals from seawater to produce fresh drinking water.
* **In ArcTos:** Part of Tier 3 Auxiliary loads (`l3_desal`). During an emergency blizzard, water makers are turned off to conserve electricity because freshwater tanks can last several days.

### Diurnal Cycle
* **What it means:** Any pattern that repeats every 24 hours due to the rotation of the Earth (such as day and night).
* **In ArcTos:** During Antarctic summer, solar generation follows a diurnal sine curve, peaking at solar noon (around 12:00 to 14:00) and dropping at midnight.

---

## E

### EPSG:3031 (Antarctic Polar Stereographic)
* **What it means:** The international standard cartographic coordinate system for Antarctica (south of 60°S latitude).
* **In ArcTos:** Renders Bharati, Maitri, and McMurdo stations as if viewing Antarctica directly from above the South Pole without shape distortion.

### EPSG:3413 (Arctic Polar Stereographic)
* **What it means:** The international standard cartographic coordinate system for the Arctic, Greenland, and Svalbard (north of 60°N latitude).
* **In ArcTos:** Used when viewing India's *Himadri* station in Ny-Ålesund, Svalbard.

### EPSG:3857 (Web Mercator)
* **What it means:** The standard flat map projection used by Google Maps and OpenStreetMap for equatorial and temperate regions.
* **In ArcTos:** Used as a fallback for non-polar regions, but deliberately avoided for polar stations because it severely distorts polar geometry.

---

## F

### False-Color Satellite Imagery (Bands 7-2-1)
* **What it means:** A satellite image where invisible wavelengths (like shortwave infrared) are rendered in visible colors (red, green, blue) on screen.
* **In ArcTos:** Band 7-2-1 renders snow and ice as bright cyan/blue, while liquid water clouds appear white. This allows operators to easily tell the difference between snow on the ground and clouds in the sky.
* **Analogy:** Thermal night-vision goggles that color warm human bodies bright red and cold walls blue.

### FastAPI
* **What it means:** A modern, high-speed Python web framework for building APIs with automatic type validation and interactive documentation.
* **In ArcTos:** Powers the entire backend service, serving real-time telemetry endpoints and managing station simulation states.

---

## G

### GIBS (Global Imagery Browse Services)
* **What it means:** NASA’s open-access cloud system that provides full-resolution, daily satellite imagery of Earth in standardized web map tiles.
* **In ArcTos:** The satellite module connects directly to NASA GIBS servers to stream daily MODIS and VIIRS satellite passes at zero cost.

### Glassmorphism
* **What it means:** A modern UI design trend featuring semi-transparent backgrounds with a soft frosted-glass blur (`backdrop-filter: blur()`).
* **In ArcTos:** Used on floating map toolbars and insight cards so the rich satellite terrain underneath remains subtly visible.

---

## H

### HMR (Hot Module Replacement)
* **What it means:** A developer tool feature that instantly updates code in the running web browser without reloading the page or losing current state.
* **In ArcTos:** Powered by Vite during local development.

---

## J

### JSON (JavaScript Object Notation)
* **What it means:** A lightweight, human-readable text format for storing and exchanging structured data between computers.
* **In ArcTos:** All communication between Python and React uses JSON (e.g., `{ "solar_kw": 34.2, "status": "NOMINAL" }`).
* **Analogy:** A standard filled-out government form where every box has a clear label and an answer.

---

## K

### Katabatic Wind
* **What it means:** Extremely high-density, cold air that gathers atop the high Antarctic ice plateau (over 3,000m high) and rushes downhill toward the coast under the force of gravity.
* **In ArcTos:** Bharati and Maitri stations experience frequent katabatic winds (often exceeding 20–35 m/s), which drive the station's wind turbines.
* **Analogy:** Water rushing over a steep waterfall, but made of invisible freezing cold air.

### KPI (Key Performance Indicator)
* **What it means:** Crucial statistical figures that show the overall health and status of an organization or system at a glance.
* **In ArcTos:** The four top KPIs are **Total Load (kW)**, **Solar Yield (kW)**, **Wind Yield (kW)**, and **Battery SoC (%)**.

---

## L

### Leaflet
* **What it means:** A popular, lightweight open-source JavaScript library for interactive web maps.
* **In ArcTos:** The core rendering engine inside `SatelliteMap.jsx` that handles panning, zooming, tile stitching, and station markers.

### LIDAR (Light Detection and Ranging)
* **What it means:** An optical remote sensing technology that measures distances and atmospheric layers by illuminating targets with pulsed laser light.
* **In ArcTos:** Tier 2 science equipment includes an atmospheric LIDAR (`l2_lidar`) drawing 8.0 kW of electricity to study polar clouds and ozone.

### Load Shedding
* **What it means:** Deliberately turning off electricity to certain non-essential devices when total power demand exceeds available supply, preventing a total grid collapse.
* **In ArcTos:** Organizes power into 3 Tiers. During blizzards, Tier 3 (comfort) and Tier 2 (science) are shed to protect Tier 1 (life support).
* **Analogy:** Throwing heavy cargo overboard from an overloaded boat during a storm so the boat does not sink.

### Lucide React
* **What it means:** A modern, customizable SVG icon collection packaged as React components.
* **In ArcTos:** Provides consistent, high-contrast symbols for batteries, suns, wind turbines, snowflakes, cameras, and alert shields.

---

## M

### Microgrid
* **What it means:** A self-sufficient energy network that generates, stores, and distributes its own electricity locally without being connected to a national power grid.
* **In ArcTos:** Antarctic stations are islanded microgrids surrounded by thousands of kilometers of ocean and ice.

### MODIS (Moderate Resolution Imaging Spectroradiometer)
* **What it means:** A key scientific instrument aboard NASA's *Terra* and *Aqua* polar-orbiting satellites.
* **In ArcTos:** We stream MODIS True Color and Snow/Ice Band 7-2-1 tiles at 250-meter ground resolution.

### Mock Data
* **What it means:** Artificial, simulated data used during software development and testing to mimic the behavior of real physical hardware before sensors are connected.
* **In ArcTos:** `mock_data.py` generates realistic power curves and sensor readings.

---

## N

### NASA (National Aeronautics and Space Administration)
* **What it means:** The civil space program of the United States government, which operates polar Earth-observing satellites and provides free global data.
* **In ArcTos:** Primary source of real satellite imagery.

### NCAOR / MoES
* **What it means:** **National Centre for Polar and Ocean Research**, an autonomous research institute under India's **Ministry of Earth Sciences (MoES)**.
* **In ArcTos:** Operates the Indian Antarctic research stations *Bharati* and *Maitri*, as well as *Himadri* in the Arctic.

---

## P

### P-EMS (Polar Energy Management System)
* **What it means:** The official subtitle of ArcTos — specialized software designed to automate and monitor renewable generation, battery storage, and life-critical heating in polar climates.

### Polar Day (Midnight Sun)
* **What it means:** A natural phenomenon during polar summer where the sun remains above the horizon for 24 continuous hours.
* **In ArcTos:** Occurs from November to February at Bharati Station, allowing round-the-clock solar PV generation.

### Polar Night
* **What it means:** A natural phenomenon during polar winter where the sun remains below the horizon for weeks or months at a time, resulting in continuous darkness.
* **In ArcTos:** During polar night (May to August in Antarctica), solar generation is zero, and optical satellites cannot see the ground.

### Proj4 / Proj4Leaflet
* **What it means:** Comprehensive mathematical libraries that translate geographical coordinates (latitude/longitude) between different map projections.
* **In ArcTos:** Proj4 translates polar station coordinates into meter offsets for EPSG:3031 and EPSG:3413.

### Pyranometer
* **What it means:** A specialized scientific sensor that measures solar radiation flux density (sunlight energy) in Watts per square meter ($\text{W/m}^2$).
* **In ArcTos:** Sensor `sens_pyranometer` simulates a Kipp & Zonen CMP21 secondary standard pyranometer on the roof array.

---

## R

### React
* **What it means:** An open-source JavaScript library developed by Meta for building user interfaces out of reusable, componentized building blocks.
* **In ArcTos:** The foundation of the entire frontend web application.

### Recharts
* **What it means:** A declarative data visualization library built with React and SVG.
* **In ArcTos:** Renders the stacked 24h energy area chart and the 48h confidence band forecast chart.

---

## S

### SCADA (Supervisory Control and Data Acquisition)
* **What it means:** An industrial control system architecture used to monitor and automate physical machines, utility grids, and facility equipment.
* **In ArcTos:** ArcTos acts as the high-level SCADA visualization dashboard for the research station's electrical microgrid.

### SoC (State of Charge)
* **What it means:** The available electrical capacity remaining in a battery, expressed as a percentage from 0% (empty) to 100% (full).
* **In ArcTos:** The BESS gauge tracks battery SoC to ensure the station has sufficient backup reserves before storms arrive.
* **Analogy:** The battery percentage icon in the top corner of your smartphone screen.

### Stochastic
* **What it means:** Having a random probability distribution or pattern that can be analyzed statistically but cannot be predicted precisely.
* **In ArcTos:** The simulator introduces stochastic fluctuations (sine waves and micro-jitters) so energy readings look and feel like genuine live physical sensors.

---

## T

### Tailwind CSS
* **What it means:** A utility-first CSS framework that provides single-purpose styling classes (like `p-4`, `flex`, `rounded-lg`) directly inside HTML/JSX.
* **In ArcTos:** Handles all styling, dark/light theme switching, responsive grids, and custom polar color palettes.

### Telemetry
* **What it means:** The automated remote collection and transmission of data from sensors and instruments to a monitoring station.
* **In ArcTos:** All sensor readings, voltages, temperatures, and power outputs sent from the station to the dashboard.

### Tile Matrix Set (TMS)
* **What it means:** A structured grid of map tiles at various zoom levels defined by an origin, resolution, and coordinate system.
* **In ArcTos:** NASA GIBS uses the `250m` tile matrix set for high-resolution polar stereographic satellite layers.

---

## U

### Uvicorn
* **What it means:** A lightning-fast, production-grade web server implementation for Python asynchronous frameworks.
* **In ArcTos:** Serves the FastAPI application on port `8000`.

---

## V

### VIIRS (Visible Infrared Imaging Radiometer Suite)
* **What it means:** A next-generation scanning radiometer aboard the NASA/NOAA *Suomi NPP* and *NOAA-20* weather satellites.
* **In ArcTos:** Delivers crisp 375-meter resolution daily satellite imagery selectable in the layer dropdown.

### Vite
* **What it means:** A modern, blazing-fast frontend build tool and local development server.
* **In ArcTos:** Bundles JavaScript, JSX, and CSS, providing instant hot reloads during coding and optimized minification for production.

---

## W

### Whiteout
* **What it means:** A severe polar weather condition where snow cover, blizzard winds, and low overcast clouds blend together completely, erasing shadows, the horizon, and all depth perception.
* **In ArcTos:** Reflected in weather condition badges during simulated blizzard states.

### WMTS (Web Map Tile Service)
* **What it means:** An open international standard protocol for serving pre-rendered, geo-referenced map tiles over the web.
* **In ArcTos:** The exact protocol used to fetch satellite images from NASA GIBS into Leaflet.

### WVS API (Worldview Snapshots API)
* **What it means:** NASA Earthdata's dedicated image export service (`wvs.earthdata.nasa.gov`) that renders high-definition bounding-box snapshots of satellite data.
* **In ArcTos:** Powers the **Capture Image** modal to retrieve clean PNG images of station surroundings for export.

---

## X

### XGBoost / LSTM
* **What it means:** Advanced machine learning algorithms: **XGBoost** (Extreme Gradient Boosting for tabular data) and **LSTM** (Long Short-Term Memory neural networks for time-series forecasting).
* **In ArcTos:** The 48-hour forecasting screen simulates the output of these models with calibrated confidence intervals.

---

> **In one line:** This glossary defines every technical term in ArcTos in plain English with real-life analogies so anyone can understand the system.

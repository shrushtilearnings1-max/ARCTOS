# ArcTos: Pitch Scripts, Demo Guide & 30+ Judge Q&As

A complete preparation manual for presenting, demoing, and defending the **ArcTos Polar Energy Management System (P-EMS)** and **Satellite Monitoring Module** to judges, teammates, and non-technical audiences.

---

## Part 1: The 2-Minute Elevator Pitch

*(Practice reading this aloud at a calm, confident pace. Target duration: ~110 seconds).*

> "Good morning/afternoon, judges!
>
> Imagine working in Antarctica. Outside, temperatures drop to **-45°C**, and sudden blizzard winds exceed **120 kilometers per hour**. You are thousands of kilometers from civilization, running on an isolated electrical microgrid powered by solar arrays, wind turbines, battery banks, and backup diesel generators. 
>
> If your power grid fails in that cold, life-support heating dies within hours. Decades of climate research are destroyed, and human lives are in immediate danger. Shipping diesel fuel across frozen seas by icebreaker is extremely expensive and environmentally damaging, so stations must maximize clean renewable energy without ever risking a blackout.
>
> Welcome to **ArcTos** — the Polar Energy Management System and Satellite Monitoring Dashboard.
>
> ArcTos is a mission control platform built specifically for polar research facilities like India's **Bharati** and **Maitri** stations in Antarctica and **Himadri** in the Arctic.
>
> ArcTos does three critical things:
> 1. **Live Microgrid Orchestration:** It tracks real-time power generation and battery reserves. When extreme blizzards strike, its automated **3-Tier Load Shedding** instantly shuts off non-essential equipment — like saunas and electric vehicle chargers — to protect life-critical oxygen and heating.
> 2. **NASA Polar Satellite Intelligence:** Standard web maps like Google Maps break down at the poles because of mathematical distortion. ArcTos integrates directly with NASA's Earth-observing satellites in native **Antarctic and Arctic polar stereographic projections (EPSG:3031 & 3413)**. Operators can view real, daily satellite passes, track sea ice fractures, and correlate snow reflectance with solar panel yields.
> 3. **Tactical Mission Exports & Time-Lapse:** Operators can compare seasonal ice changes side-by-side with a draggable swipe slider and export official watermarked satellite imagery directly to polar expedition headquarters.
>
> With ArcTos, remote research stations can cut fossil fuel dependence, survive extreme polar weather, and keep vital polar science alive. 
>
> Thank you! We would love to walk you through a quick live demonstration."

---

## Part 2: The 5-Minute Live Demo Script

Follow this step-by-step guide during a live presentation. Have the dashboard open in your browser at `http://localhost:5173/`.

---

### Step 1: The Overview Dashboard (0:00 – 1:00)
* **What you do on screen:** Start on the **Overview** page (`/`).
* **What you say:**
  > "This is the ArcTos mission control console for Bharati Station in East Antarctica. Right at the top, you see our key operational metrics: current station load, solar generation, wind turbine output, and battery state of charge. 
  > 
  > Notice the 24-hour stacked energy chart. During midday, high-albedo solar and steady katabatic winds generate 100% of the station's electricity, allowing the diesel generators to stay in standby mode. This saves thousands of liters of Arctic fuel daily."

---

### Step 2: The Emergency Blizzard Simulation (1:00 – 2:00)
* **What you do on screen:** Click **Load Management** (`/loads`) on the sidebar. Point out the 3 Tiers. Then click the **"Trigger Simulated Blizzard"** button.
* **What you say:**
  > "Now, let’s see what happens during an Antarctic crisis. Outside, a severe katabatic blizzard strikes. I will trigger our simulated storm protocol.
  >
  > Immediately, an emergency alert banner flashes. Look at what happens to the electrical load:
  > - **Tier 1 (Life Support):** Habitat heating and oxygen generation remain 100% powered.
  > - **Tier 2 (Science Labs):** Enters an Eco-Hold mode to preserve deep ice-core cryo-vaults.
  > - **Tier 3 (Auxiliary Comfort):** The sauna, radiant floor heating, and snowmobile chargers are automatically shed.
  > 
  > At the same time, the backup diesel generator spins up in Burst Mode to buffer the grid. The station survives without manual panic."

---

### Step 3: Switching to Satellite Image Monitoring (2:00 – 3:30)
* **What you do on screen:** Click **Satellite Monitoring** (`/satellite`) on the sidebar.
* **What you say:**
  > "Now, let’s look at our newest module: Satellite Image Capture & Monitoring.
  >
  > Most mapping software uses Web Mercator, which stretches Antarctica into an unrecognizable white ribbon. ArcTos solves this cartographic challenge:
  > - For Antarctic stations like Bharati, it automatically renders the map in **EPSG:3031 South Polar Stereographic projection**, looking straight down at the continent.
  > - If I switch our station dropdown to **Himadri** in the Arctic, the projection dynamically recalculates into **EPSG:3413 North Polar Stereographic**.
  >
  > These are real satellite tiles streamed live from **NASA GIBS**. We can select true-color optical passes, or false-color bands that distinguish ground ice from clouds."

---

### Step 4: Compare Dates & 14-Day Time-Lapse (3:30 – 4:15)
* **What you do on screen:** Click **Compare Dates**. Drag the horizontal split handle left and right. Then click **Play Time-Lapse** on the bottom scrubber.
* **What you say:**
  > "Here, I’ve activated **Compare Dates**. With this draggable slider, scientists can compare two historical satellite passes side-by-side to track sea ice breakup and shelf calving.
  >
  > On the bottom timeline scrubber, I can click **Play Time-Lapse**, and the system automatically advances day-by-day, letting operators watch ice pack movements over the past two weeks."

---

### Step 5: Environmental Insights & Image Capture (4:15 – 5:00)
* **What you do on screen:** Show the floating **Satellite Insights** panel. Then click **Capture Image**. In the modal, click **Download Image**.
* **What you say:**
  > "In this floating insights panel, ArcTos links satellite albedo with real-time solar PV yield, estimating a +14.2% bifacial power surge from ground snow reflection.
  >
  > When an operator needs to file a weather report, they click **Capture Image**. A camera shutter animation fires, and ArcTos fetches a high-definition snapshot from NASA, paints an official mission watermark with coordinates, date, and NASA attribution onto an offscreen canvas, and lets us download a verified PNG image.
  >
  > That is ArcTos: a reliable, resilient polar operations platform built for extreme frontiers."

---

## Part 3: 30+ Likely Judge Questions and Answers

These are realistic questions that judges, professors, and technical evaluators will ask. Each answer is direct, honest, and easy to explain.

---

### Category A: Architecture & Tech Stack

#### Q1: "Why did you build ArcTos as a decoupled frontend and backend rather than an all-in-one app?"
**Answer:** "Modularity and reliability. In polar stations, communication networks can be intermittent. By decoupling a React frontend from a Python FastAPI backend, our user interface can continue running even if the backend is restarting. Furthermore, satellite imagery is streamed directly from NASA's high-speed CDN to the client's browser, preventing heavy image downloads from choking the local station server."

#### Q2: "Why did you choose FastAPI over Flask or Django?"
**Answer:** "FastAPI is asynchronous, extremely fast, and has built-in data validation using Pydantic. It also automatically generates interactive OpenAPI documentation (`/docs`), making it easy to test endpoints during development."

#### Q3: "What state management do you use in React?"
**Answer:** "We use native React Context (`SystemContext` and `AuthContext`). For our application size, React Context is clean, lightweight, and avoids the unnecessary boilerplate of heavy external libraries like Redux."

#### Q4: "What happens if the Python backend crashes or goes offline?"
**Answer:** "Our frontend API client (`api.js`) contains an intelligent resilience layer. If an HTTP request fails, it catches the error and activates a local state machine fallback. The gauges and charts continue to update smoothly without crashing the dashboard."

#### Q5: "How are styles scoped so the new satellite module doesn't break existing dashboard styles?"
**Answer:** "We followed strict CSS namespacing. Every style rule for the satellite module uses the `.arctos-sat-*` prefix in `satellite.css`, and we never modified global stylesheets. This guarantees zero visual leaks."

---

### Category B: Polar Realities & Map Projections

#### Q6: "Why can't you just use standard Google Maps for Antarctica?"
**Answer:** "Google Maps uses the Web Mercator projection (EPSG:3857). Mercator mathematically stretches the North and South poles to infinity. On Google Maps, Antarctica looks like an enormous, distorted white stripe stretched across the bottom of the screen, and you cannot view the South Pole. ArcTos uses **EPSG:3031**, which looks straight down onto Antarctica like a circular clock face, preserving real geographical shapes and distances."

#### Q7: "What is EPSG:3031 and EPSG:3413?"
**Answer:** "They are official international cartographic projections:
* **EPSG:3031** is South Polar Stereographic for Antarctica.
* **EPSG:3413** is North Polar Stereographic for the Arctic and Greenland.
ArcTos automatically selects the right one based on the station's latitude."

#### Q8: "What is the 'Polar Night', and how does it affect satellite images?"
**Answer:** "During polar winter (May to August in Antarctica), the sun never rises. Visible-light satellite cameras (like MODIS True Color) cannot see through darkness, so those photos appear black. That is why ArcTos provides seasonal daylight presets (Austral Summer) and includes false-color ice bands (Bands 7-2-1). In our future roadmap, we plan to add radar satellites (SAR), which see through darkness."

#### Q9: "Why doesn't the satellite view show live streaming video?"
**Answer:** "In real life, Earth-observing satellites orbit from pole to pole and fly over any specific polar station only once or twice a day. There is no such thing as continuous live satellite video over Antarctica. ArcTos is honest about this: we clearly label all satellite data as 'Archived pass' with the exact date, never faking a 'live webcam'."

#### Q10: "What are Katabatic Winds?"
**Answer:** "Katabatic winds are heavy, freezing cold air masses that slide downhill from the 3,000-meter-high Antarctic plateau toward the coast under gravity. They can accelerate to over 150 km/h with little warning, creating instant blizzards. ArcTos monitors these winds via ultrasonic mast anemometers."

---

### Category C: NASA Satellite Integration

#### Q11: "Where do the satellite images actually come from?"
**Answer:** "They stream directly from **NASA GIBS** (Global Imagery Browse Services) and the **NASA Earthdata WVS API**. NASA operates these public, open-access servers for scientific research."

#### Q12: "Do you have to pay for NASA GIBS or use an API key?"
**Answer:** "No. NASA GIBS is completely free, open to the public, and does not require an API key or authentication tokens."

#### Q13: "What is a WMTS tile?"
**Answer:** "WMTS stands for Web Map Tile Service. Instead of sending a massive 50-gigabyte photo of Earth, NASA cuts satellite imagery into a pyramid of tiny 512×512 pixel image squares called tiles. As you pan and zoom, your browser downloads only the few tiles currently visible on your screen."

#### Q14: "What is the resolution of the satellite photos?"
**Answer:** "The NASA MODIS and VIIRS satellite layers we use provide resolutions of **250 meters to 375 meters per pixel**. This is ideal for viewing regional ice shelves, sea ice fracturing, and weather fronts, though not fine enough to see individual people or small tents on the ground."

#### Q15: "How does the 'Compare Dates' swipe feature work?"
**Answer:** "We render two overlapping Leaflet tile layers: Date A and Date B. When the user drags the split slider, we use modern CSS `clip-path` to cut Layer A on the right and Layer B on the left. It's GPU-accelerated and smooth."

---

### Category D: Electrical Microgrid & Load Management

#### Q16: "What are the 3 load tiers in your load shedding system?"
**Answer:** 
- **Tier 1 (Non-Sheddable Life Support):** Oxygen scrubbers, habitat heating, medical bay, and emergency satellite comms (26.5 kW). This tier is NEVER turned off.
- **Tier 2 (Sheddable Science):** LIDAR lasers, deep ice-core cryo-vaults (-80°C), and wet labs (21.0 kW). Can be placed on an Eco-Hold mode during storms.
- **Tier 3 (Auxiliary Comfort):** Sauna, snowmobile fast chargers, and secondary radiant heat (16.5 kW). This tier is shed immediately during power deficits."

#### Q17: "Why is sauna and snowmobile charging in Tier 3?"
**Answer:** "Human morale and recreation are important on long polar expeditions, but during an emergency power loss, heating the habitat and powering oxygen generators takes absolute priority over heating a sauna or charging utility vehicles."

#### Q18: "What happens to the Battery Energy Storage System (BESS) during a storm?"
**Answer:** "When solar yields drop during a blizzard, the BESS discharges power to buffer the microgrid, while backup diesel generators spin up. ArcTos tracks battery State of Charge (SoC) and internal battery pod temperatures to ensure the lithium cells don't freeze."

#### Q19: "Why not just run diesel generators all the time?"
**Answer:** "Diesel fuel in Antarctica costs upwards of \$10 to \$20 per liter when you factor in icebreaker shipping, helicopter logistics, and storage bladders. Burning excessive fuel also leaves soot on snow, accelerating glacial melt. ArcTos minimizes diesel runtime by maximizing wind and solar."

---

### Category E: Data Honesty & Simulation

#### Q20: "Is the microgrid power data real or simulated?"
**Answer:** "It is simulated data generated by our Python simulator (`mock_data.py`). Because physical research stations in Antarctica are thousands of miles away, we simulate realistic physical variations using harmonic sine functions and random micro-jitters."

#### Q21: "Is the 48-hour energy forecast a real trained Machine Learning model?"
**Answer:** "In this prototype, it is an algorithmic synthetic forecast with calibrated 95% confidence intervals that model the diurnal solar curve and katabatic wind waves. In our next phase, we plan to plug in an ONNX model trained on historical Antarctic weather data."

#### Q22: "What parts of the project use 100% REAL data?"
**Answer:** 
1. The **satellite imagery tiles** and **snapshot downloads** are 100% real, streamed directly from NASA's satellites.
2. The **station coordinates, regions, and elevations** are real, taken from official NCAOR and COMNAP polar expedition records."

#### Q23: "What is 'Bifacial Albedo Gain', and why is it marked as estimated?"
**Answer:** "Bifacial solar panels produce extra power from light reflected off ground snow. We compute an estimated gain (+14.2%) based on typical Antarctic snow albedo (0.88). We explicitly label this as 'Estimated' on the card to maintain scientific honesty."

---

### Category F: Failure Modes & Edge Cases

#### Q24: "What happens if a user selects a date when the satellite was covered by clouds?"
**Answer:** "The map will faithfully display the swirling cloud tops as captured by the satellite. To help users find clear images, our timeline includes preset bookmarks for optimal Austral summer daylight passes."

#### Q25: "How does the Image Capture modal handle browser CORS restrictions?"
**Answer:** "In modern browsers, if cross-origin security prevents canvas pixel reading, the modal catches the error gracefully and provides a direct fallback button that downloads the official NASA snapshot or opens it directly in NASA Earthdata."

#### Q26: "How did you prevent React 18 StrictMode from causing Leaflet 'Map container already initialized' errors?"
**Answer:** "In `SatelliteMap.jsx`, before creating a new map instance, we check if `mapContainerRef.current._leaflet_id` exists and clear it. In the `useEffect` cleanup return function, we call `map.remove()` and reset the container ID. This completely eliminates re-initialization crashes."

#### Q27: "What if an unexpected error occurs inside Leaflet?"
**Answer:** "We wrapped the satellite module in a custom React `SatelliteErrorBoundary`. If an error ever occurs within Leaflet, an isolated diagnostic card appears with a 'Re-initialize' button, and the rest of the microgrid dashboard continues running unaffected."

---

### Category G: Project Impact & Future Scope

#### Q28: "Who would buy or use ArcTos in the real world?"
**Answer:** "Polar expedition authorities like India's **NCAOR / MoES**, the British Antarctic Survey (BAS), the Australian Antarctic Division (AAD), and the US Antarctic Program (USAP), as well as remote off-grid mining and military microgrids in Northern Canada and Alaska."

#### Q29: "What is the single most important next feature you would build?"
**Answer:** "Integrating **Sentinel-1 Synthetic Aperture Radar (SAR)** imagery from the European Space Agency (ESA). Radar satellites shoot radio beams through darkness and storm clouds, giving polar stations 24/7 visibility even during the deep polar night."

#### Q30: "How difficult would it be to connect ArcTos to real physical station sensors?"
**Answer:** "Straightforward. Real station sensors use industrial protocols like **Modbus TCP** or **BACnet/IP**. We would simply add a Python Modbus client in the backend that writes incoming sensor registers into our existing FastAPI data structures, without needing to change any frontend code."

---

> **In one line:** This document gives you pitch scripts, demo guides, and answers to every question judges will ask — completely grounded in the real code.

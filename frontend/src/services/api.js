/**
 * ARCTOS API Client & Resilience Layer
 * Connects to FastAPI backend (/api/...) with an intelligent fallback
 * state machine so the frontend remains 100% functional even if the backend
 * service is temporarily offline or restarting.
 */

const API_BASE = '/api';

// Local Fallback State (used only if backend network request fails)
const fallbackState = {
  blizzardActive: false,
  manualOverrideActive: false,
  sensors: [
    { id: 'sens_anemometer', name: 'Mast A Ultrasonic Anemometer', type: 'METEOROLOGY', location: 'North Ridge Met Mast (10m)', unit: 'm/s', base_value: 18.4, current_value: 18.4, status: 'NORMAL', is_fault_simulated: false },
    { id: 'sens_pyranometer', name: 'CMP21 Precision Pyranometer', type: 'SOLAR_RADIATION', location: 'Main Station Roof Array', unit: 'W/m²', base_value: 415.0, current_value: 415.0, status: 'NORMAL', is_fault_simulated: false },
    { id: 'sens_bess_temp', name: 'BESS Rack 2 LiFePO4 Thermal Core', type: 'THERMAL_STORAGE', location: 'Battery Enclosure Pod Alpha', unit: '°C', base_value: 18.2, current_value: 18.2, status: 'NORMAL', is_fault_simulated: false },
    { id: 'sens_exhaust_temp', name: 'CAT 120kW DG-1 Exhaust Temp', type: 'GENERATOR', location: 'Auxiliary Powerhouse Bay 1', unit: '°C', base_value: 348.0, current_value: 348.0, status: 'NORMAL', is_fault_simulated: false },
    { id: 'sens_glycol_loop', name: 'Habitat Glycol Heat Loop Exchanger', type: 'HVAC_THERMAL', location: 'Central Utility Spine', unit: '°C', base_value: 64.1, current_value: 64.1, status: 'NORMAL', is_fault_simulated: false },
    { id: 'sens_bus_freq', name: '415V Central Inverter Frequency', type: 'ELECTRICAL_GRID', location: 'Main Microgrid Switchboard', unit: 'Hz', base_value: 50.02, current_value: 50.02, status: 'NORMAL', is_fault_simulated: false },
    { id: 'sens_dc_voltage', name: 'Common DC Bus Voltage', type: 'ELECTRICAL_GRID', location: 'BESS Bi-directional Inverter', unit: 'V', base_value: 651.5, current_value: 651.5, status: 'NORMAL', is_fault_simulated: false },
    { id: 'sens_fuel_reserve', name: 'Arctic Aviation Kerosene Tank 1', type: 'FUEL_STORAGE', location: 'Bunkered Fuel Bladder East', unit: '%', base_value: 89.2, current_value: 89.2, status: 'NORMAL', is_fault_simulated: false }
  ],
  alerts: [
    { id: 'alt_001', timestamp: new Date(Date.now() - 18 * 60000).toISOString(), severity: 'INFO', title: 'BESS Thermal Conditioning Active', description: 'Battery Enclosure Pod Alpha internal glycol circulation engaged to maintain +18°C.', source: 'BESS Subsystem', acknowledged: true },
    { id: 'alt_002', timestamp: new Date(Date.now() - 45 * 60000).toISOString(), severity: 'INFO', title: 'Solar Bifacial Albedo Surge', description: 'Snow surface reflection boosted bifacial PV yield by +14.2% above baseline.', source: 'Solar Array Inverter', acknowledged: true },
    { id: 'alt_003', timestamp: new Date(Date.now() - 132 * 60000).toISOString(), severity: 'WARNING', title: 'Katabatic Wind Gust Alert', description: 'Sustained gusts detected exceeding 25.5 m/s at 10m Met Mast. Wind turbine yaw locks adjusted.', source: 'Mast A Anemometer', acknowledged: false }
  ],
  loadTiers: [
    {
      id: 'tier_1', name: 'Tier 1: Life Support', criticality: 'NON_SHEDDABLE', nominal_kw: 26.5, current_kw: 26.5, status: 'ON',
      components: [
        { id: 'l1_hab_hvac', name: 'Habitat Life Support & Environmental Controls', kw: 12.0, status: 'ON' },
        { id: 'l1_med_bay', name: 'Medical Bay HVAC & Pressurization', kw: 6.5, status: 'ON' },
        { id: 'l1_o2_scrub', name: 'Oxygen Generation & CO2 Scrubbers', kw: 5.0, status: 'ON' },
        { id: 'l1_sat_comm', name: 'Emergency Satellite Link & Polar Beacon', kw: 3.0, status: 'ON' }
      ]
    },
    {
      id: 'tier_2', name: 'Tier 2: Science & Research', criticality: 'SHEDDABLE_ECO', nominal_kw: 21.0, current_kw: 21.0, status: 'ON',
      components: [
        { id: 'l2_lidar', name: 'Atmospheric LIDAR & Radar Wind Profiler', kw: 8.0, status: 'ON' },
        { id: 'l2_cryo', name: 'Deep Ice Core Cryo-Vaults (-80°C)', kw: 6.5, status: 'ON' },
        { id: 'l2_ionosphere', name: 'Ionospheric & Geomagnetic Sensor Array', kw: 3.5, status: 'ON' },
        { id: 'l2_wet_lab', name: 'Spectroscopy & Clean Wet Lab', kw: 3.0, status: 'ON' }
      ]
    },
    {
      id: 'tier_3', name: 'Tier 3: Comfort & Auxiliary', criticality: 'SHEDDABLE_OFF', nominal_kw: 16.5, current_kw: 16.5, status: 'ON',
      components: [
        { id: 'l3_sauna', name: 'Thermal Sauna & Fitness Module', kw: 6.0, status: 'ON' },
        { id: 'l3_quarters', name: 'Secondary Quarters Radiant Heating', kw: 5.5, status: 'ON' },
        { id: 'l3_desal', name: 'Reverse Osmosis Desalination Loop', kw: 3.0, status: 'ON' },
        { id: 'l3_skidoo', name: 'Utility Snowmobile Fast Chargers', kw: 2.0, status: 'ON' }
      ]
    }
  ]
};

// Helper for HTTP requests
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('arctos_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Network error' }));
      throw new Error(err.detail || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`[ARCTOS API] Fallback active for ${endpoint}:`, err.message);
    return null;
  }
}

export const api = {
  // Authentication
  async login(username, password, rememberMe = false) {
    const res = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password, remember_me: rememberMe }),
    });

    if (res) return res;

    // Local fallback authentication
    const cleanUser = username.trim().toLowerCase();
    if (cleanUser === 'operator' && password === 'arctos2026') {
      return {
        token: `arctos_sess_${Date.now()}`,
        user: {
          username: 'operator',
          name: 'R. Sharma',
          role: 'Lead Energy Systems Operator',
          station: 'Bharati Station',
          station_code: 'BHARATI',
          coordinates: "69°24'S, 76°11'E",
          email: 'r.sharma@ncaor.gov.in',
          initials: 'RS'
        },
        expires_in_seconds: rememberMe ? 86400 : 14400
      };
    } else if (cleanUser === 'scientist' && password === 'maitri2026') {
      return {
        token: `arctos_sess_${Date.now()}`,
        user: {
          username: 'scientist',
          name: 'Dr. P. Deshmukh',
          role: 'Atmospheric Physicist & Science Lead',
          station: 'Maitri Station',
          station_code: 'MAITRI',
          coordinates: "70°46'S, 11°44'E",
          email: 'p.deshmukh@ncaor.gov.in',
          initials: 'PD'
        },
        expires_in_seconds: rememberMe ? 86400 : 14400
      };
    }
    throw new Error('Invalid station operator credentials. Use demo: operator / arctos2026');
  },

  async getMe() {
    const res = await request('/auth/me');
    if (res) return res;
    // Local fallback profile
    return {
      username: 'operator',
      name: 'R. Sharma',
      role: 'Lead Energy Systems Operator',
      station: 'Bharati Station',
      station_code: 'BHARATI',
      coordinates: "69°24'S, 76°11'E",
      email: 'r.sharma@ncaor.gov.in',
      initials: 'RS'
    };
  },

  async logout() {
    await request('/auth/logout', { method: 'POST' });
  },

  // Telemetry & Status
  async getSystemStatus() {
    const res = await request('/system/status');
    if (res) return res;

    // Fallback simulation
    const now = Date.now() / 1000;
    const jitter = Math.sin(now / 4) * 0.5;
    const blizzard = fallbackState.blizzardActive;

    const solar = blizzard ? 1.4 : +(34.2 + jitter * 2.1).toFixed(2);
    const wind = blizzard ? +(28.5 + jitter * 5.0).toFixed(2) : +(42.8 + jitter * 4.2).toFixed(2);
    const gen = blizzard ? +(48.0 + jitter * 2.0).toFixed(2) : 0.0;
    const load = blizzard ? 36.0 : 64.0;
    const bessSoc = blizzard ? 54.2 : +(78.4 + jitter * 0.4).toFixed(1);

    return {
      timestamp: new Date().toISOString(),
      station: {
        id: 'BHARATI',
        name: 'Bharati Research Station',
        coordinates: "69°24'28\"S, 76°11'14\"E",
        operator: 'R. Sharma',
        blizzard_active: blizzard,
        manual_override_active: fallbackState.manualOverrideActive,
        overall_health: blizzard ? 'DEGRADED' : 'NOMINAL',
        health_label: blizzard ? 'Blizzard Protocol Engaged' : 'Optimal Antarctic Microgrid'
      },
      kpis: {
        current_load_kw: load,
        current_load_delta_pct: blizzard ? -4.2 : +1.8,
        solar_generation_kw: solar,
        solar_delta_pct: blizzard ? -88.5 : +6.4,
        wind_generation_kw: wind,
        wind_delta_pct: blizzard ? -22.0 : +11.2,
        bess_soc_pct: bessSoc,
        bess_flow_kw: blizzard ? -12.5 : 8.4,
        bess_delta_pct: blizzard ? -8.5 : +3.1,
        generator_status: blizzard ? 'BURST_MODE' : 'STANDBY',
        generator_kw: gen,
        total_generation_kw: +(solar + wind + gen).toFixed(2),
        renewable_fraction_pct: +(Math.min(100, ((solar + wind) / Math.max(0.1, solar + wind + gen)) * 100)).toFixed(1)
      },
      grid_metrics: {
        bus_frequency_hz: +(50.0 + jitter * 0.03).toFixed(3),
        dc_bus_voltage_v: +(650.0 + jitter * 1.8).toFixed(1),
        power_factor: 0.985,
        inverter_efficiency_pct: 98.4
      },
      environment: {
        ambient_temp_c: blizzard ? -34.2 : -26.5,
        wind_speed_ms: blizzard ? 38.4 : 18.2,
        wind_direction: 'ESE 114° (Katabatic)',
        solar_irradiance_wm2: blizzard ? 25.0 : 415.0,
        weather_condition: blizzard ? 'Severe Polar Blizzard (Whiteout)' : 'Clear Glacial / Katabatic Wind',
        blizzard_risk_level: blizzard ? 'EXTREME' : 'MODERATE'
      }
    };
  },

  async getEnergyHistory(hours = 24) {
    const res = await request(`/energy/history?hours=${hours}`);
    if (res) return res;

    // Generate 24h history
    const history = [];
    const now = new Date();
    for (let i = hours; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 3600000);
      const h = d.getHours();
      const solarCurve = (h >= 4 && h <= 20) ? Math.sin(Math.PI * (h - 4) / 16) * 42 : 0;
      history.push({
        timestamp: d.toISOString(),
        time_label: `${String(h).padStart(2, '0')}:00`,
        solar_kw: +(solarCurve + Math.random() * 2).toFixed(2),
        wind_kw: +(34 + Math.sin(i * 0.5) * 8 + Math.random() * 3).toFixed(2),
        generator_kw: (h < 5) ? 6.5 : 0.0,
        load_kw: +(52 + Math.cos(i * 0.4) * 5 + Math.random() * 2).toFixed(2),
        battery_soc: +(75 + Math.sin(i * 0.3) * 10).toFixed(1)
      });
    }
    return history;
  },

  async getEnergyForecast(hours = 48) {
    const res = await request(`/energy/forecast?hours=${hours}`);
    if (res) return res;

    // Generate 48h forecast
    const points = [];
    const now = new Date();
    for (let h = 1; h <= hours; h++) {
      const target = new Date(now.getTime() + h * 3600000);
      const hour = target.getHours();
      const solarBase = (hour >= 4 && hour <= 20) ? Math.sin(Math.PI * (hour - 4) / 16) * 44 : 0;
      const factor = (h >= 26 && h <= 36) ? 0.35 : 1.0;
      const solarMean = +(solarBase * factor).toFixed(2);
      const solarSpread = +(4.5 + h * 0.12).toFixed(2);

      const windMean = +(34 + Math.sin((h + 6) * 0.35) * 14).toFixed(2);
      const windSpread = +(6.0 + h * 0.18).toFixed(2);

      const loadMean = +(55 + Math.cos(h * 0.25) * 4).toFixed(2);
      const loadSpread = +(3.0 + h * 0.08).toFixed(2);

      points.push({
        timestamp: target.toISOString(),
        time_label: `${target.getDate()} ${target.toLocaleString('en-US', { month: 'short' })} ${String(hour).padStart(2, '0')}:00`,
        hour_offset: h,
        solar_predicted: solarMean,
        solar_lower: Math.max(0, +(solarMean - solarSpread).toFixed(2)),
        solar_upper: +(solarMean + solarSpread).toFixed(2),
        wind_predicted: windMean,
        wind_lower: Math.max(10, +(windMean - windSpread).toFixed(2)),
        wind_upper: +(windMean + windSpread).toFixed(2),
        load_predicted: loadMean,
        load_lower: +(loadMean - loadSpread).toFixed(2),
        load_upper: +(loadMean + loadSpread).toFixed(2),
        weather_condition: (h >= 26 && h <= 36) ? 'Polar Low Pressure / Snow Drift' : (windMean > 44 ? 'Katabatic Gale' : 'Clear Glacial')
      });
    }

    return {
      model_metadata: {
        status: 'PREVIEW_ROADMAP',
        model_type: 'LSTM-XGBoost Hybrid (48h Multi-horizon Ensemble)',
        training_dataset: 'NCAOR Bharati & Maitri Station Met Logs (2018-2025)',
        inference_target: 'Solar PV (kW), Wind Turbine Net (kW), Microgrid Load (kW)',
        planned_update_interval: '15 Minutes',
        target_metrics: { solar_mae_kw: 1.84, wind_rmse_kw: 3.42, load_mape_pct: 2.1 }
      },
      generated_at: now.toISOString(),
      horizon_hours: hours,
      points
    };
  },

  // Sensor matrix
  async getSensors() {
    const res = await request('/sensors');
    return res || fallbackState.sensors;
  },

  async toggleSensorFault(sensorId) {
    const res = await request(`/sensors/${sensorId}/toggle-fault`, { method: 'POST' });
    if (res) return res;

    // Fallback toggle
    const s = fallbackState.sensors.find(x => x.id === sensorId);
    if (s) {
      s.is_fault_simulated = !s.is_fault_simulated;
      s.status = s.is_fault_simulated ? 'FAULT' : 'NORMAL';
      s.current_value = s.is_fault_simulated ? 0.0 : s.base_value;

      if (s.is_fault_simulated) {
        fallbackState.alerts.unshift({
          id: `alt_${Date.now()}`,
          timestamp: new Date().toISOString(),
          severity: 'CRITICAL',
          title: `Telemetry Fault Injected: ${s.name}`,
          description: `Sensor ${s.id} reported telemetry signal loss at ${s.location}.`,
          source: s.name,
          acknowledged: false
        });
      }
      return { sensor: s };
    }
    return null;
  },

  // Loads & Blizzard
  async getLoads() {
    const res = await request('/loads');
    return res || {
      blizzard_active: fallbackState.blizzardActive,
      manual_override_active: fallbackState.manualOverrideActive,
      tiers: fallbackState.loadTiers
    };
  },

  async toggleBlizzard(active) {
    const res = await request('/loads/blizzard', {
      method: 'POST',
      body: JSON.stringify({ active }),
    });
    if (res) {
      fallbackState.blizzardActive = res.blizzard_active;
      return res;
    }

    fallbackState.blizzardActive = (active !== undefined) ? active : !fallbackState.blizzardActive;
    if (fallbackState.blizzardActive) {
      fallbackState.loadTiers[1].status = 'ECO_HOLD';
      fallbackState.loadTiers[1].current_kw = 9.5;
      fallbackState.loadTiers[2].status = 'OFF';
      fallbackState.loadTiers[2].current_kw = 0.0;
      fallbackState.alerts.unshift({
        id: `alt_${Date.now()}`,
        timestamp: new Date().toISOString(),
        severity: 'CRITICAL',
        title: 'Severe Polar Blizzard Protocol Engaged',
        description: 'Simulated Blizzard event triggered. Solar generation suppressed; Tier 3 comfort loads shed to OFF; Tier 2 science shifted to Eco-Hold. DG-1 active in Burst Mode.',
        source: 'P-EMS Safety Orchestrator',
        acknowledged: false
      });
    } else {
      fallbackState.loadTiers[1].status = 'ON';
      fallbackState.loadTiers[1].current_kw = 21.0;
      fallbackState.loadTiers[2].status = 'ON';
      fallbackState.loadTiers[2].current_kw = 16.5;
    }

    return { blizzard_active: fallbackState.blizzardActive };
  },

  async toggleManualOverride(active) {
    const res = await request('/loads/override', {
      method: 'POST',
      body: JSON.stringify({ active }),
    });
    if (res) {
      fallbackState.manualOverrideActive = res.manual_override_active;
      return res;
    }
    fallbackState.manualOverrideActive = (active !== undefined) ? active : !fallbackState.manualOverrideActive;
    return { manual_override_active: fallbackState.manualOverrideActive };
  },

  async setTierStatus(tierId, status) {
    const res = await request(`/loads/${tierId}/status`, {
      method: 'POST',
      body: JSON.stringify({ status }),
    });
    if (res) return res;

    const t = fallbackState.loadTiers.find(x => x.id === tierId);
    if (t) {
      t.status = status;
      t.current_kw = (status === 'OFF') ? 0 : (status === 'ECO_HOLD' ? +(t.nominal_kw * 0.45).toFixed(1) : t.nominal_kw);
      return t;
    }
    return null;
  },

  // Alerts
  async getAlerts() {
    const res = await request('/alerts');
    return res || fallbackState.alerts;
  },

  async acknowledgeAlert(alertId) {
    const res = await request(`/alerts/${alertId}/acknowledge`, { method: 'POST' });
    const a = fallbackState.alerts.find(x => x.id === alertId);
    if (a) a.acknowledged = true;
    return res || { alert_id: alertId };
  },

  async resolveAlert(alertId) {
    const res = await request(`/alerts/${alertId}/resolve`, { method: 'POST' });
    fallbackState.alerts = fallbackState.alerts.filter(x => x.id !== alertId);
    return res || { alert_id: alertId };
  }
};

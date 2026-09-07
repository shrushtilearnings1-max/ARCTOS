"""
ARCTOS Mock Data & Simulated Telemetry Engine
============================================
Simulates realistic polar energy dynamics for Antarctic research stations
(Bharati and Maitri stations, National Centre for Polar and Ocean Research - NCAOR).

Contains state machines for:
- Live stochastic fluctuating readings
- Blizzard event simulation (shedding Tier 3/2, solar drop, generator burst)
- Sensor fault injection
- Manual tier overrides
- 24h historical energy mix
- 48h LSTM/XGBoost forecast placeholder with 95% confidence intervals
"""

import time
import math
import random
from datetime import datetime, timezone, timedelta
from typing import Dict, List, Any, Optional

# Global simulated station state
SIMULATION_STATE = {
    "station_id": "BHARATI",
    "station_name": "Bharati Research Station",
    "coordinates": "69°24'28\"S, 76°11'14\"E",
    "altitude_m": 35,
    "blizzard_active": False,
    "manual_override_active": False,
    "last_updated": time.time(),
    "base_seed": random.randint(100, 999)
}

# Load Tiers Configuration & Active State
LOAD_TIERS = {
    "tier_1": {
        "id": "tier_1",
        "name": "Tier 1: Life Support",
        "criticality": "NON_SHEDDABLE",
        "nominal_kw": 26.5,
        "current_kw": 26.5,
        "status": "ON",  # ON
        "components": [
            {"id": "l1_hab_hvac", "name": "Habitat Life Support and Environmental Controls", "kw": 12.0, "status": "ON"},
            {"id": "l1_med_bay", "name": "Medical Bay HVAC and Pressurization", "kw": 6.5, "status": "ON"},
            {"id": "l1_o2_scrub", "name": "Oxygen Generation and CO2 Scrubbers", "kw": 5.0, "status": "ON"},
            {"id": "l1_sat_comm", "name": "Emergency Satellite Link and Polar Beacon", "kw": 3.0, "status": "ON"}
        ]
    },
    "tier_2": {
        "id": "tier_2",
        "name": "Tier 2: Science and Research",
        "criticality": "SHEDDABLE_ECO",
        "nominal_kw": 21.0,
        "current_kw": 21.0,
        "status": "ON",  # ON, ECO_HOLD, OFF
        "components": [
            {"id": "l2_lidar", "name": "Atmospheric LIDAR and Radar Wind Profiler", "kw": 8.0, "status": "ON"},
            {"id": "l2_cryo", "name": "Deep Ice Core Cryo-Vaults (-80°C)", "kw": 6.5, "status": "ON"},
            {"id": "l2_ionosphere", "name": "Ionospheric and Geomagnetic Sensor Array", "kw": 3.5, "status": "ON"},
            {"id": "l2_wet_lab", "name": "Spectroscopy and Clean Wet Lab", "kw": 3.0, "status": "ON"}
        ]
    },
    "tier_3": {
        "id": "tier_3",
        "name": "Tier 3: Comfort and Auxiliary",
        "criticality": "SHEDDABLE_OFF",
        "nominal_kw": 16.5,
        "current_kw": 16.5,
        "status": "ON",  # ON, OFF
        "components": [
            {"id": "l3_sauna", "name": "Thermal Sauna and Fitness Module", "kw": 6.0, "status": "ON"},
            {"id": "l3_quarters", "name": "Secondary Quarters Radiant Heating", "kw": 5.5, "status": "ON"},
            {"id": "l3_desal", "name": "Reverse Osmosis Desalination Loop", "kw": 3.0, "status": "ON"},
            {"id": "l3_skidoo", "name": "Utility Snowmobile Fast Chargers", "kw": 2.0, "status": "ON"}
        ]
    }
}

# Physical Sensor Telemetry Registry
SENSORS = {
    "sens_anemometer": {
        "id": "sens_anemometer",
        "name": "Mast A Ultrasonic Anemometer",
        "type": "METEOROLOGY",
        "location": "North Ridge Met Mast (10m)",
        "unit": "m/s",
        "base_value": 18.4,
        "current_value": 18.4,
        "status": "NORMAL",  # NORMAL, WARNING, FAULT
        "is_fault_simulated": False
    },
    "sens_pyranometer": {
        "id": "sens_pyranometer",
        "name": "CMP21 Precision Pyranometer",
        "type": "SOLAR_RADIATION",
        "location": "Main Station Roof Array",
        "unit": "W/m²",
        "base_value": 415.0,
        "current_value": 415.0,
        "status": "NORMAL",
        "is_fault_simulated": False
    },
    "sens_bess_temp": {
        "id": "sens_bess_temp",
        "name": "BESS Rack 2 LiFePO4 Thermal Core",
        "type": "THERMAL_STORAGE",
        "location": "Battery Enclosure Pod Alpha",
        "unit": "°C",
        "base_value": 18.2,
        "current_value": 18.2,
        "status": "NORMAL",
        "is_fault_simulated": False
    },
    "sens_exhaust_temp": {
        "id": "sens_exhaust_temp",
        "name": "CAT 120kW DG-1 Exhaust Temp",
        "type": "GENERATOR",
        "location": "Auxiliary Powerhouse Bay 1",
        "unit": "°C",
        "base_value": 348.0,
        "current_value": 348.0,
        "status": "NORMAL",
        "is_fault_simulated": False
    },
    "sens_glycol_loop": {
        "id": "sens_glycol_loop",
        "name": "Habitat Glycol Heat Loop Exchanger",
        "type": "HVAC_THERMAL",
        "location": "Central Utility Spine",
        "unit": "°C",
        "base_value": 64.1,
        "current_value": 64.1,
        "status": "NORMAL",
        "is_fault_simulated": False
    },
    "sens_bus_freq": {
        "id": "sens_bus_freq",
        "name": "415V Central Inverter Frequency",
        "type": "ELECTRICAL_GRID",
        "location": "Main Microgrid Switchboard",
        "unit": "Hz",
        "base_value": 50.02,
        "current_value": 50.02,
        "status": "NORMAL",
        "is_fault_simulated": False
    },
    "sens_dc_voltage": {
        "id": "sens_dc_voltage",
        "name": "Common DC Bus Voltage",
        "type": "ELECTRICAL_GRID",
        "location": "BESS Bi-directional Inverter",
        "unit": "V",
        "base_value": 651.5,
        "current_value": 651.5,
        "status": "NORMAL",
        "is_fault_simulated": False
    },
    "sens_fuel_reserve": {
        "id": "sens_fuel_reserve",
        "name": "Arctic Aviation Kerosene Tank 1",
        "type": "FUEL_STORAGE",
        "location": "Bunkered Fuel Bladder East",
        "unit": "%",
        "base_value": 89.2,
        "current_value": 89.2,
        "status": "NORMAL",
        "is_fault_simulated": False
    }
}

# Live Alerts Feed
ALERTS_HISTORY = [
    {
        "id": "alt_001",
        "timestamp": (datetime.now(timezone.utc) - timedelta(minutes=18)).isoformat(),
        "severity": "INFO",
        "title": "BESS Thermal Conditioning Active",
        "description": "Battery Enclosure Pod Alpha internal glycol circulation engaged to maintain +18°C.",
        "source": "BESS Subsystem",
        "acknowledged": True
    },
    {
        "id": "alt_002",
        "timestamp": (datetime.now(timezone.utc) - timedelta(minutes=45)).isoformat(),
        "severity": "INFO",
        "title": "Solar Bifacial Albedo Surge",
        "description": "Snow surface reflection boosted bifacial PV yield by +14.2% above baseline.",
        "source": "Solar Array Inverter",
        "acknowledged": True
    },
    {
        "id": "alt_003",
        "timestamp": (datetime.now(timezone.utc) - timedelta(hours=2, minutes=12)).isoformat(),
        "severity": "WARNING",
        "title": "Katabatic Wind Gust Alert",
        "description": "Sustained gusts detected exceeding 25.5 m/s at 10m Met Mast. Wind turbine yaw locks adjusted.",
        "source": "Mast A Anemometer",
        "acknowledged": False
    }
]

def get_live_system_status() -> Dict[str, Any]:
    """
    Computes current station telemetry with live physical stochastic variation.
    Respects blizzard state and sensor faults.
    """
    now = time.time()
    SIMULATION_STATE["last_updated"] = now
    blizzard = SIMULATION_STATE["blizzard_active"]
    manual_override = SIMULATION_STATE["manual_override_active"]

    # Small time-varying oscillations
    jitter = math.sin(now / 4.0) * 0.5 + math.cos(now / 7.0) * 0.3
    
    # Calculate generation & loads based on station state
    if blizzard:
        # Blizzard: Whiteout shuts down solar, wind is turbulent, diesel bursts, load is shed
        solar_kw = max(0.8, round(1.5 + jitter * 0.4, 2))
        wind_kw = max(12.0, round(28.5 + jitter * 6.5, 2))
        generator_kw = round(48.0 + jitter * 2.0, 2)
        generator_status = "BURST_MODE"
        wind_speed = round(38.4 + jitter * 3.5, 1)
        ambient_temp = round(-34.2 + jitter * 0.5, 1)
        weather_condition = "Severe Polar Blizzard (Whiteout)"
        
        # Load behavior under blizzard (if not manually overridden)
        if not manual_override:
            LOAD_TIERS["tier_1"]["status"] = "ON"
            LOAD_TIERS["tier_1"]["current_kw"] = 26.5
            LOAD_TIERS["tier_2"]["status"] = "ECO_HOLD"
            LOAD_TIERS["tier_2"]["current_kw"] = 9.5
            LOAD_TIERS["tier_3"]["status"] = "OFF"
            LOAD_TIERS["tier_3"]["current_kw"] = 0.0
            
            # Update components
            for c in LOAD_TIERS["tier_2"]["components"]:
                c["status"] = "ECO_HOLD"
            for c in LOAD_TIERS["tier_3"]["components"]:
                c["status"] = "OFF"
    else:
        # Normal polar conditions: Strong renewable mix
        solar_kw = max(15.0, round(34.2 + jitter * 2.1, 2))
        wind_kw = max(20.0, round(42.8 + jitter * 4.2, 2))
        generator_kw = 0.0
        generator_status = "STANDBY"
        wind_speed = max(8.0, round(18.2 + jitter * 1.8, 1))
        ambient_temp = round(-26.5 + jitter * 0.4, 1)
        weather_condition = "Clear Glacial / Katabatic Wind"
        
        if not manual_override:
            LOAD_TIERS["tier_1"]["status"] = "ON"
            LOAD_TIERS["tier_1"]["current_kw"] = 26.5
            LOAD_TIERS["tier_2"]["status"] = "ON"
            LOAD_TIERS["tier_2"]["current_kw"] = 21.0
            LOAD_TIERS["tier_3"]["status"] = "ON"
            LOAD_TIERS["tier_3"]["current_kw"] = 16.5
            
            for c in LOAD_TIERS["tier_2"]["components"]:
                c["status"] = "ON"
            for c in LOAD_TIERS["tier_3"]["components"]:
                c["status"] = "ON"

    # Compute total current station load
    total_load_kw = round(
        LOAD_TIERS["tier_1"]["current_kw"] +
        LOAD_TIERS["tier_2"]["current_kw"] +
        LOAD_TIERS["tier_3"]["current_kw"] +
        (jitter * 0.6), 2
    )
    
    total_generation_kw = round(solar_kw + wind_kw + generator_kw, 2)
    net_power_kw = round(total_generation_kw - total_load_kw, 2)
    
    # Battery state of charge calculation
    # If surplus, battery charges (+); if deficit, battery discharges (-)
    bess_base_soc = 76.5
    if blizzard:
        bess_soc = max(42.0, round(54.2 - (jitter * 0.8), 1))
        bess_flow_kw = round(-12.5 + jitter, 2)  # discharging to buffer
    else:
        bess_soc = min(98.5, round(bess_base_soc + (jitter * 0.4), 1))
        bess_flow_kw = round(net_power_kw * 0.8, 2)

    # Dynamic sensor updates
    SENSORS["sens_anemometer"]["current_value"] = wind_speed
    if not SENSORS["sens_pyranometer"]["is_fault_simulated"]:
        SENSORS["sens_pyranometer"]["current_value"] = 25.0 if blizzard else round(410.0 + jitter * 20.0, 1)
    
    if not SENSORS["sens_exhaust_temp"]["is_fault_simulated"]:
        SENSORS["sens_exhaust_temp"]["current_value"] = 465.0 if blizzard else 68.0

    # Determine overall system status
    has_fault = any(s["status"] == "FAULT" for s in SENSORS.values())
    has_warning = any(s["status"] == "WARNING" for s in SENSORS.values())
    
    if blizzard or has_fault:
        overall_health = "DEGRADED" if not has_fault else "CRITICAL"
        health_label = "Blizzard Protocol Engaged" if blizzard else "Sensor Fault Detected"
    elif has_warning:
        overall_health = "WARNING"
        health_label = "Minor Telemetry Variance"
    else:
        overall_health = "NOMINAL"
        health_label = "Optimal Antarctic Microgrid"

    return {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "station": {
            "id": SIMULATION_STATE["station_id"],
            "name": SIMULATION_STATE["station_name"],
            "coordinates": SIMULATION_STATE["coordinates"],
            "operator": "R. Sharma",
            "blizzard_active": blizzard,
            "manual_override_active": manual_override,
            "overall_health": overall_health,
            "health_label": health_label
        },
        "kpis": {
            "current_load_kw": total_load_kw,
            "current_load_delta_pct": -4.2 if blizzard else +1.8,
            "solar_generation_kw": solar_kw,
            "solar_delta_pct": -88.5 if blizzard else +6.4,
            "wind_generation_kw": wind_kw,
            "wind_delta_pct": -22.0 if blizzard else +11.2,
            "bess_soc_pct": bess_soc,
            "bess_flow_kw": bess_flow_kw,
            "bess_delta_pct": -8.5 if blizzard else +3.1,
            "generator_status": generator_status,
            "generator_kw": generator_kw,
            "total_generation_kw": total_generation_kw,
            "renewable_fraction_pct": round((solar_kw + wind_kw) / max(0.1, total_generation_kw) * 100, 1)
        },
        "grid_metrics": {
            "bus_frequency_hz": round(50.0 + jitter * 0.03, 3),
            "dc_bus_voltage_v": round(650.0 + jitter * 1.8, 1),
            "power_factor": round(0.98 + (jitter * 0.005), 3),
            "inverter_efficiency_pct": 98.4
        },
        "environment": {
            "ambient_temp_c": ambient_temp,
            "wind_speed_ms": wind_speed,
            "wind_direction": "ESE 114° (Katabatic)",
            "solar_irradiance_wm2": SENSORS["sens_pyranometer"]["current_value"],
            "weather_condition": weather_condition,
            "blizzard_risk_level": "EXTREME" if blizzard else "MODERATE"
        }
    }

def get_energy_history(hours: int = 24) -> List[Dict[str, Any]]:
    """
    Returns simulated 24h historical energy generation and load curves.
    Diurnal solar peak at Antarctic midday, steady katabatic wind base,
    and realistic station activity profiles.
    """
    history = []
    now = datetime.now(timezone.utc)
    
    for i in range(hours, -1, -1):
        point_time = now - timedelta(hours=i)
        hour_of_day = point_time.hour
        
        # Solar follows sun elevation (summer polar day or shoulder season)
        # Peak around 12:00-14:00 station time
        solar_curve = max(0.0, math.sin(math.pi * (hour_of_day - 4) / 16)) if 4 <= hour_of_day <= 20 else 0.0
        hist_solar = round(solar_curve * 42.0 + random.uniform(0.5, 3.0), 2)
        
        # Wind: Katabatic flows increase during late evening and night
        katabatic_boost = 10.0 if (hour_of_day < 7 or hour_of_day > 21) else 0.0
        hist_wind = round(32.0 + katabatic_boost + math.sin(i * 0.5) * 8.0 + random.uniform(-2, 4), 2)
        hist_wind = max(15.0, hist_wind)
        
        # Total Station Load (Base Life Support + Science + Comfort)
        base_load = 52.0
        if 8 <= hour_of_day <= 18:
            base_load += 12.0  # active science lab instrumentation
        hist_load = round(base_load + math.cos(i * 0.4) * 4.0 + random.uniform(-1.5, 2.5), 2)
        
        # Diesel Generator: only activated if deficit and battery was low
        net = (hist_solar + hist_wind) - hist_load
        if net < -15.0:
            hist_gen = round(abs(net) * 0.85, 2)
        else:
            hist_gen = 0.0
            
        hist_soc = round(75.0 + math.sin(i * 0.3) * 12.0 + random.uniform(-1, 1), 1)
        hist_soc = max(45.0, min(98.0, hist_soc))
        
        history.append({
            "timestamp": point_time.isoformat(),
            "time_label": point_time.strftime("%H:%M"),
            "solar_kw": hist_solar,
            "wind_kw": hist_wind,
            "generator_kw": hist_gen,
            "load_kw": hist_load,
            "battery_soc": hist_soc
        })
        
    return history

def get_forecast_data(hours: int = 48) -> Dict[str, Any]:
    """
    =========================================================================
    FORECASTING MODEL PLACEHOLDER (LSTM / XGBoost Neural Predictor)
    =========================================================================
    In future iterations, this mock function will be replaced with an active
    ONNX / PyTorch inference service running:
      1. Dual-head LSTM for 48h Antarctic Katabatic Wind speed & power curve
      2. XGBoost regressor for Solar GHI with snow albedo and cloud satellite feed
      3. Physical Station Thermal Model for Life Support heating demand
    
    Currently returns realistic synthetic projections with calibrated 95%
    confidence intervals (mean, lower bound, upper bound) suitable for EMS testing.
    """
    now = datetime.now(timezone.utc)
    forecast_points = []
    
    for h in range(1, hours + 1):
        target_time = now + timedelta(hours=h)
        target_hour = target_time.hour
        
        # Diurnal Solar projection
        solar_base = max(0.0, math.sin(math.pi * (target_hour - 4) / 16)) if 4 <= target_hour <= 20 else 0.0
        # Introduce a forecasted weather system around h=28 to h=38 (cloud cover dip)
        weather_factor = 0.35 if 26 <= h <= 36 else 1.0
        
        mean_solar = round(solar_base * 44.0 * weather_factor, 2)
        solar_spread = round(4.5 + (h * 0.12), 2)  # confidence interval widens with time
        solar_lower = max(0.0, round(mean_solar - solar_spread, 2))
        solar_upper = round(mean_solar + solar_spread, 2)
        
        # Katabatic Wind projection (periodic bursts)
        mean_wind = round(34.0 + math.sin((h + 6) * 0.35) * 14.0, 2)
        wind_spread = round(6.0 + (h * 0.18), 2)
        wind_lower = max(10.0, round(mean_wind - wind_spread, 2))
        wind_upper = round(mean_wind + wind_spread, 2)
        
        # Predicted Station Load
        load_daytime = 62.0 if 8 <= target_hour <= 19 else 50.0
        mean_load = round(load_daytime + math.cos(h * 0.25) * 3.5, 2)
        load_spread = round(3.0 + (h * 0.08), 2)
        load_lower = round(mean_load - load_spread, 2)
        load_upper = round(mean_load + load_spread, 2)
        
        weather_desc = "Optimal Glacial Clear"
        if 26 <= h <= 36:
            weather_desc = "Polar Low Pressure / Snow Drift"
        elif mean_wind > 44:
            weather_desc = "High Katabatic Gale"
            
        forecast_points.append({
            "timestamp": target_time.isoformat(),
            "time_label": target_time.strftime("%d %b %H:%M"),
            "hour_offset": h,
            "solar_predicted": mean_solar,
            "solar_lower": solar_lower,
            "solar_upper": solar_upper,
            "wind_predicted": mean_wind,
            "wind_lower": wind_lower,
            "wind_upper": wind_upper,
            "load_predicted": mean_load,
            "load_lower": load_lower,
            "load_upper": load_upper,
            "weather_condition": weather_desc
        })
        
    return {
        "model_metadata": {
            "status": "PREVIEW_ROADMAP",
            "model_type": "LSTM-XGBoost Hybrid (48h Multi-horizon Ensemble)",
            "training_dataset": "NCAOR Bharati & Maitri Station Met Logs (2018-2025)",
            "inference_target": "Solar PV (kW), Wind Turbine Net (kW), Microgrid Load (kW)",
            "planned_update_interval": "15 Minutes",
            "target_metrics": {"solar_mae_kw": 1.84, "wind_rmse_kw": 3.42, "load_mape_pct": 2.1}
        },
        "generated_at": now.isoformat(),
        "horizon_hours": hours,
        "points": forecast_points
    }

def toggle_blizzard_simulation(active: Optional[bool] = None) -> Dict[str, Any]:
    """Toggles or sets the polar blizzard event state machine."""
    current = SIMULATION_STATE["blizzard_active"]
    new_state = (not current) if active is None else active
    SIMULATION_STATE["blizzard_active"] = new_state
    
    # Push alert to history
    now_iso = datetime.now(timezone.utc).isoformat()
    if new_state:
        ALERTS_HISTORY.insert(0, {
            "id": f"alt_{int(time.time())}",
            "timestamp": now_iso,
            "severity": "CRITICAL",
            "title": "Severe Polar Blizzard Protocol Engaged",
            "description": "Simulated Blizzard event triggered. Solar generation suppressed; Tier 3 comfort loads shed to OFF; Tier 2 science shifted to Eco-Hold. DG-1 active in Burst Mode.",
            "source": "P-EMS Safety Orchestrator",
            "acknowledged": False
        })
    else:
        ALERTS_HISTORY.insert(0, {
            "id": f"alt_{int(time.time())}",
            "timestamp": now_iso,
            "severity": "INFO",
            "title": "Blizzard Protocol Standdown",
            "description": "Simulated Blizzard event deactivated. Normal station microgrid operations restored. Tier 2 and Tier 3 loads restored to ON.",
            "source": "P-EMS Safety Orchestrator",
            "acknowledged": False
        })
        
    return {
        "blizzard_active": new_state,
        "timestamp": now_iso,
        "system_health": "DEGRADED" if new_state else "NOMINAL"
    }

def toggle_manual_override(active: Optional[bool] = None) -> Dict[str, Any]:
    """Toggles manual operator override for load tiers."""
    current = SIMULATION_STATE["manual_override_active"]
    new_state = (not current) if active is None else active
    SIMULATION_STATE["manual_override_active"] = new_state
    
    now_iso = datetime.now(timezone.utc).isoformat()
    ALERTS_HISTORY.insert(0, {
        "id": f"alt_{int(time.time())}",
        "timestamp": now_iso,
        "severity": "WARNING" if new_state else "INFO",
        "title": "Manual Load Override Active" if new_state else "Automated Load Scheduling Restored",
        "description": "Operator R. Sharma has engaged manual load control." if new_state else "Automated rule engine resumed control over station tiers.",
        "source": "Operator Interface",
        "acknowledged": False
    })
    
    return {
        "manual_override_active": new_state,
        "timestamp": now_iso
    }

def update_tier_manual_status(tier_id: str, status: str) -> Optional[Dict[str, Any]]:
    """Allows manual toggling of a tier's status when manual override is enabled."""
    if tier_id not in LOAD_TIERS:
        return None
        
    tier = LOAD_TIERS[tier_id]
    tier["status"] = status
    
    if status == "OFF":
        tier["current_kw"] = 0.0
        for c in tier["components"]:
            c["status"] = "OFF"
    elif status == "ECO_HOLD":
        tier["current_kw"] = round(tier["nominal_kw"] * 0.45, 1)
        for c in tier["components"]:
            c["status"] = "ECO_HOLD"
    else:
        tier["status"] = "ON"
        tier["current_kw"] = tier["nominal_kw"]
        for c in tier["components"]:
            c["status"] = "ON"
            
    return tier

def toggle_sensor_fault(sensor_id: str) -> Optional[Dict[str, Any]]:
    """Toggles simulated fault state for a specific physical sensor."""
    if sensor_id not in SENSORS:
        return None
        
    sensor = SENSORS[sensor_id]
    sensor["is_fault_simulated"] = not sensor["is_fault_simulated"]
    now_iso = datetime.now(timezone.utc).isoformat()
    
    if sensor["is_fault_simulated"]:
        sensor["status"] = "FAULT"
        if sensor["unit"] == "m/s":
            sensor["current_value"] = 0.0  # frozen vane / anemometer stall
        elif sensor["unit"] == "°C":
            sensor["current_value"] = -48.5  # open circuit thermal sensor
        elif sensor["unit"] == "Hz":
            sensor["current_value"] = 47.8  # severe frequency sag
        else:
            sensor["current_value"] = 0.0
            
        ALERTS_HISTORY.insert(0, {
            "id": f"alt_{int(time.time())}",
            "timestamp": now_iso,
            "severity": "CRITICAL",
            "title": f"Telemetry Fault Injected: {sensor['name']}",
            "description": f"Sensor {sensor['id']} reported telemetry breakdown or signal loss at {sensor['location']}.",
            "source": sensor["name"],
            "acknowledged": False
        })
    else:
        sensor["status"] = "NORMAL"
        sensor["current_value"] = sensor["base_value"]
        ALERTS_HISTORY.insert(0, {
            "id": f"alt_{int(time.time())}",
            "timestamp": now_iso,
            "severity": "INFO",
            "title": f"Telemetry Restored: {sensor['name']}",
            "description": f"Sensor {sensor['id']} diagnostics cleared and telemetry calibrated to nominal values.",
            "source": sensor["name"],
            "acknowledged": True
        })
        
    return sensor

def acknowledge_alert(alert_id: str) -> bool:
    """Marks an alert as acknowledged by the operator."""
    for alert in ALERTS_HISTORY:
        if alert["id"] == alert_id:
            alert["acknowledged"] = True
            return True
    return False

def resolve_alert(alert_id: str) -> bool:
    """Removes or marks an alert resolved."""
    global ALERTS_HISTORY
    original_len = len(ALERTS_HISTORY)
    ALERTS_HISTORY = [a for a in ALERTS_HISTORY if a["id"] != alert_id]
    return len(ALERTS_HISTORY) < original_len

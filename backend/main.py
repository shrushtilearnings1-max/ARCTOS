"""
ARCTOS Polar Energy Management System (P-EMS) - Backend Service
==============================================================
FastAPI service delivering realistic simulated polar microgrid telemetry,
interactive state management (blizzards, sensor faults, manual overrides),
and session management for Antarctic Research Stations (Bharati and Maitri).
"""

from typing import Optional, Dict, Any
from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))

import auth
import mock_data

app = FastAPI(
    title="ARCTOS Polar Energy Management System (P-EMS)",
    version="1.0.0",
    description="Mission-critical polar microgrid monitoring and load shedding orchestrator."
)

# Enable CORS for local development and network access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class TierStatusRequest(BaseModel):
    status: str

class BlizzardToggleRequest(BaseModel):
    active: Optional[bool] = None

class OverrideToggleRequest(BaseModel):
    active: Optional[bool] = None

@app.get("/")
def read_root():
    return {
        "service": "ARCTOS P-EMS API",
        "station": "Bharati Station (NCAOR / MoES)",
        "status": "OPERATIONAL",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/api/health")
def health_check():
    return {"status": "ok", "timestamp": mock_data.datetime.now(mock_data.timezone.utc).isoformat()}

# --------------------------------------------------------------------------
# Authentication Endpoints
# --------------------------------------------------------------------------

@app.post("/api/auth/login", response_model=auth.AuthResponse)
def login(login_data: auth.LoginRequest):
    result = auth.authenticate_user(login_data)
    if not result:
        raise HTTPException(
            status_code=401,
            detail="Invalid polar station operator credentials. Use demo: operator / arctos2026"
        )
    return result

@app.get("/api/auth/me", response_model=auth.UserProfile)
def get_current_operator(authorization: Optional[str] = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Authentication credentials required.")
    user = auth.get_current_user(authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Session expired or invalid token.")
    return user

@app.post("/api/auth/logout")
def logout(authorization: Optional[str] = Header(None)):
    auth.logout_session(authorization)
    return {"message": "Session terminated successfully."}

# --------------------------------------------------------------------------
# System Status & Telemetry
# --------------------------------------------------------------------------

@app.get("/api/system/status")
def get_system_status():
    """Returns real-time KPIs, generation mix, battery SoC, and environmental metrics."""
    return mock_data.get_live_system_status()

@app.get("/api/energy/history")
def get_energy_history(hours: int = 24):
    """Returns historical hourly energy mix for stacked/line chart."""
    return mock_data.get_energy_history(hours=hours)

@app.get("/api/energy/forecast")
def get_energy_forecast(hours: int = 48):
    """
    Returns 48h forward synthetic neural forecast (LSTM / XGBoost preview)
    including confidence intervals.
    """
    return mock_data.get_forecast_data(hours=hours)

# --------------------------------------------------------------------------
# Sensor Telemetry & Fault Simulation
# --------------------------------------------------------------------------

@app.get("/api/sensors")
def get_sensors():
    """Returns list of physical station sensors with live telemetry and status."""
    return list(mock_data.SENSORS.values())

@app.post("/api/sensors/{sensor_id}/toggle-fault")
def toggle_sensor_fault_endpoint(sensor_id: str):
    """Toggles simulated hardware/telemetry fault on a specific sensor."""
    sensor = mock_data.toggle_sensor_fault(sensor_id)
    if not sensor:
        raise HTTPException(status_code=404, detail=f"Sensor '{sensor_id}' not found.")
    return {
        "sensor": sensor,
        "message": f"Sensor {sensor_id} status changed to {sensor['status']}"
    }

# --------------------------------------------------------------------------
# Load Management & Blizzard Simulation
# --------------------------------------------------------------------------

@app.get("/api/loads")
def get_loads():
    """Returns all 3 load tiers with their component loads and active statuses."""
    return {
        "blizzard_active": mock_data.SIMULATION_STATE["blizzard_active"],
        "manual_override_active": mock_data.SIMULATION_STATE["manual_override_active"],
        "tiers": list(mock_data.LOAD_TIERS.values())
    }

@app.post("/api/loads/blizzard")
def trigger_blizzard(req: BlizzardToggleRequest = BlizzardToggleRequest()):
    """Toggles simulated polar blizzard event (sheds Tier 3/2, engages Burst DG)."""
    result = mock_data.toggle_blizzard_simulation(active=req.active)
    return result

@app.post("/api/loads/override")
def trigger_manual_override(req: OverrideToggleRequest = OverrideToggleRequest()):
    """Enables or disables manual operator override of load tiers."""
    result = mock_data.toggle_manual_override(active=req.active)
    return result

@app.post("/api/loads/{tier_id}/status")
def set_tier_status(tier_id: str, req: TierStatusRequest):
    """Allows manual toggling of a tier if manual override is active."""
    if not mock_data.SIMULATION_STATE["manual_override_active"]:
        raise HTTPException(
            status_code=400,
            detail="Manual override must be active before modifying tier status manually."
        )
    tier = mock_data.update_tier_manual_status(tier_id, req.status.upper())
    if not tier:
        raise HTTPException(status_code=404, detail=f"Load tier '{tier_id}' not found.")
    return tier

# --------------------------------------------------------------------------
# Alerts & System Logs
# --------------------------------------------------------------------------

@app.get("/api/alerts")
def get_alerts():
    """Returns all active and historical alerts."""
    return mock_data.ALERTS_HISTORY

@app.post("/api/alerts/{alert_id}/acknowledge")
def acknowledge_alert_endpoint(alert_id: str):
    success = mock_data.acknowledge_alert(alert_id)
    if not success:
        raise HTTPException(status_code=404, detail="Alert not found.")
    return {"message": "Alert acknowledged.", "alert_id": alert_id}

@app.post("/api/alerts/{alert_id}/resolve")
def resolve_alert_endpoint(alert_id: str):
    success = mock_data.resolve_alert(alert_id)
    if not success:
        raise HTTPException(status_code=404, detail="Alert not found.")
    return {"message": "Alert resolved.", "alert_id": alert_id}

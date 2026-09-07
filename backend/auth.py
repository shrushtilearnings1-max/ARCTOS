"""
ARCTOS Authentication Module (Mock / Simulated)
==============================================
Provides session management, token issuance, and user profiles for station operators.
Structured cleanly so that real OAuth2 / JWT / PostgreSQL database backends can be
swapped in without modifying the API contract or frontend clients.
"""

import secrets
from typing import Optional
from pydantic import BaseModel

# Seeded demo credentials for station operators
# NOTE: Placeholder credentials for prototype evaluation. Replace with hash-checked DB users in production.
DEMO_USERS = {
    "operator": {
        "username": "operator",
        "password": "arctos2026",
        "name": "R. Sharma",
        "role": "Lead Energy Systems Operator",
        "station": "Bharati Station",
        "station_code": "BHARATI",
        "coordinates": "69°24'S, 76°11'E",
        "email": "r.sharma@ncaor.gov.in",
        "initials": "RS"
    },
    "scientist": {
        "username": "scientist",
        "password": "maitri2026",
        "name": "Dr. P. Deshmukh",
        "role": "Atmospheric Physicist and Science Lead",
        "station": "Maitri Station",
        "station_code": "MAITRI",
        "coordinates": "70°46'S, 11°44'E",
        "email": "p.deshmukh@ncaor.gov.in",
        "initials": "PD"
    }
}

# In-memory session store: token -> user_profile
ACTIVE_SESSIONS = {}

class LoginRequest(BaseModel):
    username: str
    password: str
    remember_me: Optional[bool] = False

class UserProfile(BaseModel):
    username: str
    name: str
    role: str
    station: str
    station_code: str
    coordinates: str
    email: str
    initials: str

class AuthResponse(BaseModel):
    token: str
    user: UserProfile
    expires_in_seconds: int

def authenticate_user(login_req: LoginRequest) -> Optional[AuthResponse]:
    """Validates demo credentials and creates an active mock session."""
    user_data = DEMO_USERS.get(login_req.username.strip().lower())
    if not user_data or user_data["password"] != login_req.password:
        return None
    
    # Generate mock session token
    token = f"arctos_sess_{secrets.token_hex(16)}"
    profile = UserProfile(
        username=user_data["username"],
        name=user_data["name"],
        role=user_data["role"],
        station=user_data["station"],
        station_code=user_data["station_code"],
        coordinates=user_data["coordinates"],
        email=user_data["email"],
        initials=user_data["initials"]
    )
    
    ACTIVE_SESSIONS[token] = profile
    return AuthResponse(token=token, user=profile, expires_in_seconds=86400 if login_req.remember_me else 14400)

def get_current_user(token: Optional[str]) -> Optional[UserProfile]:
    """Resolves an active session token to a UserProfile."""
    if not token:
        return None
    
    # Clean token prefix if sent as 'Bearer ...'
    cleaned_token = token.replace("Bearer ", "").strip()
    
    # If token exists in active sessions, return it
    if cleaned_token in ACTIVE_SESSIONS:
        return ACTIVE_SESSIONS[cleaned_token]
        
    # For robust prototype experience, if a valid arctos_sess token format is provided,
    # fallback to the primary station operator
    if cleaned_token.startswith("arctos_sess_"):
        primary = DEMO_USERS["operator"]
        fallback_profile = UserProfile(
            username=primary["username"],
            name=primary["name"],
            role=primary["role"],
            station=primary["station"],
            station_code=primary["station_code"],
            coordinates=primary["coordinates"],
            email=primary["email"],
            initials=primary["initials"]
        )
        ACTIVE_SESSIONS[cleaned_token] = fallback_profile
        return fallback_profile
        
    return None

def logout_session(token: Optional[str]) -> bool:
    """Terminates an active session."""
    if not token:
        return False
    cleaned_token = token.replace("Bearer ", "").strip()
    if cleaned_token in ACTIVE_SESSIONS:
        del ACTIVE_SESSIONS[cleaned_token]
        return True
    return False

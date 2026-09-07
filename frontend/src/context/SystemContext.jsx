import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const SystemContext = createContext(null);

export const SystemProvider = ({ children }) => {
  // Global App Settings
  const [theme, setTheme] = useState(() => localStorage.getItem('arctos_theme') || 'light');
  const [motionEnabled, setMotionEnabled] = useState(() => {
    const saved = localStorage.getItem('arctos_motion');
    return saved !== null ? saved === 'true' : true;
  });
  const [activeStation, setActiveStation] = useState('BHARATI');
  const [temperatureUnit, setTemperatureUnit] = useState('C');
  const [powerUnit, setPowerUnit] = useState('kW');

  // Live Telemetry & Microgrid State
  const [systemStatus, setSystemStatus] = useState(null);
  const [sensors, setSensors] = useState([]);
  const [loadData, setLoadData] = useState({ tiers: [], blizzard_active: false, manual_override_active: false });
  const [alerts, setAlerts] = useState([]);
  const [history, setHistory] = useState([]);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastHeartbeat, setLastHeartbeat] = useState(new Date());

  // Apply dark class to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('arctos_theme', theme);
  }, [theme]);

  // Persist motion preference
  useEffect(() => {
    localStorage.setItem('arctos_motion', String(motionEnabled));
  }, [motionEnabled]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Fetch initial telemetry batches
  const fetchTelemetry = useCallback(async () => {
    try {
      const [status, sList, lData, aList] = await Promise.all([
        api.getSystemStatus(),
        api.getSensors(),
        api.getLoads(),
        api.getAlerts()
      ]);

      if (status) setSystemStatus(status);
      if (sList) setSensors(sList);
      if (lData) setLoadData(lData);
      if (aList) setAlerts(aList);
      setLastHeartbeat(new Date());
    } catch (e) {
      console.warn('Telemetry cycle error:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load for charts & historical series
  useEffect(() => {
    fetchTelemetry();
    api.getEnergyHistory(24).then(h => h && setHistory(h));
    api.getEnergyForecast(48).then(f => f && setForecast(f));

    // Polling interval (3.5 seconds)
    const interval = setInterval(() => {
      fetchTelemetry();
    }, 3500);

    return () => clearInterval(interval);
  }, [fetchTelemetry]);

  // Interactive State Actions
  const toggleBlizzard = async (active) => {
    const res = await api.toggleBlizzard(active);
    await fetchTelemetry();
    return res;
  };

  const toggleManualOverride = async (active) => {
    const res = await api.toggleManualOverride(active);
    await fetchTelemetry();
    return res;
  };

  const setTierStatus = async (tierId, status) => {
    const res = await api.setTierStatus(tierId, status);
    await fetchTelemetry();
    return res;
  };

  const toggleSensorFault = async (sensorId) => {
    const res = await api.toggleSensorFault(sensorId);
    await fetchTelemetry();
    return res;
  };

  const acknowledgeAlert = async (alertId) => {
    await api.acknowledgeAlert(alertId);
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, acknowledged: true } : a));
  };

  const resolveAlert = async (alertId) => {
    await api.resolveAlert(alertId);
    setAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  return (
    <SystemContext.Provider
      value={{
        theme,
        toggleTheme,
        motionEnabled,
        setMotionEnabled,
        activeStation,
        setActiveStation,
        temperatureUnit,
        setTemperatureUnit,
        powerUnit,
        setPowerUnit,
        systemStatus,
        sensors,
        loadData,
        alerts,
        history,
        forecast,
        loading,
        lastHeartbeat,
        blizzardActive: systemStatus?.station?.blizzard_active || loadData.blizzard_active || false,
        manualOverrideActive: systemStatus?.station?.manual_override_active || loadData.manual_override_active || false,
        toggleBlizzard,
        toggleManualOverride,
        setTierStatus,
        toggleSensorFault,
        acknowledgeAlert,
        resolveAlert,
        refreshTelemetry: fetchTelemetry,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error('useSystem must be used within a SystemProvider');
  }
  return context;
};

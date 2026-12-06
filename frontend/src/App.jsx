import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SystemProvider } from './context/SystemContext';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { AppShell } from './components/layout/AppShell';

// Pages
import { Login } from './pages/Login';
import { Overview } from './pages/Overview';
import { LiveMonitoring } from './pages/LiveMonitoring';
import { Forecasting } from './pages/Forecasting';
import { LoadManagement } from './pages/LoadManagement';
import { Alerts } from './pages/Alerts';
import { Settings } from './pages/Settings';
import { SatelliteMonitoring } from './satellite-module/SatelliteMonitoring';

export function App() {
  return (
    <AuthProvider>
      <SystemProvider>
        <BrowserRouter>
          <Routes>
            {/* Unauthenticated Login Gateway */}
            <Route path="/login" element={<Login />} />

            {/* Mission-Critical Authenticated Terminal Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppShell />}>
                <Route path="/" element={<Overview />} />
                <Route path="/monitoring" element={<LiveMonitoring />} />
                <Route path="/forecasting" element={<Forecasting />} />
                <Route path="/loads" element={<LoadManagement />} />
                <Route path="/satellite" element={<SatelliteMonitoring />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
            </Route>

            {/* Fallback Catch-All */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </SystemProvider>
    </AuthProvider>
  );
}

export default App;

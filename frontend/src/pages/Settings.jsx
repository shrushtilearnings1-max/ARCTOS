import React from 'react';
import {
  Moon,
  Sun,
  Video,
  Languages,
  Thermometer,
  Zap,
  User,
  Shield,
  Bell,
  HardDrive,
  Info,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { useAuth } from '../context/AuthContext';
import { PolarBackdrop } from '../components/atmosphere/PolarBackdrop';

export const Settings = () => {
  const {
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
  } = useSystem();

  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-polar-200 dark:border-polar-800 p-6 shadow-sm">
        <PolarBackdrop mode="strip" height="100%" className="absolute inset-0 z-0 rounded-none border-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark border border-cyanTeal/30">
              Terminal Configuration
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
            P-EMS Terminal Settings & Preferences
          </h1>
          <p className="text-xs sm:text-sm text-polar-600 dark:text-polar-300 mt-1">
            Display preferences, cinematic polar atmosphere, unit scales, and station authorization profile
          </p>
        </div>
      </div>

      {/* Section 1: Appearance & Atmospheric Motion */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800 space-y-5">
        <h2 className="text-sm font-semibold text-polar-900 dark:text-polar-100 uppercase tracking-wider">
          Appearance & Cinematic Atmosphere
        </h2>

        {/* Theme Toggle */}
        <div className="flex items-center justify-between gap-4 py-2 border-b border-polar-100 dark:border-polar-800">
          <div>
            <span className="font-semibold text-xs sm:text-sm text-polar-800 dark:text-polar-200 block">
              Interface Color Theme
            </span>
            <span className="text-xs text-polar-500 dark:text-polar-400">
              Switch between Glacier Light and Arctic Dark graphite modes
            </span>
          </div>

          <div className="inline-flex rounded-lg p-1 bg-polar-100 dark:bg-polar-850 border border-polar-200 dark:border-polar-800 text-xs">
            <button
              onClick={() => theme !== 'light' && toggleTheme()}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${
                theme === 'light'
                  ? 'bg-white text-polar-900 shadow-sm'
                  : 'text-polar-500 hover:text-polar-800'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>Glacial Light</span>
            </button>
            <button
              onClick={() => theme !== 'dark' && toggleTheme()}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-polar-750 text-polar-100 shadow-sm'
                  : 'text-polar-500 hover:text-polar-200'
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-cyanTeal-dark" />
              <span>Polar Dark</span>
            </button>
          </div>
        </div>

        {/* Background Motion Toggle */}
        <div className="flex items-center justify-between gap-4 py-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xs sm:text-sm text-polar-800 dark:text-polar-200">
                Atmospheric Motion & Video Backdrop
              </span>
              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-cyanTeal/10 text-cyanTeal dark:text-cyanTeal-dark">
                Cinematic
              </span>
            </div>
            <span className="text-xs text-polar-500 dark:text-polar-400 mt-0.5 block">
              Enables looping polar mountain video and particle snowfall. Automatically respects prefers-reduced-motion.
            </span>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={motionEnabled}
              onChange={(e) => setMotionEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-polar-200 peer-focus:outline-none rounded-full peer dark:bg-polar-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-polar-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyanTeal"></div>
          </label>
        </div>
      </div>

      {/* Section 2: Research Station & Localization */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800 space-y-5">
        <h2 className="text-sm font-semibold text-polar-900 dark:text-polar-100 uppercase tracking-wider">
          Station Context & Localization
        </h2>

        {/* Active Station Selection */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-polar-100 dark:border-polar-800">
          <div>
            <span className="font-semibold text-xs sm:text-sm text-polar-800 dark:text-polar-200 block">
              Active Research Station
            </span>
            <span className="text-xs text-polar-500 dark:text-polar-400">
              Select monitored station microgrid profile
            </span>
          </div>

          <select
            value={activeStation}
            onChange={(e) => setActiveStation(e.target.value)}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-polar-50 dark:bg-polar-850 border border-polar-300 dark:border-polar-700 text-polar-800 dark:text-polar-200 focus:outline-none focus:ring-1 focus:ring-cyanTeal"
          >
            <option value="BHARATI">Bharati Station (Larsemann Hills)</option>
            <option value="MAITRI">Maitri Station (Schirmacher Oasis)</option>
          </select>
        </div>

        {/* Language Selector (i18n ready) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-polar-100 dark:border-polar-800">
          <div>
            <span className="font-semibold text-xs sm:text-sm text-polar-800 dark:text-polar-200 block">
              System Language (i18n)
            </span>
            <span className="text-xs text-polar-500 dark:text-polar-400">
              Antarctic Treaty Member State localization dictionary
            </span>
          </div>

          <select
            defaultValue="en"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-polar-50 dark:bg-polar-850 border border-polar-300 dark:border-polar-700 text-polar-800 dark:text-polar-200 focus:outline-none focus:ring-1 focus:ring-cyanTeal"
          >
            <option value="en">English (Primary)</option>
            <option value="hi" disabled>हिन्दी (Hindi) — Coming Soon</option>
            <option value="fr" disabled>Français (French) — Coming Soon</option>
            <option value="no" disabled>Norsk (Norwegian) — Coming Soon</option>
          </select>
        </div>

        {/* Unit Preferences */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
          <div>
            <span className="font-semibold text-xs sm:text-sm text-polar-800 dark:text-polar-200 block">
              Engineering Metric Units
            </span>
            <span className="text-xs text-polar-500 dark:text-polar-400">
              Standard telemetry units for temperature & power flow
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-lg p-0.5 bg-polar-100 dark:bg-polar-850 border border-polar-200 dark:border-polar-800 text-xs">
              <button
                onClick={() => setTemperatureUnit('C')}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  temperatureUnit === 'C'
                    ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                    : 'text-polar-500'
                }`}
              >
                Celsius (°C)
              </button>
              <button
                onClick={() => setTemperatureUnit('F')}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  temperatureUnit === 'F'
                    ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                    : 'text-polar-500'
                }`}
              >
                Fahrenheit (°F)
              </button>
            </div>

            <div className="inline-flex rounded-lg p-0.5 bg-polar-100 dark:bg-polar-850 border border-polar-200 dark:border-polar-800 text-xs">
              <button
                onClick={() => setPowerUnit('kW')}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  powerUnit === 'kW'
                    ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                    : 'text-polar-500'
                }`}
              >
                Kilowatts (kW)
              </button>
              <button
                onClick={() => setPowerUnit('MW')}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  powerUnit === 'MW'
                    ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                    : 'text-polar-500'
                }`}
              >
                Megawatts (MW)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Operator Identity & Security */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
        <h2 className="text-sm font-semibold text-polar-900 dark:text-polar-100 uppercase tracking-wider mb-4">
          Station Operator Session
        </h2>

        <div className="flex items-center gap-4 p-4 rounded-xl bg-polar-50 dark:bg-polar-850 border border-polar-200 dark:border-polar-800">
          <div className="w-12 h-12 rounded-xl bg-cyanTeal/20 border border-cyanTeal/40 text-cyanTeal dark:text-cyanTeal-dark flex items-center justify-center font-bold text-base font-mono">
            {user?.initials || 'RS'}
          </div>
          <div>
            <div className="font-semibold text-sm text-polar-900 dark:text-polar-100">
              {user?.name || 'R. Sharma'}
            </div>
            <div className="text-xs text-polar-500">
              {user?.role || 'Lead Energy Systems Operator'} · {user?.station || 'Bharati Station'}
            </div>
            <div className="text-[11px] font-mono text-cyanTeal dark:text-cyanTeal-dark mt-0.5">
              Access Scope: Mission Critical (Level 4 P-EMS Dispatcher)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

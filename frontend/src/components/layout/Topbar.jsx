import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Search,
  User,
  LogOut,
  Settings as SettingsIcon,
  ChevronDown,
  CloudSnow,
  Radio,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSystem } from '../../context/SystemContext';

export const Topbar = ({ collapsed }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { activeStation, setActiveStation, blizzardActive } = useSystem();
  const [stationTime, setStationTime] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [stationMenuOpen, setStationMenuOpen] = useState(false);

  // Simulated station local clock (Antarctic Station Time)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // UTC + 5 hrs for Larsemann Hills (Bharati Station)
      const antarcticDate = new Date(now.getTime() + 5 * 3600000);
      const timeStr = antarcticDate.toISOString().substring(11, 19);
      const dateStr = antarcticDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      });
      setStationTime(`${timeStr} UTC+5 · ${dateStr}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header
      className={`fixed top-0 right-0 z-20 h-16 transition-all duration-300 ${
        collapsed ? 'left-18' : 'left-64'
      } bg-white/90 dark:bg-polar-900/90 backdrop-blur-md border-b border-polar-200 dark:border-polar-800 px-4 sm:px-6 flex items-center justify-between shadow-subtle`}
    >
      {/* Left: Station Time & Location Switcher */}
      <div className="flex items-center gap-3 sm:gap-6">
        {/* Station Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setStationMenuOpen(!stationMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-polar-100 dark:bg-polar-800 text-polar-800 dark:text-polar-200 hover:bg-polar-200 dark:hover:bg-polar-750 transition-colors border border-polar-200 dark:border-polar-700"
          >
            <MapPin className="w-3.5 h-3.5 text-cyanTeal dark:text-cyanTeal-dark" />
            <span>{activeStation === 'BHARATI' ? 'Bharati Station' : 'Maitri Station'}</span>
            <ChevronDown className="w-3 h-3 text-polar-400" />
          </button>

          {stationMenuOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-60 rounded-xl polar-card border border-polar-200 dark:border-polar-700 shadow-xl p-2 z-50">
              <button
                onClick={() => {
                  setActiveStation('BHARATI');
                  setStationMenuOpen(false);
                }}
                className={`w-full text-left p-2 rounded-lg text-xs transition-colors flex flex-col ${
                  activeStation === 'BHARATI'
                    ? 'bg-cyanTeal/10 text-cyanTeal dark:text-cyanTeal-dark font-medium'
                    : 'text-polar-700 dark:text-polar-300 hover:bg-polar-100 dark:hover:bg-polar-800'
                }`}
              >
                <span className="font-semibold">Bharati Research Station</span>
                <span className="text-[11px] text-polar-500">69°24′S, 76°11′E · Larsemann Hills</span>
              </button>
              <button
                onClick={() => {
                  setActiveStation('MAITRI');
                  setStationMenuOpen(false);
                }}
                className={`w-full text-left p-2 rounded-lg text-xs transition-colors flex flex-col mt-1 ${
                  activeStation === 'MAITRI'
                    ? 'bg-cyanTeal/10 text-cyanTeal dark:text-cyanTeal-dark font-medium'
                    : 'text-polar-700 dark:text-polar-300 hover:bg-polar-100 dark:hover:bg-polar-800'
                }`}
              >
                <span className="font-semibold">Maitri Research Station</span>
                <span className="text-[11px] text-polar-500">70°46′S, 11°44′E · Schirmacher Oasis</span>
              </button>
            </div>
          )}
        </div>

        {/* Live Station Time */}
        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-polar-600 dark:text-polar-400">
          <Clock className="w-3.5 h-3.5 text-polar-400" />
          <span className="tabular-nums">{stationTime}</span>
        </div>
      </div>

      {/* Right: Quick Action, Blizzard Alert indicator, and Operator Menu */}
      <div className="flex items-center gap-3">
        {blizzardActive && (
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-xs font-semibold">
            <CloudSnow className="w-3.5 h-3.5 animate-spin text-amber-500" />
            <span>BLIZZARD ACTIVE</span>
          </div>
        )}

        {/* Search / Command palette button placeholder */}
        <button
          onClick={() => alert('ARCTOS Microgrid Command Palette: Press [Ctrl+K] to jump to sensors, load tiers, or generator commands.')}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs bg-polar-100/80 dark:bg-polar-800/80 text-polar-500 dark:text-polar-400 hover:bg-polar-200 dark:hover:bg-polar-750 border border-polar-200 dark:border-polar-700 transition-colors"
          title="Quick search"
        >
          <Search className="w-3.5 h-3.5" />
          <span>Search telemetry / sensors...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-white dark:bg-polar-700 text-polar-500 shadow-sm border border-polar-200 dark:border-polar-600">
            Ctrl K
          </kbd>
        </button>

        {/* User Profile & Dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2.5 p-1 sm:px-2.5 sm:py-1.5 rounded-lg hover:bg-polar-100 dark:hover:bg-polar-800 transition-colors border border-transparent hover:border-polar-200 dark:hover:border-polar-700"
          >
            <div className="w-8 h-8 rounded-full bg-cyanTeal/20 border border-cyanTeal/40 text-cyanTeal dark:text-cyanTeal-dark flex items-center justify-center font-bold text-xs font-mono">
              {user?.initials || 'RS'}
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-semibold text-polar-900 dark:text-polar-100 leading-tight">
                {user?.name || 'R. Sharma'}
              </span>
              <span className="text-[11px] text-polar-500 dark:text-polar-400 leading-tight truncate max-w-[130px]">
                {user?.role || 'Station Operator'}
              </span>
            </div>
            <ChevronDown className="w-3 h-3 text-polar-400 hidden sm:block" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 rounded-xl polar-card border border-polar-200 dark:border-polar-700 shadow-xl py-2 z-50">
              <div className="px-3 py-2 border-b border-polar-100 dark:border-polar-800">
                <div className="font-semibold text-xs text-polar-900 dark:text-polar-100">
                  {user?.name || 'R. Sharma'}
                </div>
                <div className="text-[11px] text-polar-500 truncate">
                  {user?.email || 'r.sharma@ncaor.gov.in'}
                </div>
                <div className="text-[10px] text-cyanTeal dark:text-cyanTeal-dark font-medium mt-0.5">
                  {user?.role || 'Lead Energy Systems Operator'}
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    navigate('/settings');
                  }}
                  className="w-full px-3 py-2 text-left text-xs text-polar-700 dark:text-polar-300 hover:bg-polar-100 dark:hover:bg-polar-800 flex items-center gap-2 transition-colors"
                >
                  <SettingsIcon className="w-3.5 h-3.5" />
                  <span>Terminal Settings</span>
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full px-3 py-2 text-left text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Terminate Session (Log Out)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

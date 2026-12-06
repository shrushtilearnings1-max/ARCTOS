import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Activity,
  TrendingUp,
  Cpu,
  Satellite,
  AlertCircle,
  Settings,
  Sun,
  Moon,
  Compass,
  ChevronLeft,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = ({ collapsed, setCollapsed }) => {
  const { theme, toggleTheme, blizzardActive } = useSystem();
  const { user } = useAuth();

  const navItems = [
    { to: '/', label: 'Overview', icon: LayoutDashboard },
    { to: '/monitoring', label: 'Live Monitoring', icon: Activity },
    { to: '/forecasting', label: 'Forecasting (Preview)', icon: TrendingUp },
    { to: '/loads', label: 'Load Management', icon: Cpu },
    { to: '/satellite', label: 'Satellite Monitoring', icon: Satellite },
    { to: '/alerts', label: 'Alerts & Health', icon: AlertCircle },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 h-full z-30 flex flex-col transition-all duration-300 border-r ${
        collapsed ? 'w-18' : 'w-64'
      } bg-white/95 dark:bg-polar-900/95 backdrop-blur-md border-polar-200 dark:border-polar-800 shadow-sm`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-polar-100 dark:border-polar-800">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-lg bg-polar-900 dark:bg-polar-800 flex items-center justify-center shrink-0 border border-cyanTeal/40 shadow-inner">
            <Compass className="w-5 h-5 text-cyanTeal dark:text-cyanTeal-dark" />
          </div>
          {!collapsed && (
            <div className="flex flex-col truncate">
              <span className="font-bold text-base tracking-wider text-polar-900 dark:text-polar-50 font-sans">
                ARCTOS
              </span>
              <span className="text-[10px] uppercase tracking-widest text-polar-500 dark:text-polar-400 font-medium">
                P-EMS · Antarctica
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-md text-polar-400 hover:text-polar-700 dark:hover:text-polar-200 hover:bg-polar-100 dark:hover:bg-polar-800 transition-colors"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-cyanTeal/10 dark:bg-cyanTeal/15 text-cyanTeal dark:text-cyanTeal-dark font-semibold border-l-3 border-cyanTeal'
                    : 'text-polar-600 dark:text-polar-400 hover:text-polar-900 dark:hover:text-polar-100 hover:bg-polar-100/60 dark:hover:bg-polar-800/60'
                }`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Station Operator Status Banner */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-3 rounded-lg bg-polar-50 dark:bg-polar-850 border border-polar-200 dark:border-polar-800 text-xs">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`w-2 h-2 rounded-full ${
                blizzardActive ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'
              }`}
            />
            <span className="font-semibold text-polar-800 dark:text-polar-200 truncate">
              {blizzardActive ? 'Blizzard State' : 'Microgrid Nominal'}
            </span>
          </div>
          <div className="text-[11px] text-polar-500 dark:text-polar-400 truncate">
            {user?.station || 'Bharati Station (NCAOR)'}
          </div>
        </div>
      )}

      {/* Footer: Theme Toggle */}
      <div className="p-3 border-t border-polar-100 dark:border-polar-800 flex items-center justify-between gap-2">
        <button
          onClick={toggleTheme}
          className={`flex items-center gap-2.5 p-2 rounded-lg text-xs font-medium text-polar-600 dark:text-polar-300 hover:bg-polar-100 dark:hover:bg-polar-800 transition-colors ${
            collapsed ? 'w-full justify-center' : ''
          }`}
          title="Toggle Light / Dark theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-polar-600" />
          )}
          {!collapsed && <span>{theme === 'dark' ? 'Glacial Light' : 'Polar Dark'}</span>}
        </button>

        {!collapsed && (
          <span className="text-[10px] font-mono text-polar-400 dark:text-polar-500">
            v1.0.0
          </span>
        )}
      </div>
    </aside>
  );
};

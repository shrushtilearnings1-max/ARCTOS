import React from 'react';
import {
  Sun,
  Wind,
  Thermometer,
  CloudSnow,
  Zap,
  TrendingUp,
  AlertCircle,
  Eye,
  Info,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';

export const SatelliteInsights = ({ station, layerId, date, collapsed, onToggleCollapse }) => {
  const { systemStatus, blizzardActive } = useSystem();

  // If station has no live telemetry in current prototype
  if (!station.hasTelemetry) {
    return (
      <div className="arctos-sat-glass-panel rounded-xl p-4 border border-polar-200 dark:border-polar-800 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-polar-400" />
            <h3 className="font-semibold text-xs text-polar-800 dark:text-polar-200">
              Station Telemetry Link
            </h3>
          </div>
          <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-polar-200/50 dark:bg-polar-800 text-polar-500">
            External Station
          </span>
        </div>
        <p className="text-xs text-polar-500 dark:text-polar-400 mt-2 leading-relaxed">
          No linked telemetry available for {station.name}. Telemetry integration is currently active for Bharati and Maitri stations.
        </p>
      </div>
    );
  }

  const kpis = systemStatus?.kpis || {
    solar_generation_kw: 34.2,
    wind_generation_kw: 42.8,
    current_load_kw: 64.0,
    bess_soc_pct: 78.4,
  };

  const env = systemStatus?.environment || {
    ambient_temp_c: -26.5,
    wind_speed_ms: 18.2,
    weather_condition: 'Clear Glacial / Katabatic Wind',
  };

  return (
    <div className="arctos-sat-glass-panel rounded-xl border border-polar-200 dark:border-polar-800 shadow-lg overflow-hidden transition-all duration-300">
      {/* Header with collapse toggle */}
      <div
        onClick={onToggleCollapse}
        className="p-3.5 flex items-center justify-between cursor-pointer border-b border-polar-100 dark:border-polar-800 hover:bg-polar-100/30 dark:hover:bg-polar-800/30 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-cyanTeal/10 text-cyanTeal dark:text-cyanTeal-dark">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-xs text-polar-900 dark:text-polar-100">
              Satellite Environmental & Energy Insights
            </h3>
            <span className="text-[10px] text-polar-500 block">
              Correlated with {station.name} SCADA telemetry
            </span>
          </div>
        </div>

        <button className="text-polar-400 hover:text-polar-700 dark:hover:text-polar-200 p-1">
          {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      {/* Expandable Content Body */}
      {!collapsed && (
        <div className="p-3.5 space-y-3">
          {/* Card 1: Snow/Ice Albedo & Bifacial Solar Gain */}
          <div className="p-3 rounded-lg bg-polar-50/80 dark:bg-polar-850/80 border border-polar-100 dark:border-polar-800 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-polar-800 dark:text-polar-200 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Cryosphere Albedo & Solar Yield</span>
              </span>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                +14.2% Bifacial Gain (Estimated)
              </span>
            </div>
            <p className="text-[11px] text-polar-600 dark:text-polar-400 leading-relaxed">
              Visible snow cover reflectance across Larsemann Hills provides sustained ground albedo (~0.88), illuminating underside of bifacial solar PV arrays. Current output: <span className="font-mono font-semibold">{kpis.solar_generation_kw} kW</span>.
            </p>
          </div>

          {/* Card 2: Katabatic Wind & Surface Leads */}
          <div className="p-3 rounded-lg bg-polar-50/80 dark:bg-polar-850/80 border border-polar-100 dark:border-polar-800 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-polar-800 dark:text-polar-200 flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-cyanTeal dark:text-cyanTeal-dark" />
                <span>Katabatic Flow & Wind Yield</span>
              </span>
              <span className="text-[10px] font-mono text-polar-500">
                {env.wind_speed_ms} m/s
              </span>
            </div>
            <p className="text-[11px] text-polar-600 dark:text-polar-400 leading-relaxed">
              Satellite cloud streak orientation aligns with ESE katabatic vector draining from the polar ice cap. Wind turbine output currently contributing <span className="font-mono font-semibold">{kpis.wind_generation_kw} kW</span> to microgrid.
            </p>
          </div>

          {/* Card 3: Blizzard / Whiteout Alert Correlation */}
          {blizzardActive ? (
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs">
              <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-semibold mb-1">
                <CloudSnow className="w-4 h-4 text-amber-500 animate-spin" />
                <span>Storm Protocol Synchronized</span>
              </div>
              <p className="text-[11px] text-polar-700 dark:text-polar-300 leading-relaxed">
                Severe blizzard whiteout obscuring optical satellites. Solar array output suppressed to baseline. Microgrid governor in automated emergency shedding.
              </p>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-polar-50/80 dark:bg-polar-850/80 border border-polar-100 dark:border-polar-800 text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-polar-800 dark:text-polar-200 flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                  <span>Ambient Station Surface Temp</span>
                </span>
                <span className="font-mono font-semibold text-polar-900 dark:text-polar-100">
                  {env.ambient_temp_c}°C
                </span>
              </div>
              <p className="text-[11px] text-polar-500 leading-relaxed">
                Condition: {env.weather_condition}. Heating load demand stable.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

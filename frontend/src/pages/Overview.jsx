import React from 'react';
import {
  Zap,
  Sun,
  Wind,
  BatteryCharging,
  Flame,
  Activity,
  ShieldCheck,
  Thermometer,
  Gauge,
  Compass,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { EnergyMixChart } from '../components/charts/EnergyMixChart';
import { PolarBackdrop } from '../components/atmosphere/PolarBackdrop';

export const Overview = () => {
  const { systemStatus, history, alerts, blizzardActive, activeStation } = useSystem();
  const { user } = useAuth();

  const kpis = systemStatus?.kpis || {
    current_load_kw: 64.0,
    current_load_delta_pct: 1.8,
    solar_generation_kw: 34.2,
    solar_delta_pct: 6.4,
    wind_generation_kw: 42.8,
    wind_delta_pct: 11.2,
    bess_soc_pct: 78.4,
    bess_flow_kw: 8.4,
    bess_delta_pct: 3.1,
    generator_status: 'STANDBY',
    generator_kw: 0.0,
    total_generation_kw: 77.0,
    renewable_fraction_pct: 100.0,
  };

  const grid = systemStatus?.grid_metrics || {
    bus_frequency_hz: 50.012,
    dc_bus_voltage_v: 651.2,
    power_factor: 0.985,
    inverter_efficiency_pct: 98.4,
  };

  const env = systemStatus?.environment || {
    ambient_temp_c: -26.5,
    wind_speed_ms: 18.2,
    wind_direction: 'ESE 114° (Katabatic)',
    solar_irradiance_wm2: 415.0,
    weather_condition: 'Clear Glacial / Katabatic Wind',
  };

  const stationName = activeStation === 'BHARATI' ? 'Bharati Research Station' : 'Maitri Research Station';
  const coords = activeStation === 'BHARATI' ? "69°24'28\"S, 76°11'14\"E · Larsemann Hills" : "70°46'00\"S, 11°44'00\"E · Schirmacher Oasis";

  return (
    <div className="space-y-6">
      {/* Hero Header Strip with Polar Backdrop Scrim */}
      <div className="relative overflow-hidden rounded-2xl border border-polar-200 dark:border-polar-800 p-6 sm:p-8 shadow-sm">
        {/* Strip backdrop */}
        <PolarBackdrop mode="strip" height="100%" className="absolute inset-0 z-0 rounded-none border-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark border border-cyanTeal/30">
                P-EMS Operational Dashboard
              </span>
              <StatusBadge status={systemStatus?.station?.overall_health || 'NOMINAL'} size="sm" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
              {stationName}
            </h1>
            <p className="text-xs sm:text-sm text-polar-600 dark:text-polar-300 mt-1 flex items-center gap-2">
              <span>{coords}</span>
              <span>·</span>
              <span>Operator: {user?.name || 'R. Sharma'}</span>
            </p>
          </div>

          {/* Environmental Telemetry Tag */}
          <div className="flex items-center gap-3 sm:gap-4 bg-white/90 dark:bg-polar-900/90 backdrop-blur-md p-3.5 rounded-xl border border-polar-200 dark:border-polar-800 self-start md:self-auto shadow-sm">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-cyanTeal dark:text-cyanTeal-dark" />
              <div>
                <div className="text-[10px] uppercase text-polar-500 font-medium">Ambient Temp</div>
                <div className="text-sm font-semibold font-mono text-polar-900 dark:text-polar-100">
                  {env.ambient_temp_c}°C
                </div>
              </div>
            </div>
            <div className="h-7 w-px bg-polar-200 dark:bg-polar-800" />
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-cyanTeal dark:text-cyanTeal-dark" />
              <div>
                <div className="text-[10px] uppercase text-polar-500 font-medium">Wind Telemetry</div>
                <div className="text-sm font-semibold font-mono text-polar-900 dark:text-polar-100">
                  {env.wind_speed_ms} m/s
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Row of KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* KPI 1: Current Station Load */}
        <StatCard
          title="Current Station Load"
          value={kpis.current_load_kw}
          unit="kW"
          decimals={1}
          delta={kpis.current_load_delta_pct}
          icon={Zap}
          iconColor="text-blue-600 dark:text-blue-400"
          iconBg="bg-blue-500/10 dark:bg-blue-500/15"
          detail="Demand Curve"
        />

        {/* KPI 2: Solar PV Generation */}
        <StatCard
          title="Solar PV Generation"
          value={kpis.solar_generation_kw}
          unit="kW"
          decimals={1}
          delta={kpis.solar_delta_pct}
          icon={Sun}
          iconColor="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-500/10 dark:bg-amber-500/15"
          detail={blizzardActive ? 'Snow Whiteout' : 'Albedo Boosted'}
        />

        {/* KPI 3: Polar Wind Turbines */}
        <StatCard
          title="Wind Turbines Output"
          value={kpis.wind_generation_kw}
          unit="kW"
          decimals={1}
          delta={kpis.wind_delta_pct}
          icon={Wind}
          iconColor="text-cyanTeal dark:text-cyanTeal-dark"
          iconBg="bg-cyanTeal/10 dark:bg-cyanTeal/15"
          detail="Katabatic Flow"
        />

        {/* KPI 4: Battery Storage SoC */}
        <StatCard
          title="BESS State of Charge"
          value={kpis.bess_soc_pct}
          unit="%"
          decimals={1}
          delta={kpis.bess_delta_pct}
          icon={BatteryCharging}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-500/10 dark:bg-emerald-500/15"
          detail={kpis.bess_flow_kw >= 0 ? `+${kpis.bess_flow_kw} kW Charge` : `${kpis.bess_flow_kw} kW Discharge`}
        />

        {/* KPI 5: Backup Diesel Generator */}
        <StatCard
          title="Diesel Generator (DG-1)"
          value={kpis.generator_status === 'STANDBY' ? 'STANDBY' : `${kpis.generator_kw} kW`}
          unit=""
          icon={Flame}
          iconColor="text-slate-600 dark:text-slate-400"
          iconBg="bg-slate-500/10 dark:bg-slate-500/15"
          statusBadge={<StatusBadge status={kpis.generator_status} size="sm" />}
          detail={kpis.generator_status === 'STANDBY' ? 'Zero Fuel Burn' : 'CAT 120kW Active'}
        />
      </div>

      {/* Primary 24h Energy Mix Chart & System Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 24-Hour Energy Mix Chart (Span 2 cols) */}
        <div className="lg:col-span-2 polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div>
              <h2 className="text-base font-semibold text-polar-900 dark:text-polar-100 font-sans">
                24-Hour Energy Mix vs. Station Load
              </h2>
              <p className="text-xs text-polar-500 dark:text-polar-400">
                Hourly stacked renewable yield & auxiliary generation profile
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyanTeal/10 text-cyanTeal dark:text-cyanTeal-dark text-xs font-semibold">
              <Activity className="w-3.5 h-3.5" />
              <span>{kpis.renewable_fraction_pct}% Renewable</span>
            </div>
          </div>

          <EnergyMixChart data={history} height={320} />
        </div>

        {/* Microgrid System Status & Power Quality Summary (Span 1 col) */}
        <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-polar-100 dark:border-polar-800">
              <h3 className="font-semibold text-sm text-polar-900 dark:text-polar-100">
                Microgrid Bus Telemetry
              </h3>
              <StatusBadge status={systemStatus?.station?.overall_health || 'NOMINAL'} size="sm" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-polar-500 dark:text-polar-400">Main Bus Frequency:</span>
                <span className="font-mono font-semibold text-polar-800 dark:text-polar-200 tabular-nums">
                  {grid.bus_frequency_hz} Hz
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-polar-500 dark:text-polar-400">Common DC Bus Voltage:</span>
                <span className="font-mono font-semibold text-polar-800 dark:text-polar-200 tabular-nums">
                  {grid.dc_bus_voltage_v} VDC
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-polar-500 dark:text-polar-400">Microgrid Power Factor:</span>
                <span className="font-mono font-semibold text-polar-800 dark:text-polar-200 tabular-nums">
                  {grid.power_factor} (Lagging)
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-polar-500 dark:text-polar-400">Bi-directional Inverter:</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {grid.inverter_efficiency_pct}% Eff.
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-polar-500 dark:text-polar-400">Weather Environment:</span>
                <span className="font-medium text-polar-700 dark:text-polar-300 text-right truncate max-w-[170px]">
                  {env.weather_condition}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-polar-100 dark:border-polar-800">
            <div className="rounded-lg bg-polar-50 dark:bg-polar-850 p-3 text-xs border border-polar-200 dark:border-polar-800">
              <span className="font-semibold text-polar-800 dark:text-polar-200 block mb-0.5">
                {systemStatus?.station?.health_label || 'Optimal Antarctic Microgrid'}
              </span>
              <p className="text-[11px] text-polar-500 dark:text-polar-400 leading-relaxed">
                Autonomous P-EMS governor maintaining frequency stability across high-inertia wind turbines and BESS bi-directional inverter.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Event Log Feed */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-semibold text-polar-900 dark:text-polar-100 font-sans">
              Recent Activity & Safety Log
            </h2>
            <p className="text-xs text-polar-500 dark:text-polar-400">
              Station supervisory events, automated tier drops, and diagnostic entries
            </p>
          </div>
          <span className="text-xs font-mono text-polar-400">Live Polling (3.5s)</span>
        </div>

        <div className="divide-y divide-polar-100 dark:divide-polar-800">
          {alerts && alerts.slice(0, 5).map((log) => (
            <div key={log.id} className="py-3 flex items-start justify-between gap-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  <StatusBadge status={log.severity} size="sm" />
                </div>
                <div>
                  <span className="font-semibold text-polar-800 dark:text-polar-200 block">
                    {log.title}
                  </span>
                  <p className="text-polar-600 dark:text-polar-400 mt-0.5 text-[11px] leading-relaxed">
                    {log.description}
                  </p>
                  <span className="text-[10px] text-polar-400 dark:text-polar-500 mt-1 block">
                    Source: {log.source}
                  </span>
                </div>
              </div>
              <span className="font-mono text-[11px] text-polar-400 dark:text-polar-500 shrink-0">
                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

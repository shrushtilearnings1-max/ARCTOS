import React, { useState } from 'react';
import {
  Activity,
  Gauge,
  Sliders,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Cpu,
  Radio,
  Zap,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { MetricGauge } from '../components/common/MetricGauge';
import { LiveTelemetryChart } from '../components/charts/LiveTelemetryChart';
import { StatusBadge } from '../components/common/StatusBadge';
import { PolarBackdrop } from '../components/atmosphere/PolarBackdrop';

export const LiveMonitoring = () => {
  const { systemStatus, sensors, toggleSensorFault, refreshTelemetry, lastHeartbeat } = useSystem();
  const [faultingId, setFaultingId] = useState(null);

  const kpis = systemStatus?.kpis || {
    current_load_kw: 64.0,
    solar_generation_kw: 34.2,
    wind_generation_kw: 42.8,
    bess_soc_pct: 78.4,
    generator_kw: 0.0,
  };

  const handleToggleFault = async (sensorId) => {
    setFaultingId(sensorId);
    try {
      await toggleSensorFault(sensorId);
    } finally {
      setFaultingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Slim Polar Video Header Strip */}
      <div className="relative overflow-hidden rounded-2xl border border-polar-200 dark:border-polar-800 p-6 shadow-sm">
        <PolarBackdrop mode="strip" height="100%" className="absolute inset-0 z-0 rounded-none border-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark border border-cyanTeal/30">
                Substation Instrumentation
              </span>
              <span className="text-xs text-polar-500 font-mono">
                Heartbeat: {lastHeartbeat.toLocaleTimeString()}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
              Live Microgrid Monitoring & Telemetry
            </h1>
            <p className="text-xs sm:text-sm text-polar-600 dark:text-polar-300 mt-1">
              Synchronous streaming metrics across inverters, energy storage, and Arctic meteorological stations
            </p>
          </div>

          <button
            onClick={() => refreshTelemetry()}
            className="self-start sm:self-auto flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/90 dark:bg-polar-800/90 text-polar-700 dark:text-polar-300 border border-polar-200 dark:border-polar-700 hover:bg-polar-100 dark:hover:bg-polar-750 transition-colors shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyanTeal" />
            <span>Poll Now</span>
          </button>
        </div>
      </div>

      {/* Radial / Progress Gauges Row */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
        <h2 className="text-sm font-semibold text-polar-800 dark:text-polar-200 uppercase tracking-wider mb-4">
          Real-Time Microgrid Power Flow Gauges
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="polar-card rounded-xl p-2 border border-polar-100 dark:border-polar-800/80">
            <MetricGauge
              value={kpis.bess_soc_pct}
              max={100}
              label="Battery SoC"
              sublabel="LiFePO4 200kWh"
              unit="%"
              color="#059669"
            />
          </div>

          <div className="polar-card rounded-xl p-2 border border-polar-100 dark:border-polar-800/80">
            <MetricGauge
              value={kpis.solar_generation_kw}
              max={60}
              label="Solar PV"
              sublabel="Bifacial Array"
              unit="kW"
              color="#D97706"
            />
          </div>

          <div className="polar-card rounded-xl p-2 border border-polar-100 dark:border-polar-800/80">
            <MetricGauge
              value={kpis.wind_generation_kw}
              max={80}
              label="Wind Turbines"
              sublabel="Katabatic 4x20kW"
              unit="kW"
              color="#0E8388"
            />
          </div>

          <div className="polar-card rounded-xl p-2 border border-polar-100 dark:border-polar-800/80">
            <MetricGauge
              value={kpis.current_load_kw}
              max={90}
              label="Station Demand"
              sublabel="Aggregate Load"
              unit="kW"
              color="#2563EB"
            />
          </div>

          <div className="polar-card rounded-xl p-2 border border-polar-100 dark:border-polar-800/80 col-span-2 sm:col-span-1">
            <MetricGauge
              value={kpis.generator_kw}
              max={120}
              label="Diesel Genset"
              sublabel="CAT 120kW DG-1"
              unit="kW"
              color="#64748B"
            />
          </div>
        </div>
      </div>

      {/* Live Scrolling 60-Second Line Chart */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div>
            <h2 className="text-base font-semibold text-polar-900 dark:text-polar-100 font-sans">
              60-Second Real-Time Telemetry Stream
            </h2>
            <p className="text-xs text-polar-500 dark:text-polar-400">
              Live continuous telemetry polled at 3.5s intervals from station SCADA bus
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>LIVE STREAM</span>
          </div>
        </div>

        <LiveTelemetryChart height={280} />
      </div>

      {/* Physical Sensor Matrix with Interactive Fault Simulation */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-semibold text-polar-900 dark:text-polar-100 font-sans">
              Physical Sensor Instrumentation & Diagnostic Controls
            </h2>
            <p className="text-xs text-polar-500 dark:text-polar-400">
              Interactive test console: Click "Simulate Sensor Fault" to trigger immediate alarm propagation
            </p>
          </div>
          <span className="text-xs font-mono text-polar-500">
            {sensors.filter((s) => s.status === 'FAULT').length} Active Faults
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sensors.map((sensor) => {
            const isFault = sensor.status === 'FAULT';
            return (
              <div
                key={sensor.id}
                className={`polar-card rounded-xl p-4 border transition-all duration-200 flex flex-col justify-between ${
                  isFault
                    ? 'border-rose-500/50 bg-rose-500/5 dark:bg-rose-500/10'
                    : 'border-polar-200 dark:border-polar-800 hover:border-polar-300 dark:hover:border-polar-700'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-polar-800 dark:text-polar-200 line-clamp-1">
                      {sensor.name}
                    </span>
                    <StatusBadge status={sensor.status} size="sm" />
                  </div>

                  <div className="text-[11px] text-polar-500 dark:text-polar-400 mb-3">
                    {sensor.location}
                  </div>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span
                      className={`text-2xl font-bold font-mono ${
                        isFault ? 'text-rose-600 dark:text-rose-400' : 'text-polar-900 dark:text-polar-50'
                      }`}
                    >
                      {Number(sensor.current_value).toFixed(1)}
                    </span>
                    <span className="text-xs font-medium text-polar-500">{sensor.unit}</span>
                  </div>
                </div>

                {/* Interactive Fault Injection Button */}
                <button
                  onClick={() => handleToggleFault(sensor.id)}
                  disabled={faultingId === sensor.id}
                  className={`w-full py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isFault
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                      : 'bg-polar-100 dark:bg-polar-800 hover:bg-rose-500/10 text-polar-700 dark:text-polar-300 hover:text-rose-600 dark:hover:text-rose-400 border border-polar-200 dark:border-polar-700'
                  }`}
                >
                  {faultingId === sensor.id
                    ? 'Injecting...'
                    : isFault
                    ? 'Restore Sensor Telemetry'
                    : 'Simulate Sensor Fault'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

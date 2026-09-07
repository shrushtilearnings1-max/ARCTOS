import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useSystem } from '../../context/SystemContext';
import { THEME_TOKENS } from '../../theme/tokens';

export const EnergyMixChart = ({ data = [], height = 340 }) => {
  const { theme } = useSystem();
  const [timeRange, setTimeRange] = useState(24);
  const colors = THEME_TOKENS[theme]?.chart || THEME_TOKENS.light.chart;

  // Filter data by selected time range
  const filteredData = data.slice(-timeRange);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="polar-card rounded-lg p-3 shadow-lg text-xs min-w-[170px] border border-polar-200 dark:border-polar-700">
        <div className="font-semibold text-polar-800 dark:text-polar-200 mb-2 pb-1 border-b border-polar-100 dark:border-polar-800">
          Station Time: {label}
        </div>
        <div className="space-y-1.5 font-mono">
          {payload.map((entry, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-polar-600 dark:text-polar-400 font-sans">{entry.name}:</span>
              </div>
              <span className="font-semibold text-polar-900 dark:text-polar-100 tabular-nums">
                {Number(entry.value).toFixed(1)} kW
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="text-xs text-polar-500 dark:text-polar-400">
          Units: Kilowatts (kW) · Microgrid Total
        </div>
        <div className="inline-flex rounded-lg p-0.5 bg-polar-100 dark:bg-polar-850 border border-polar-200 dark:border-polar-800 text-xs">
          {[6, 12, 24].map((hours) => (
            <button
              key={hours}
              onClick={() => setTimeRange(hours)}
              className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                timeRange === hours
                  ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                  : 'text-polar-500 dark:text-polar-400 hover:text-polar-800 dark:hover:text-polar-200'
              }`}
            >
              Last {hours}h
            </button>
          ))}
        </div>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="solarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.solar} stopOpacity={0.4} />
                <stop offset="95%" stopColor={colors.solar} stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="windGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.wind} stopOpacity={0.4} />
                <stop offset="95%" stopColor={colors.wind} stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="genGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.generator} stopOpacity={0.4} />
                <stop offset="95%" stopColor={colors.generator} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}
              vertical={false}
            />

            <XAxis
              dataKey="time_label"
              stroke={theme === 'dark' ? '#5A7285' : '#839DB2'}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={theme === 'dark' ? '#5A7285' : '#839DB2'}
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v} kW`}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="solar_kw"
              name="Solar PV"
              stroke={colors.solar}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#solarGrad)"
              stackId="gen"
            />
            <Area
              type="monotone"
              dataKey="wind_kw"
              name="Wind Turbines"
              stroke={colors.wind}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#windGrad)"
              stackId="gen"
            />
            <Area
              type="monotone"
              dataKey="generator_kw"
              name="Diesel Generator"
              stroke={colors.generator}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#genGrad)"
              stackId="gen"
            />

            {/* Total Station Load Overlay */}
            <Line
              type="monotone"
              dataKey="load_kw"
              name="Station Load Demand"
              stroke={colors.load}
              strokeWidth={2.5}
              dot={false}
              strokeDasharray="4 3"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend row */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-3 text-xs text-polar-600 dark:text-polar-400">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-1.5 rounded-full" style={{ backgroundColor: colors.solar }} />
          <span>Solar PV</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-1.5 rounded-full" style={{ backgroundColor: colors.wind }} />
          <span>Wind Turbines</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-1.5 rounded-full" style={{ backgroundColor: colors.generator }} />
          <span>Diesel Generator</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 border-b-2 border-dashed" style={{ borderColor: colors.load }} />
          <span className="font-medium text-polar-800 dark:text-polar-200">Load Demand</span>
        </div>
      </div>
    </div>
  );
};

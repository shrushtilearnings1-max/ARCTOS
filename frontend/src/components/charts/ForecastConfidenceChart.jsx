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
} from 'recharts';
import { useSystem } from '../../context/SystemContext';
import { THEME_TOKENS } from '../../theme/tokens';

export const ForecastConfidenceChart = ({ forecastData, height = 340 }) => {
  const { theme } = useSystem();
  const [metric, setMetric] = useState('wind'); // 'wind' | 'solar' | 'load'
  const colors = THEME_TOKENS[theme]?.chart || THEME_TOKENS.light.chart;

  if (!forecastData || !forecastData.points) {
    return (
      <div className="flex items-center justify-center h-64 text-polar-400 text-sm">
        Synthesizing 48h neural forecast vectors...
      </div>
    );
  }

  const points = forecastData.points;

  const metricConfig = {
    wind: {
      title: 'Wind Turbine Generation (Katabatic 48h Model)',
      color: colors.wind,
      predKey: 'wind_predicted',
      lowerKey: 'wind_lower',
      upperKey: 'wind_upper',
      unit: 'kW',
    },
    solar: {
      title: 'Solar PV Yield (Snow Albedo + Satellite Cloud Index)',
      color: colors.solar,
      predKey: 'solar_predicted',
      lowerKey: 'solar_lower',
      upperKey: 'solar_upper',
      unit: 'kW',
    },
    load: {
      title: 'Station Thermal & Habitational Load Envelope',
      color: colors.load,
      predKey: 'load_predicted',
      lowerKey: 'load_lower',
      upperKey: 'load_upper',
      unit: 'kW',
    },
  };

  const current = metricConfig[metric];

  // Prepare data with interval spread for Area visualization
  const chartPoints = points.map((p) => ({
    ...p,
    bandLower: p[current.lowerKey],
    bandRange: p[current.upperKey] - p[current.lowerKey],
    predValue: p[current.predKey],
  }));

  return (
    <div className="w-full">
      {/* Metric Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-sm font-semibold text-polar-800 dark:text-polar-200">
            {current.title}
          </span>
          <div className="text-xs text-polar-500 dark:text-polar-400">
            Shaded envelope denotes 95% Bayesian Confidence Interval
          </div>
        </div>

        <div className="inline-flex rounded-lg p-0.5 bg-polar-100 dark:bg-polar-850 border border-polar-200 dark:border-polar-800 text-xs">
          <button
            onClick={() => setMetric('wind')}
            className={`px-3 py-1.5 rounded-md font-medium transition-all ${
              metric === 'wind'
                ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                : 'text-polar-500 dark:text-polar-400 hover:text-polar-800 dark:hover:text-polar-200'
            }`}
          >
            Wind Forecast
          </button>
          <button
            onClick={() => setMetric('solar')}
            className={`px-3 py-1.5 rounded-md font-medium transition-all ${
              metric === 'solar'
                ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                : 'text-polar-500 dark:text-polar-400 hover:text-polar-800 dark:hover:text-polar-200'
            }`}
          >
            Solar Forecast
          </button>
          <button
            onClick={() => setMetric('load')}
            className={`px-3 py-1.5 rounded-md font-medium transition-all ${
              metric === 'load'
                ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                : 'text-polar-500 dark:text-polar-400 hover:text-polar-800 dark:hover:text-polar-200'
            }`}
          >
            Load Forecast
          </button>
        </div>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <AreaChart data={chartPoints} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="bandGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={current.color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={current.color} stopOpacity={0.08} />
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
              interval={5}
            />
            <YAxis
              stroke={theme === 'dark' ? '#5A7285' : '#839DB2'}
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v} kW`}
            />

            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;
                const pt = payload[0].payload;
                return (
                  <div className="polar-card rounded-lg p-3 shadow-lg text-xs font-mono border border-polar-200 dark:border-polar-700">
                    <div className="font-semibold font-sans text-polar-800 dark:text-polar-200 mb-1 pb-1 border-b border-polar-100 dark:border-polar-800">
                      {pt.time_label} (+{pt.hour_offset}h)
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between gap-3 text-cyanTeal dark:text-cyanTeal-dark font-semibold">
                        <span>Expected Yield:</span>
                        <span className="tabular-nums">{pt.predValue} kW</span>
                      </div>
                      <div className="flex justify-between gap-3 text-polar-500 dark:text-polar-400">
                        <span>Upper (97.5%):</span>
                        <span className="tabular-nums">{pt[current.upperKey]} kW</span>
                      </div>
                      <div className="flex justify-between gap-3 text-polar-500 dark:text-polar-400">
                        <span>Lower (2.5%):</span>
                        <span className="tabular-nums">{pt[current.lowerKey]} kW</span>
                      </div>
                      <div className="pt-1 text-[11px] font-sans text-polar-400 dark:text-polar-500 border-t border-polar-100 dark:border-polar-800">
                        Condition: {pt.weather_condition}
                      </div>
                    </div>
                  </div>
                );
              }}
            />

            {/* Base transparent offset to raise band to lower bound */}
            <Area
              type="monotone"
              dataKey="bandLower"
              stackId="band"
              stroke="none"
              fill="transparent"
            />
            {/* Shaded confidence interval band */}
            <Area
              type="monotone"
              dataKey="bandRange"
              stackId="band"
              stroke={current.color}
              strokeWidth={1}
              strokeDasharray="2 2"
              fill="url(#bandGrad)"
              name="95% Confidence Band"
            />

            {/* Main expected prediction line */}
            <Line
              type="monotone"
              dataKey="predValue"
              name="Predicted Yield"
              stroke={current.color}
              strokeWidth={2.5}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useSystem } from '../../context/SystemContext';
import { THEME_TOKENS } from '../../theme/tokens';

export const LiveTelemetryChart = ({ height = 280 }) => {
  const { systemStatus, theme } = useSystem();
  const [streamData, setStreamData] = useState([]);
  const colors = THEME_TOKENS[theme]?.chart || THEME_TOKENS.light.chart;

  // Append new data points whenever systemStatus updates
  useEffect(() => {
    if (!systemStatus || !systemStatus.kpis) return;

    const now = new Date();
    const timeLabel = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    const newPoint = {
      time: timeLabel,
      solar: systemStatus.kpis.solar_generation_kw,
      wind: systemStatus.kpis.wind_generation_kw,
      load: systemStatus.kpis.current_load_kw,
      generator: systemStatus.kpis.generator_kw,
    };

    setStreamData((prev) => {
      const next = [...prev, newPoint];
      // Keep last 16 points (~60 seconds window)
      return next.slice(-16);
    });
  }, [systemStatus]);

  // Fill initial dummy stream if empty
  useEffect(() => {
    if (streamData.length === 0) {
      const initial = [];
      const now = Date.now();
      for (let i = 15; i >= 0; i--) {
        const t = new Date(now - i * 3500);
        initial.push({
          time: `${String(t.getMinutes()).padStart(2, '0')}:${String(t.getSeconds()).padStart(2, '0')}`,
          solar: 34.0 + Math.sin(i * 0.4) * 2,
          wind: 42.0 + Math.cos(i * 0.3) * 4,
          load: 64.0 + Math.sin(i * 0.5) * 1.5,
          generator: 0.0,
        });
      }
      setStreamData(initial);
    }
  }, []);

  return (
    <div className="w-full">
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <LineChart data={streamData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}
              vertical={false}
            />
            <XAxis
              dataKey="time"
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
            <Tooltip
              content={({ active, payload, label }) => {
                if (!active || !payload || !payload.length) return null;
                return (
                  <div className="polar-card rounded-lg p-2.5 shadow-lg text-xs font-mono border border-polar-200 dark:border-polar-700">
                    <div className="text-polar-500 dark:text-polar-400 font-sans mb-1">{label}</div>
                    {payload.map((entry, idx) => (
                      <div key={idx} className="flex justify-between gap-3 text-polar-800 dark:text-polar-200">
                        <span style={{ color: entry.color }}>{entry.name}:</span>
                        <span className="font-semibold tabular-nums">{Number(entry.value).toFixed(1)} kW</span>
                      </div>
                    ))}
                  </div>
                );
              }}
            />
            <Line
              type="monotone"
              dataKey="solar"
              name="Solar PV"
              stroke={colors.solar}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="wind"
              name="Wind Turbines"
              stroke={colors.wind}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="load"
              name="Load Demand"
              stroke={colors.load}
              strokeWidth={2.5}
              strokeDasharray="4 2"
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="generator"
              name="Diesel Generator"
              stroke={colors.generator}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-2 text-xs text-polar-600 dark:text-polar-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.solar }} />
          Solar PV
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.wind }} />
          Wind Turbines
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-0.5 border-b-2 border-dashed" style={{ borderColor: colors.load }} />
          Load Demand
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.generator }} />
          Diesel Genset
        </span>
      </div>
    </div>
  );
};

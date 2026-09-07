import React from 'react';
import { AnimatedCounter } from './AnimatedCounter';

export const MetricGauge = ({
  value = 0,
  max = 100,
  label = '',
  sublabel = '',
  unit = '%',
  color = '#0E8388',
  size = 140,
  strokeWidth = 10,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  // Use a 260 degree arc for gauge look
  const strokeDashoffset = circumference - (percentage / 100) * (circumference * 0.75);

  return (
    <div className="flex flex-col items-center justify-center p-3">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="transform -rotate-90"
        >
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference * 0.25}
            strokeLinecap="round"
            className="text-polar-200 dark:text-polar-800"
          />
          {/* Active progress arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>

        {/* Center reading */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl sm:text-2xl font-semibold text-polar-900 dark:text-polar-50 font-sans">
            <AnimatedCounter value={value} decimals={1} />
          </span>
          <span className="text-xs font-medium text-polar-500 dark:text-polar-400">
            {unit}
          </span>
        </div>
      </div>

      <div className="mt-2 text-center">
        <div className="text-sm font-medium text-polar-800 dark:text-polar-200">{label}</div>
        {sublabel && (
          <div className="text-xs text-polar-500 dark:text-polar-400 mt-0.5">{sublabel}</div>
        )}
      </div>
    </div>
  );
};

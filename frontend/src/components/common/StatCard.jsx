import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export const StatCard = ({
  title,
  value,
  unit = '',
  decimals = 1,
  delta = 0,
  deltaSuffix = '% vs 1h',
  icon: Icon,
  iconColor = 'text-cyanTeal dark:text-cyanTeal-dark',
  iconBg = 'bg-cyanTeal/10 dark:bg-cyanTeal/15',
  detail,
  statusBadge,
  className = '',
}) => {
  const isPositive = delta > 0;
  const isNeutral = delta === 0;

  return (
    <div
      className={`polar-card rounded-xl p-5 transition-all duration-200 hover:border-polar-300 dark:hover:border-polar-700 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-xs font-medium uppercase tracking-wider text-polar-500 dark:text-polar-400">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-lg ${iconBg} ${iconColor} shrink-0`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
          {typeof value === 'number' ? (
            <AnimatedCounter value={value} decimals={decimals} />
          ) : (
            <span>{value}</span>
          )}
        </span>
        {unit && (
          <span className="text-sm font-medium text-polar-500 dark:text-polar-400">
            {unit}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-xs pt-1 border-t border-polar-100 dark:border-polar-800">
        {statusBadge ? (
          statusBadge
        ) : (
          <div className="flex items-center gap-1">
            {isNeutral ? (
              <span className="inline-flex items-center text-polar-500 dark:text-polar-400">
                <Minus className="w-3.5 h-3.5" />
                <span className="tabular-nums">0.0%</span>
              </span>
            ) : isPositive ? (
              <span className="inline-flex items-center text-emerald-600 dark:text-emerald-400 font-medium">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span className="tabular-nums">+{Math.abs(delta).toFixed(1)}%</span>
              </span>
            ) : (
              <span className="inline-flex items-center text-rose-600 dark:text-rose-400 font-medium">
                <ArrowDownRight className="w-3.5 h-3.5" />
                <span className="tabular-nums">-{Math.abs(delta).toFixed(1)}%</span>
              </span>
            )}
            <span className="text-polar-400 dark:text-polar-500">{deltaSuffix}</span>
          </div>
        )}

        {detail && (
          <span className="text-polar-500 dark:text-polar-400 truncate max-w-[150px]">
            {detail}
          </span>
        )}
      </div>
    </div>
  );
};

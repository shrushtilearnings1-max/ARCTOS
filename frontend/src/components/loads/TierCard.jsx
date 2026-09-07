import React from 'react';
import { StatusBadge } from '../common/StatusBadge';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { ShieldCheck, FlaskConical, Coffee } from 'lucide-react';

export const TierCard = ({
  tier,
  manualOverride = false,
  onStatusChange,
}) => {
  const getTierIcon = () => {
    switch (tier.id) {
      case 'tier_1':
        return <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'tier_2':
        return <FlaskConical className="w-5 h-5 text-cyanTeal dark:text-cyanTeal-dark" />;
      case 'tier_3':
      default:
        return <Coffee className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    }
  };

  const getTierPill = () => {
    switch (tier.criticality) {
      case 'NON_SHEDDABLE':
        return (
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            Non-Sheddable
          </span>
        );
      case 'SHEDDABLE_ECO':
        return (
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
            Eco-Throttlable
          </span>
        );
      case 'SHEDDABLE_OFF':
      default:
        return (
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
            Sheddable Priority 1
          </span>
        );
    }
  };

  return (
    <div className="polar-card rounded-xl p-5 border border-polar-200 dark:border-polar-800 transition-all duration-200 hover:border-polar-300 dark:hover:border-polar-700">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-polar-100 dark:bg-polar-800">
            {getTierIcon()}
          </div>
          <div>
            <h3 className="font-semibold text-polar-900 dark:text-polar-100 text-base">
              {tier.name}
            </h3>
            <div className="mt-0.5">{getTierPill()}</div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xl font-bold text-polar-900 dark:text-polar-50 font-sans">
            <AnimatedCounter value={tier.current_kw} decimals={1} />
            <span className="text-xs font-normal text-polar-500 dark:text-polar-400 ml-1">
              / {tier.nominal_kw} kW
            </span>
          </div>
          <div className="mt-1">
            <StatusBadge status={tier.status} size="sm" />
          </div>
        </div>
      </div>

      {/* Manual Override Controls */}
      {manualOverride && (
        <div className="my-3 p-2.5 rounded-lg bg-polar-100/70 dark:bg-polar-850/80 border border-cyanTeal/30 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-cyanTeal dark:text-cyanTeal-dark">
            Operator Manual Mode:
          </span>
          <div className="inline-flex gap-1.5">
            <button
              onClick={() => onStatusChange(tier.id, 'ON')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-all ${
                tier.status === 'ON'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-polar-200 dark:bg-polar-700 text-polar-700 dark:text-polar-300 hover:bg-polar-300'
              }`}
            >
              FORCE ON
            </button>
            {tier.id !== 'tier_1' && (
              <button
                onClick={() => onStatusChange(tier.id, 'ECO_HOLD')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-all ${
                  tier.status === 'ECO_HOLD'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-polar-200 dark:bg-polar-700 text-polar-700 dark:text-polar-300 hover:bg-polar-300'
                }`}
              >
                ECO-HOLD
              </button>
            )}
            {tier.id !== 'tier_1' && (
              <button
                onClick={() => onStatusChange(tier.id, 'OFF')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-all ${
                  tier.status === 'OFF'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-polar-200 dark:bg-polar-700 text-polar-700 dark:text-polar-300 hover:bg-polar-300'
                }`}
              >
                SHED (OFF)
              </button>
            )}
          </div>
        </div>
      )}

      {/* Component Subsystems List */}
      <div className="mt-4 pt-3 border-t border-polar-100 dark:border-polar-800/80 space-y-2">
        <span className="text-xs font-medium uppercase tracking-wider text-polar-500 dark:text-polar-400">
          Component Subsystems
        </span>
        <div className="space-y-1.5">
          {tier.components.map((comp) => (
            <div
              key={comp.id}
              className="flex items-center justify-between text-xs py-1 px-2 rounded-md hover:bg-polar-50 dark:hover:bg-polar-850/50 transition-colors"
            >
              <span className="text-polar-700 dark:text-polar-300 truncate pr-2">
                {comp.name}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-polar-500 dark:text-polar-400 tabular-nums">
                  {comp.kw.toFixed(1)} kW
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    comp.status === 'ON'
                      ? 'bg-emerald-500'
                      : comp.status === 'ECO_HOLD'
                      ? 'bg-cyan-500'
                      : 'bg-rose-500'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { CloudSnow, AlertTriangle, Flame, ShieldAlert } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';

export const BlizzardBanner = () => {
  const { blizzardActive, toggleBlizzard } = useSystem();

  if (!blizzardActive) return null;

  return (
    <div className="relative overflow-hidden rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-amber-500/15 p-4 shadow-md mb-6 animate-pulse-subtle">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
            <CloudSnow className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wide text-amber-900 dark:text-amber-200 uppercase">
                Polar Blizzard Protocol Active
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-rose-500 text-white animate-pulse">
                Whiteout Condition
              </span>
            </div>
            <p className="text-xs text-polar-700 dark:text-polar-300 mt-0.5">
              Automated load shedding engaged: Tier 3 Comfort loads dropped (0 kW) · Tier 2 Science throttled to Eco-Hold · DG-1 Generator active in Burst Mode · Solar array zeroed.
            </p>
          </div>
        </div>

        <button
          onClick={() => toggleBlizzard(false)}
          className="self-end sm:self-auto px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white shadow transition-all shrink-0"
        >
          Deactivate Blizzard Protocol
        </button>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  ShieldAlert,
  CloudSnow,
  Sliders,
  Power,
  Flame,
  Zap,
  Info,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { TierCard } from '../components/loads/TierCard';
import { PolarBackdrop } from '../components/atmosphere/PolarBackdrop';

export const LoadManagement = () => {
  const {
    loadData,
    blizzardActive,
    manualOverrideActive,
    toggleBlizzard,
    toggleManualOverride,
    setTierStatus,
  } = useSystem();

  const [togglingBlizzard, setTogglingBlizzard] = useState(false);
  const [togglingOverride, setTogglingOverride] = useState(false);

  const tiers = loadData?.tiers || [];

  const handleBlizzardClick = async () => {
    setTogglingBlizzard(true);
    try {
      await toggleBlizzard();
    } finally {
      setTogglingBlizzard(false);
    }
  };

  const handleOverrideClick = async () => {
    setTogglingOverride(true);
    try {
      await toggleManualOverride();
    } finally {
      setTogglingOverride(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Slim Polar Video Header Strip */}
      <div className="relative overflow-hidden rounded-2xl border border-polar-200 dark:border-polar-800 p-6 shadow-sm">
        <PolarBackdrop mode="strip" height="100%" className="absolute inset-0 z-0 rounded-none border-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark border border-cyanTeal/30">
                Microgrid Load Governor
              </span>
              <span className="text-xs text-polar-500 font-mono">
                Priority Shedding Protocol
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
              Three-Tier Microgrid Load Management
            </h1>
            <p className="text-xs sm:text-sm text-polar-600 dark:text-polar-300 mt-1">
              Hierarchical load shedding system safeguarding station life support during severe Antarctic whiteouts
            </p>
          </div>

          {/* Interactive Simulation & Manual Override Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Blizzard Simulation Trigger Button */}
            <button
              onClick={handleBlizzardClick}
              disabled={togglingBlizzard}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-md transition-all cursor-pointer ${
                blizzardActive
                  ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                  : 'bg-white/90 dark:bg-polar-800/90 text-polar-800 dark:text-polar-200 hover:bg-polar-100 dark:hover:bg-polar-750 border border-polar-200 dark:border-polar-700'
              }`}
            >
              <CloudSnow className={`w-4 h-4 ${blizzardActive ? 'animate-bounce' : ''}`} />
              <span>{blizzardActive ? 'Deactivate Blizzard Event' : 'Simulate Blizzard Event'}</span>
            </button>

            {/* Manual Override Toggle Button */}
            <button
              onClick={handleOverrideClick}
              disabled={togglingOverride}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all cursor-pointer ${
                manualOverrideActive
                  ? 'bg-cyanTeal text-white'
                  : 'bg-white/90 dark:bg-polar-800/90 text-polar-700 dark:text-polar-300 hover:bg-polar-100 dark:hover:bg-polar-750 border border-polar-200 dark:border-polar-700'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>{manualOverrideActive ? 'Manual Override [ON]' : 'Enable Manual Override'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Manual Override Alert Banner (Active State) */}
      {manualOverrideActive && (
        <div className="p-4 rounded-xl bg-cyanTeal/10 border border-cyanTeal/30 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-4 h-4 text-cyanTeal dark:text-cyanTeal-dark shrink-0" />
            <div>
              <span className="font-semibold text-cyanTeal dark:text-cyanTeal-dark block">
                Manual Operator Override Engaged
              </span>
              <span className="text-polar-600 dark:text-polar-400 text-[11px]">
                Automated shedding algorithms are paused. Operator has direct manual dispatch control over each load tier.
              </span>
            </div>
          </div>
          <button
            onClick={handleOverrideClick}
            className="px-3 py-1 rounded bg-cyanTeal text-white text-xs font-medium hover:bg-cyanTeal-hover transition-colors shrink-0"
          >
            Revert to Automatic
          </button>
        </div>
      )}

      {/* Three Load Tiers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <TierCard
            key={tier.id}
            tier={tier}
            manualOverride={manualOverrideActive}
            onStatusChange={(tierId, status) => setTierStatus(tierId, status)}
          />
        ))}
      </div>

      {/* Operational Protocol & Contingency Specs */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
        <h2 className="text-sm font-semibold text-polar-800 dark:text-polar-200 uppercase tracking-wider mb-3">
          Antarctic Microgrid Shedding Logic Specs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-polar-600 dark:text-polar-400">
          <div className="p-3.5 rounded-xl bg-polar-50 dark:bg-polar-850 border border-polar-100 dark:border-polar-800">
            <span className="font-semibold text-polar-900 dark:text-polar-100 block mb-1">
              Tier 1: Non-Sheddable Life Line
            </span>
            <p className="leading-relaxed text-[11px]">
              Habitat thermal loop, oxygen generation, medical bay, and emergency satcom remain energized under 100% of emergency operating states. Cannot be shed automatically or manually without two-key physical breaker override.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-polar-50 dark:bg-polar-850 border border-polar-100 dark:border-polar-800">
            <span className="font-semibold text-polar-900 dark:text-polar-100 block mb-1">
              Tier 2: Science & Eco-Hold
            </span>
            <p className="leading-relaxed text-[11px]">
              During blizzard or battery reserve sag below 45% SoC, atmospheric LIDAR and non-critical laboratory chillers throttle to 45% nominal power (Eco-Hold) while cryo-vault thermal insulation sustains biological samples.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-polar-50 dark:bg-polar-850 border border-polar-100 dark:border-polar-800">
            <span className="font-semibold text-polar-900 dark:text-polar-100 block mb-1">
              Tier 3: Comfort & Fast Shedding
            </span>
            <p className="leading-relaxed text-[11px]">
              Instantaneous shedding within 250ms upon blizzard detection or generation loss. Sauna, gym radiators, and electric skidoo charging stations drop to 0 kW immediately, shedding 16.5 kW from the microgrid.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

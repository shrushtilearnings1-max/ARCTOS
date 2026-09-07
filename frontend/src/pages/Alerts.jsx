import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Check,
  Trash2,
  Filter,
  ShieldCheck,
  Radio,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { PolarBackdrop } from '../components/atmosphere/PolarBackdrop';

export const Alerts = () => {
  const { alerts, acknowledgeAlert, resolveAlert } = useSystem();
  const [filterSeverity, setFilterSeverity] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter alerts by severity & search
  const filteredAlerts = alerts.filter((alert) => {
    const matchesSeverity =
      filterSeverity === 'ALL' || alert.severity.toUpperCase() === filterSeverity;
    const matchesQuery =
      searchQuery === '' ||
      alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSeverity && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Slim Header */}
      <div className="relative overflow-hidden rounded-2xl border border-polar-200 dark:border-polar-800 p-6 shadow-sm">
        <PolarBackdrop mode="strip" height="100%" className="absolute inset-0 z-0 rounded-none border-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark border border-cyanTeal/30">
                SCADA Diagnostics & Events
              </span>
              <span className="text-xs text-polar-500 font-mono">
                {alerts.filter((a) => !a.acknowledged).length} Unacknowledged
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
              Station Alerts & Sensor Health Matrix
            </h1>
            <p className="text-xs sm:text-sm text-polar-600 dark:text-polar-300 mt-1">
              Real-time audit log of hardware faults, blizzard shedding actions, and microgrid telemetry alerts
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="polar-card rounded-2xl p-4 border border-polar-200 dark:border-polar-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Severity Filter Tabs */}
        <div className="inline-flex rounded-lg p-0.5 bg-polar-100 dark:bg-polar-850 border border-polar-200 dark:border-polar-800 text-xs self-start sm:self-auto">
          {['ALL', 'CRITICAL', 'WARNING', 'INFO'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                filterSeverity === sev
                  ? 'bg-white dark:bg-polar-750 text-cyanTeal dark:text-cyanTeal-dark shadow-sm'
                  : 'text-polar-500 dark:text-polar-400 hover:text-polar-800 dark:hover:text-polar-200'
              }`}
            >
              {sev === 'ALL' ? 'All Severities' : sev}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-polar-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by subsystem, error, or sensor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-1.5 rounded-lg text-xs bg-polar-50 dark:bg-polar-850 border border-polar-300 dark:border-polar-700 text-polar-900 dark:text-polar-100 placeholder-polar-400 focus:outline-none focus:ring-1 focus:ring-cyanTeal"
          />
        </div>
      </div>

      {/* Alerts Table / List */}
      <div className="polar-card rounded-2xl border border-polar-200 dark:border-polar-800 overflow-hidden shadow-sm">
        {filteredAlerts.length === 0 ? (
          /* High quality empty state */
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-base font-semibold text-polar-900 dark:text-polar-100 font-sans">
              All Microgrid Systems Nominal
            </h3>
            <p className="text-xs text-polar-500 dark:text-polar-400 mt-1 max-w-sm">
              No active warnings or sensor faults match your current filter. You can inject faults from the Live Monitoring page to test system resilience.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-polar-100 dark:divide-polar-800">
            {filteredAlerts.map((alert) => {
              return (
                <div
                  key={alert.id}
                  className={`p-4 sm:p-5 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    !alert.acknowledged
                      ? 'bg-polar-50/50 dark:bg-polar-850/40'
                      : 'hover:bg-polar-50/30 dark:hover:bg-polar-850/20'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 shrink-0">
                      <StatusBadge status={alert.severity} size="sm" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs sm:text-sm text-polar-900 dark:text-polar-100">
                          {alert.title}
                        </span>
                        {!alert.acknowledged && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                            NEW
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-polar-600 dark:text-polar-400 leading-relaxed max-w-3xl">
                        {alert.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-polar-400 dark:text-polar-500 pt-0.5 font-mono">
                        <span>Source: {alert.source}</span>
                        <span>·</span>
                        <span>
                          {new Date(alert.timestamp).toLocaleDateString()} {new Date(alert.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions: Acknowledge / Resolve */}
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    {!alert.acknowledged && (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-polar-100 dark:bg-polar-800 text-polar-700 dark:text-polar-300 hover:bg-polar-200 dark:hover:bg-polar-750 transition-colors flex items-center gap-1.5 cursor-pointer"
                        title="Mark as acknowledged"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Acknowledge</span>
                      </button>
                    )}

                    <button
                      onClick={() => resolveAlert(alert.id)}
                      className="p-1.5 rounded-lg text-polar-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Clear / Resolve alert"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

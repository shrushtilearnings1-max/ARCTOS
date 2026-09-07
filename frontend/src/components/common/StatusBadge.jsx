import React from 'react';

export const StatusBadge = ({ status = 'NOMINAL', size = 'md', label, className = '' }) => {
  const normStatus = String(status).toUpperCase();

  const getTheme = () => {
    switch (normStatus) {
      case 'NOMINAL':
      case 'NORMAL':
      case 'ON':
        return {
          bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
          text: 'text-emerald-700 dark:text-emerald-300',
          dot: 'bg-emerald-500',
          border: 'border-emerald-500/20',
          displayLabel: label || 'Nominal',
        };
      case 'ECO_HOLD':
      case 'ECO':
        return {
          bg: 'bg-cyan-500/10 dark:bg-cyan-500/15',
          text: 'text-cyan-700 dark:text-cyan-300',
          dot: 'bg-cyan-500',
          border: 'border-cyan-500/20',
          displayLabel: label || 'Eco-Hold',
        };
      case 'WARNING':
      case 'DEGRADED':
      case 'BURST_MODE':
      case 'BURST':
        return {
          bg: 'bg-amber-500/10 dark:bg-amber-500/15',
          text: 'text-amber-700 dark:text-amber-300',
          dot: 'bg-amber-500',
          border: 'border-amber-500/20',
          displayLabel: label || (normStatus === 'BURST_MODE' ? 'Burst Mode' : 'Degraded'),
        };
      case 'CRITICAL':
      case 'FAULT':
      case 'OFF':
        return {
          bg: 'bg-rose-500/10 dark:bg-rose-500/15',
          text: 'text-rose-700 dark:text-rose-300',
          dot: 'bg-rose-500',
          border: 'border-rose-500/20',
          displayLabel: label || (normStatus === 'OFF' ? 'Shed / OFF' : 'Fault'),
        };
      case 'STANDBY':
      default:
        return {
          bg: 'bg-slate-500/10 dark:bg-slate-500/15',
          text: 'text-slate-700 dark:text-slate-300',
          dot: 'bg-slate-400',
          border: 'border-slate-500/20',
          displayLabel: label || 'Standby',
        };
    }
  };

  const theme = getTheme();
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-medium';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${theme.bg} ${theme.text} ${theme.border} ${sizeClasses} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${theme.dot} animate-status-pulse`} />
      <span>{theme.displayLabel}</span>
    </span>
  );
};

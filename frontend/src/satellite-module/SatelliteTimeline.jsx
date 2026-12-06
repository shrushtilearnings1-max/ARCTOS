import React, { useState, useEffect } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Calendar, Bookmark } from 'lucide-react';
import { getRecommendedDates } from './gibsService';

export const SatelliteTimeline = ({ currentDate, onDateChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const recommended = getRecommendedDates();

  // Generate 14-day history array up to current date
  const generateTimelineDays = (baseDateStr) => {
    const days = [];
    const base = new Date(baseDateStr + 'T00:00:00Z');
    for (let i = 13; i >= 0; i--) {
      const d = new Date(base.getTime() - i * 86400000);
      days.push(d.toISOString().substring(0, 10));
    }
    return days;
  };

  const timelineDays = generateTimelineDays(currentDate);

  // Time-lapse autoplay loop
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      const currentIndex = timelineDays.indexOf(currentDate);
      if (currentIndex === -1 || currentIndex >= timelineDays.length - 1) {
        // Loop back to start
        onDateChange(timelineDays[0]);
      } else {
        onDateChange(timelineDays[currentIndex + 1]);
      }
    }, 1800);

    return () => clearInterval(timer);
  }, [isPlaying, currentDate, timelineDays, onDateChange]);

  const handleStep = (direction) => {
    const currentIndex = timelineDays.indexOf(currentDate);
    if (currentIndex === -1) {
      const nextDate = new Date(currentDate + 'T00:00:00Z');
      nextDate.setDate(nextDate.getDate() + direction);
      onDateChange(nextDate.toISOString().substring(0, 10));
      return;
    }
    const targetIdx = currentIndex + direction;
    if (targetIdx >= 0 && targetIdx < timelineDays.length) {
      onDateChange(timelineDays[targetIdx]);
    }
  };

  return (
    <div className="arctos-sat-glass-panel rounded-xl p-3 border border-polar-200 dark:border-polar-800 shadow-md">
      {/* Top Bar of Timeline: Play controls & Current Date Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2">
          {/* Play/Pause Time-Lapse Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer ${
              isPlaying
                ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                : 'bg-cyanTeal hover:bg-cyanTeal-hover text-white'
            }`}
            title="Autoplay time-lapse sequence"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause Time-Lapse' : 'Play Time-Lapse'}</span>
          </button>

          {/* Step Backwards */}
          <button
            onClick={() => handleStep(-1)}
            className="p-1.5 rounded-lg bg-polar-100 dark:bg-polar-800 text-polar-700 dark:text-polar-300 hover:bg-polar-200 dark:hover:bg-polar-700 transition-colors cursor-pointer"
            title="Previous Day"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Step Forwards */}
          <button
            onClick={() => handleStep(1)}
            className="p-1.5 rounded-lg bg-polar-100 dark:bg-polar-800 text-polar-700 dark:text-polar-300 hover:bg-polar-200 dark:hover:bg-polar-700 transition-colors cursor-pointer"
            title="Next Day"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Current Date Display */}
          <div className="flex items-center gap-2 pl-2">
            <Calendar className="w-3.5 h-3.5 text-cyanTeal dark:text-cyanTeal-dark" />
            <span className="text-xs font-mono font-bold text-polar-900 dark:text-polar-100">
              {currentDate}
            </span>
            <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-cyanTeal/15 text-cyanTeal dark:text-cyanTeal-dark">
              Archived Pass
            </span>
          </div>
        </div>

        {/* Preset Bookmarks */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          <Bookmark className="w-3.5 h-3.5 text-polar-400 shrink-0 hidden sm:block" />
          <span className="text-[11px] text-polar-400 shrink-0 hidden sm:block">Seasonal Presets:</span>
          {recommended.slice(0, 3).map((b) => (
            <button
              key={b.date}
              onClick={() => onDateChange(b.date)}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-all shrink-0 cursor-pointer ${
                currentDate === b.date
                  ? 'bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark font-semibold border border-cyanTeal/40'
                  : 'bg-polar-100/60 dark:bg-polar-800/60 text-polar-600 dark:text-polar-400 hover:bg-polar-200 dark:hover:bg-polar-750'
              }`}
              title={b.note}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrubber Ticks Row */}
      <div className="relative flex items-center gap-1 pt-1 overflow-x-auto pb-1">
        {timelineDays.map((d) => {
          const isSelected = d === currentDate;
          const label = d.substring(5); // MM-DD
          return (
            <button
              key={d}
              onClick={() => onDateChange(d)}
              className={`flex-1 min-w-[50px] py-1.5 px-1 rounded flex flex-col items-center justify-center transition-all cursor-pointer ${
                isSelected
                  ? 'bg-cyanTeal text-white shadow font-bold scale-105'
                  : 'bg-polar-100/70 dark:bg-polar-850/70 text-polar-500 hover:bg-polar-200 dark:hover:bg-polar-750 hover:text-polar-900 dark:hover:text-polar-100'
              }`}
            >
              <span className="text-[10px] font-mono leading-none">{label}</span>
              <span
                className={`w-1 h-1 rounded-full mt-1 ${
                  isSelected ? 'bg-white' : 'bg-transparent'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

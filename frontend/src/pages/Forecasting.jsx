import React from 'react';
import {
  BrainCircuit,
  TrendingUp,
  CloudSun,
  Wind,
  ShieldAlert,
  Layers,
  Sparkles,
  Info,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { ForecastConfidenceChart } from '../components/charts/ForecastConfidenceChart';
import { PolarBackdrop } from '../components/atmosphere/PolarBackdrop';

export const Forecasting = () => {
  const { forecast } = useSystem();

  return (
    <div className="space-y-6">
      {/* Slim Polar Video Header Strip */}
      <div className="relative overflow-hidden rounded-2xl border border-polar-200 dark:border-polar-800 p-6 shadow-sm">
        <PolarBackdrop mode="strip" height="100%" className="absolute inset-0 z-0 rounded-none border-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark border border-cyanTeal/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI / ML Roadmap Engine (Preview)</span>
              </span>
              <span className="text-xs text-polar-500 font-mono">Horizon: 48 Hours</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
              Neural Renewable & Load Forecasting Engine
            </h1>
            <p className="text-xs sm:text-sm text-polar-600 dark:text-polar-300 mt-1">
              Dual-head LSTM & XGBoost predictive yield model with 95% Bayesian confidence bounds
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/90 dark:bg-polar-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-polar-200 dark:border-polar-800 text-xs self-start md:self-auto shadow-sm">
            <BrainCircuit className="w-4 h-4 text-cyanTeal dark:text-cyanTeal-dark" />
            <div>
              <div className="font-semibold text-polar-800 dark:text-polar-200">Model Deployment</div>
              <div className="text-polar-500 text-[11px]">Phase 2: ONNX Runtime</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 48-Hour Forecast Confidence Band Chart */}
      <div className="polar-card rounded-2xl p-5 sm:p-6 border border-polar-200 dark:border-polar-800">
        <ForecastConfidenceChart forecastData={forecast} height={340} />
      </div>

      {/* Architecture & Roadmap Explainer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Katabatic Wind Neural Network */}
        <div className="polar-card rounded-xl p-5 border border-polar-200 dark:border-polar-800">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="p-2 rounded-lg bg-cyanTeal/10 text-cyanTeal dark:text-cyanTeal-dark">
              <Wind className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-sm text-polar-900 dark:text-polar-100">
              Katabatic Wind Ensemble
            </h3>
          </div>
          <p className="text-xs text-polar-600 dark:text-polar-400 leading-relaxed mb-3">
            Recurrent LSTM network trained on 7 years of NCAOR ultrasonic anemometer records. Accurately anticipates gravity-driven katabatic surges from the Antarctic polar plateau 6–12 hours before onset.
          </p>
          <div className="text-[11px] font-mono text-polar-500 dark:text-polar-400 bg-polar-50 dark:bg-polar-850 p-2 rounded border border-polar-200 dark:border-polar-800">
            Target Metric: RMSE &lt; 3.42 kW
          </div>
        </div>

        {/* Card 2: Bifacial Solar Albedo Model */}
        <div className="polar-card rounded-xl p-5 border border-polar-200 dark:border-polar-800">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <CloudSun className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-sm text-polar-900 dark:text-polar-100">
              Albedo-Enhanced Solar XGBoost
            </h3>
          </div>
          <p className="text-xs text-polar-600 dark:text-polar-400 leading-relaxed mb-3">
            Gradient-boosted decision trees incorporating real-time snow surface albedo reflectance (0.85–0.92) and INSAT/Himawari cloud optical depth to calculate rear-side bifacial gain during polar midnight sun.
          </p>
          <div className="text-[11px] font-mono text-polar-500 dark:text-polar-400 bg-polar-50 dark:bg-polar-850 p-2 rounded border border-polar-200 dark:border-polar-800">
            Target Metric: MAE &lt; 1.84 kW
          </div>
        </div>

        {/* Card 3: Station Envelope Thermal Predictor */}
        <div className="polar-card rounded-xl p-5 border border-polar-200 dark:border-polar-800">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-sm text-polar-900 dark:text-polar-100">
              Thermal Building Envelope
            </h3>
          </div>
          <p className="text-xs text-polar-600 dark:text-polar-400 leading-relaxed mb-3">
            Physics-informed surrogate model simulating building thermal inertia for Bharati's containerized module blocks. Computes required heating power as external ambient temperature fluctuates from -15°C to -42°C.
          </p>
          <div className="text-[11px] font-mono text-polar-500 dark:text-polar-400 bg-polar-50 dark:bg-polar-850 p-2 rounded border border-polar-200 dark:border-polar-800">
            Target Metric: MAPE &lt; 2.1%
          </div>
        </div>
      </div>
    </div>
  );
};

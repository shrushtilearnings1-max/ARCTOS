import React, { useState, useEffect, Component } from 'react';
import {
  Satellite,
  Layers,
  MapPin,
  Calendar,
  Camera,
  SplitSquareVertical,
  Check,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Info,
  Maximize2,
  ChevronDown,
} from 'lucide-react';
import { useSystem } from '../context/SystemContext';
import { POLAR_STATIONS, getStationById } from './stationRegistry';
import { SATELLITE_LAYERS } from './gibsService';
import { SatelliteMap } from './SatelliteMap';
import { SatelliteTimeline } from './SatelliteTimeline';
import { SatelliteInsights } from './SatelliteInsights';
import { SatelliteCaptureModal } from './SatelliteCaptureModal';
import './satellite.css';

/**
 * Robust Error Boundary to guarantee the module NEVER crashes the rest of ArcTos
 */
class SatelliteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ArcTos Satellite Module Error]:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 polar-card rounded-2xl border border-rose-500/30 text-center max-w-lg mx-auto my-12">
          <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-polar-900 dark:text-polar-100 mb-1">
            Satellite Subsystem Offline
          </h2>
          <p className="text-xs text-polar-500 mb-3">
            An isolated error occurred within the Leaflet map renderer. The main microgrid dashboard remains 100% operational.
          </p>
          {this.state.error && (
            <div className="text-left font-mono text-[11px] text-rose-500 bg-rose-500/10 p-2.5 rounded-lg mb-4 overflow-auto max-h-24 border border-rose-500/20">
              {this.state.error.message || String(this.state.error)}
            </div>
          )}
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-cyanTeal text-white shadow hover:opacity-90 transition-opacity"
          >
            Re-initialize Satellite Interface
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export const SatelliteMonitoring = () => {
  const { activeStation, setActiveStation } = useSystem();

  // Current station object
  const currentStation = getStationById(activeStation);

  // Module state
  const [selectedLayerId, setSelectedLayerId] = useState('MODIS_Terra_CorrectedReflectance_TrueColor');
  const [dateA, setDateA] = useState('2024-01-15'); // Primary Date (Austral Summer default with clear daylight)
  const [dateB, setDateB] = useState('2023-11-20'); // Compare Date
  const [compareMode, setCompareMode] = useState(false);
  const [tileStatus, setTileStatus] = useState('ready'); // 'loading' | 'ready' | 'error'
  const [insightsCollapsed, setInsightsCollapsed] = useState(false);
  const [captureModalOpen, setCaptureModalOpen] = useState(false);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [stationMenuOpen, setStationMenuOpen] = useState(false);
  const [layerMenuOpen, setLayerMenuOpen] = useState(false);

  // Sync station selection with global context
  const handleStationChange = (newStation) => {
    setActiveStation(newStation.id);
    setStationMenuOpen(false);
  };

  // Capture Trigger
  const handleCaptureClick = () => {
    // 1. Shutter flash feedback
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 450);

    // 2. Open snapshot watermark modal
    setCaptureModalOpen(true);
  };

  const currentLayer = SATELLITE_LAYERS.find((l) => l.id === selectedLayerId) || SATELLITE_LAYERS[0];

  return (
    <SatelliteErrorBoundary>
      <div className="space-y-4">
        {/* Shutter Animation Flash overlay */}
        {shutterFlash && <div className="arctos-sat-shutter-flash" />}

        {/* Capture Preview Modal */}
        {captureModalOpen && (
          <SatelliteCaptureModal
            station={currentStation}
            layerId={selectedLayerId}
            date={dateA}
            onClose={() => setCaptureModalOpen(false)}
          />
        )}

        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyanTeal/20 text-cyanTeal dark:text-cyanTeal-dark border border-cyanTeal/30">
                <Satellite className="w-3.5 h-3.5" />
                <span>NASA GIBS Earthdata Integration</span>
              </span>
              <span className="text-[11px] font-mono text-polar-500">
                Polar Stereographic WMTS
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
              Satellite Image Capture & Monitoring
            </h1>
          </div>

          {/* Status Badges */}
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
            <span className="px-2.5 py-1 rounded-md bg-polar-100 dark:bg-polar-800 text-polar-600 dark:text-polar-300 font-mono text-[11px] border border-polar-200 dark:border-polar-700">
              Projection: {currentStation.lat <= -60 ? 'EPSG:3031' : 'EPSG:3413'}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${
                tileStatus === 'loading'
                  ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                  : tileStatus === 'error'
                  ? 'bg-rose-500/10 text-rose-600 border-rose-500/20'
                  : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  tileStatus === 'loading' ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'
                }`}
              />
              <span>
                {tileStatus === 'loading'
                  ? 'Loading Imagery...'
                  : tileStatus === 'error'
                  ? 'Tile Fallback'
                  : 'Archived Imagery Ready'}
              </span>
            </span>
          </div>
        </div>

        {/* Floating Glass Control Toolbar */}
        <div className="arctos-sat-glass-panel rounded-xl p-3 border border-polar-200 dark:border-polar-800 shadow-lg flex flex-wrap items-center justify-between gap-3">
          {/* Left Controls: Station Selector & Layer Switcher */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Station Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setStationMenuOpen(!stationMenuOpen);
                  setLayerMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-polar-100 dark:bg-polar-800 text-polar-800 dark:text-polar-200 hover:bg-polar-200 dark:hover:bg-polar-750 border border-polar-200 dark:border-polar-700 transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-cyanTeal dark:text-cyanTeal-dark" />
                <span>{currentStation.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-polar-400" />
              </button>

              {stationMenuOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-72 rounded-xl polar-card border border-polar-200 dark:border-polar-700 shadow-2xl p-2 z-50">
                  <div className="text-[10px] uppercase font-bold text-polar-400 px-2 py-1">
                    Select Polar Station
                  </div>
                  {POLAR_STATIONS.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => handleStationChange(st)}
                      className={`w-full text-left p-2 rounded-lg text-xs transition-colors flex flex-col ${
                        st.id === currentStation.id
                          ? 'bg-cyanTeal/15 text-cyanTeal dark:text-cyanTeal-dark font-semibold'
                          : 'text-polar-700 dark:text-polar-300 hover:bg-polar-100 dark:hover:bg-polar-800'
                      }`}
                    >
                      <span className="font-semibold">{st.name}</span>
                      <span className="text-[10px] text-polar-500 font-mono">
                        {st.coordinatesFormatted} · {st.region}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Layer Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setLayerMenuOpen(!layerMenuOpen);
                  setStationMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-polar-100 dark:bg-polar-800 text-polar-800 dark:text-polar-200 hover:bg-polar-200 dark:hover:bg-polar-750 border border-polar-200 dark:border-polar-700 transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-cyanTeal dark:text-cyanTeal-dark" />
                <span className="truncate max-w-[150px] sm:max-w-xs">{currentLayer.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-polar-400" />
              </button>

              {layerMenuOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-80 rounded-xl polar-card border border-polar-200 dark:border-polar-700 shadow-2xl p-2 z-50">
                  <div className="text-[10px] uppercase font-bold text-polar-400 px-2 py-1">
                    GIBS Multispectral Layers
                  </div>
                  {SATELLITE_LAYERS.map((lay) => (
                    <button
                      key={lay.id}
                      onClick={() => {
                        setSelectedLayerId(lay.id);
                        setLayerMenuOpen(false);
                      }}
                      className={`w-full text-left p-2 rounded-lg text-xs transition-colors flex flex-col ${
                        lay.id === selectedLayerId
                          ? 'bg-cyanTeal/15 text-cyanTeal dark:text-cyanTeal-dark font-semibold'
                          : 'text-polar-700 dark:text-polar-300 hover:bg-polar-100 dark:hover:bg-polar-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{lay.name}</span>
                        <span className="text-[10px] font-mono opacity-75">{lay.resolution}</span>
                      </div>
                      <span className="text-[10px] text-polar-500 mt-0.5">{lay.description}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Date Pickers */}
            <div className="flex items-center gap-1.5 text-xs bg-polar-100 dark:bg-polar-800 px-2.5 py-1.5 rounded-lg border border-polar-200 dark:border-polar-700">
              <Calendar className="w-3.5 h-3.5 text-cyanTeal dark:text-cyanTeal-dark" />
              <input
                type="date"
                value={dateA}
                onChange={(e) => setDateA(e.target.value)}
                className="bg-transparent text-xs font-mono font-semibold text-polar-800 dark:text-polar-200 focus:outline-none"
              />
            </div>

            {compareMode && (
              <div className="flex items-center gap-1.5 text-xs bg-amber-500/10 dark:bg-amber-500/15 px-2.5 py-1.5 rounded-lg border border-amber-500/30">
                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">VS:</span>
                <input
                  type="date"
                  value={dateB}
                  onChange={(e) => setDateB(e.target.value)}
                  className="bg-transparent text-xs font-mono font-semibold text-amber-800 dark:text-amber-200 focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Right Action Buttons (Primary / Secondary Hierarchy) */}
          <div className="flex items-center gap-2">
            {/* Action 1: View Satellite Image */}
            <button
              onClick={() => setCompareMode(false)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                !compareMode ? 'arctos-sat-btn-primary' : 'arctos-sat-btn-secondary'
              }`}
            >
              <Satellite className="w-4 h-4" />
              <span>View Imagery</span>
            </button>

            {/* Action 2: Compare Dates */}
            <button
              onClick={() => setCompareMode(!compareMode)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                compareMode ? 'arctos-sat-btn-primary' : 'arctos-sat-btn-secondary'
              }`}
            >
              <SplitSquareVertical className="w-4 h-4" />
              <span>{compareMode ? 'Exit Compare' : 'Compare Dates'}</span>
            </button>

            {/* Action 3: Capture Image */}
            <button
              onClick={handleCaptureClick}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold arctos-sat-btn-secondary hover:text-cyanTeal-dark cursor-pointer"
              title="Capture and watermark satellite view"
            >
              <Camera className="w-4 h-4 text-cyanTeal dark:text-cyanTeal-dark" />
              <span>Capture Image</span>
            </button>
          </div>
        </div>

        {/* Main Map Container */}
        <div className="arctos-sat-container border border-polar-200 dark:border-polar-800 shadow-2xl relative">
          <SatelliteMap
            station={currentStation}
            layerId={selectedLayerId}
            date={dateA}
            compareMode={compareMode}
            compareDate={dateB}
            onStationSelect={handleStationChange}
            onTileStatusChange={setTileStatus}
          />

          {/* Floating Collapsible Environmental & Energy Insights Panel (Top Right over map) */}
          <div className="absolute top-4 right-4 z-20 w-80 max-w-[calc(100vw-2rem)]">
            <SatelliteInsights
              station={currentStation}
              layerId={selectedLayerId}
              date={dateA}
              collapsed={insightsCollapsed}
              onToggleCollapse={() => setInsightsCollapsed(!insightsCollapsed)}
            />
          </div>
        </div>

        {/* Date Timeline Scrubber with Time-Lapse Playback */}
        <SatelliteTimeline currentDate={dateA} onDateChange={(newDate) => setDateA(newDate)} />
      </div>
    </SatelliteErrorBoundary>
  );
};

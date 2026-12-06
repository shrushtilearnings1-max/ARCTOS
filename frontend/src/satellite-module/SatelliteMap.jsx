import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import {
  getProjectionForCoordinates,
  getGibsTileUrl,
  SATELLITE_LAYERS,
} from './gibsService';
import { POLAR_STATIONS } from './stationRegistry';

export const SatelliteMap = ({
  station,
  layerId,
  date,
  compareMode = false,
  compareDate = null,
  onStationSelect,
  onMapReady,
  onTileStatusChange,
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const primaryLayerRef = useRef(null);
  const secondaryLayerRef = useRef(null);
  const markerGroupRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50); // 0 to 100%
  const isDraggingRef = useRef(false);

  const projectionInfo = getProjectionForCoordinates(station.lat);

  // Initialize or re-create Leaflet map when CRS projection changes
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy previous map instance if projection changes
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    if (mapContainerRef.current._leaflet_id) {
      mapContainerRef.current._leaflet_id = null;
    }

    const map = L.map(mapContainerRef.current, {
      crs: projectionInfo.crs,
      center: [station.lat, station.lng],
      zoom: projectionInfo.defaultZoom,
      minZoom: projectionInfo.minZoom,
      maxZoom: projectionInfo.maxZoom,
      zoomControl: true,
      attributionControl: true,
    });

    mapInstanceRef.current = map;
    if (onMapReady) onMapReady(map);

    // Marker Layer Group
    markerGroupRef.current = L.layerGroup().addTo(map);

    // Initial station fly
    map.setView([station.lat, station.lng], projectionInfo.defaultZoom);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      if (mapContainerRef.current) {
        mapContainerRef.current._leaflet_id = null;
      }
    };
  }, [projectionInfo.code]);

  // Update Station Markers & flyTo when station changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !markerGroupRef.current) return;

    markerGroupRef.current.clearLayers();

    // Add markers for all stations in this hemisphere
    POLAR_STATIONS.forEach((st) => {
      const isCurrent = st.id === station.id;
      const pulseHtml = `
        <div class="arctos-sat-pulse-marker" title="${st.name}">
          <div class="arctos-sat-pulse-ring" style="${isCurrent ? 'border-color: #1EADC1;' : 'border-color: #5A7285; animation: none; opacity: 0.4;'}"></div>
          <div class="arctos-sat-pulse-dot" style="${isCurrent ? 'background-color: #1EADC1; box-shadow: 0 0 14px #1EADC1;' : 'background-color: #839DB2; width: 8px; height: 8px;'}"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-sat-icon',
        html: pulseHtml,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker([st.lat, st.lng], { icon: customIcon });

      marker.bindPopup(`
        <div style="font-family: Inter, sans-serif; padding: 4px; min-width: 180px;">
          <div style="font-weight: 700; font-size: 13px; color: #142330; margin-bottom: 2px;">${st.name}</div>
          <div style="font-size: 11px; color: #5A7285; margin-bottom: 6px;">${st.region}</div>
          <div style="font-family: monospace; font-size: 11px; color: #0E8388; background: rgba(14,131,136,0.1); padding: 2px 6px; border-radius: 4px; display: inline-block;">
            ${st.coordinatesFormatted}
          </div>
          <div style="font-size: 10px; color: #839DB2; margin-top: 6px;">Elevation: ${st.elevationMeters}m · ${st.country}</div>
        </div>
      `);

      marker.on('click', () => {
        if (onStationSelect) onStationSelect(st);
      });

      markerGroupRef.current.addLayer(marker);
    });

    // Smooth fly to current station
    map.flyTo([station.lat, station.lng], projectionInfo.defaultZoom, {
      duration: 1.2,
      easeLinearity: 0.25,
    });
  }, [station.id, projectionInfo.defaultZoom]);

  // Update Primary Tile Layer (Date A)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (primaryLayerRef.current) {
      map.removeLayer(primaryLayerRef.current);
      primaryLayerRef.current = null;
    }

    const tileUrl = getGibsTileUrl(projectionInfo, layerId, date);

    if (onTileStatusChange) onTileStatusChange('loading');

    const layer = L.tileLayer(tileUrl, {
      tileSize: projectionInfo.tileSize || 512,
      noWrap: true,
      maxZoom: projectionInfo.maxZoom,
      minZoom: projectionInfo.minZoom,
      attribution:
        '&copy; <a href="https://earthdata.nasa.gov/gibs" target="_blank" rel="noreferrer">NASA GIBS</a> · Imagery data',
    });

    layer.on('load', () => {
      if (onTileStatusChange) onTileStatusChange('ready');
    });

    layer.on('tileerror', () => {
      if (onTileStatusChange) onTileStatusChange('error');
    });

    layer.addTo(map);
    primaryLayerRef.current = layer;

    return () => {
      if (primaryLayerRef.current && map) {
        map.removeLayer(primaryLayerRef.current);
      }
    };
  }, [projectionInfo.code, layerId, date]);

  // Update Secondary Tile Layer (Date B for Compare Mode)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (secondaryLayerRef.current) {
      map.removeLayer(secondaryLayerRef.current);
      secondaryLayerRef.current = null;
    }

    if (compareMode && compareDate) {
      const tileUrl = getGibsTileUrl(projectionInfo, layerId, compareDate);
      const layer = L.tileLayer(tileUrl, {
        tileSize: projectionInfo.tileSize || 512,
        noWrap: true,
        maxZoom: projectionInfo.maxZoom,
        minZoom: projectionInfo.minZoom,
      });

      layer.addTo(map);
      secondaryLayerRef.current = layer;
    }

    return () => {
      if (secondaryLayerRef.current && map) {
        map.removeLayer(secondaryLayerRef.current);
      }
    };
  }, [compareMode, compareDate, projectionInfo.code, layerId]);

  // Apply Draggable Split Clip-Path to Layers
  useEffect(() => {
    if (!compareMode) {
      // Reset clip paths
      if (primaryLayerRef.current && primaryLayerRef.current.getContainer()) {
        primaryLayerRef.current.getContainer().style.clipPath = 'none';
      }
      if (secondaryLayerRef.current && secondaryLayerRef.current.getContainer()) {
        secondaryLayerRef.current.getContainer().style.clipPath = 'none';
      }
      return;
    }

    const clipLeft = `inset(0 calc(100% - ${sliderPos}%) 0 0)`;
    const clipRight = `inset(0 0 0 ${sliderPos}%)`;

    if (primaryLayerRef.current && primaryLayerRef.current.getContainer()) {
      primaryLayerRef.current.getContainer().style.clipPath = clipLeft;
    }
    if (secondaryLayerRef.current && secondaryLayerRef.current.getContainer()) {
      secondaryLayerRef.current.getContainer().style.clipPath = clipRight;
    }
  }, [compareMode, sliderPos]);

  // Slider Mouse/Touch Drag Handlers
  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    isDraggingRef.current = true;
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDraggingRef.current || !mapContainerRef.current) return;
      const rect = mapContainerRef.current.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      if (clientX === undefined) return;
      const pos = ((clientX - rect.left) / rect.width) * 100;
      setSliderPos(Math.min(95, Math.max(5, pos)));
    },
    []
  );

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleMouseMove);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Map DOM Element */}
      <div ref={mapContainerRef} className="arctos-sat-map" />

      {/* Compare Mode Draggable Slider */}
      {compareMode && (
        <>
          <div
            className="arctos-sat-swipe-line"
            style={{ left: `${sliderPos}%` }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
          >
            <div className="arctos-sat-swipe-handle">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 16l-4-4 4-4M17 8l4 4-4 4" />
              </svg>
            </div>
          </div>

          {/* Left / Right Date Floating Badges */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <span className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-polar-900/90 text-cyanTeal-dark border border-cyanTeal/40 shadow-lg">
              Date A: {date}
            </span>
          </div>

          <div className="absolute top-4 right-4 z-20 pointer-events-none">
            <span className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-polar-900/90 text-amber-400 border border-amber-500/40 shadow-lg">
              Date B: {compareDate || 'Select Date'}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

import L from 'leaflet';
import proj4 from 'proj4';

/**
 * NASA GIBS (Global Imagery Browse Services) & Polar CRS Service
 * Supplies Antarctic Polar Stereographic (EPSG:3031), Arctic Polar
 * Stereographic (EPSG:3413), and Web Mercator (EPSG:3857) projections,
 * along with layer catalogs and tile URL generators.
 */

// Register proj4 definitions
proj4.defs(
  'EPSG:3031',
  '+proj=stere +lat_0=-90 +lat_ts=-71 +lon_0=0 +k=1 +x_0=0 +y_0=0 +datum=WGS84 +units=m +no_defs'
);

proj4.defs(
  'EPSG:3413',
  '+proj=stere +lat_0=90 +lat_ts=70 +lon_0=-45 +k=1 +x_0=0 +y_0=0 +datum=WGS84 +units=m +no_defs'
);

/**
 * Self-contained Leaflet Polar Stereographic CRS Generator
 * Implements pure EPSG:3031 and EPSG:3413 transformations without
 * CommonJS bundler issues.
 */
function createPolarCRS(code, origin, resolutions, bounds) {
  const p4 = proj4(code);

  const projection = {
    project(latlng) {
      const p = p4.forward([latlng.lng, latlng.lat]);
      return new L.Point(p[0], p[1]);
    },
    unproject(point) {
      const p = p4.inverse([point.x, point.y]);
      return new L.LatLng(p[1], p[0]);
    },
    bounds: bounds,
  };

  const scales = resolutions.map((r) => 1 / r);

  function closestElement(array, element) {
    let low;
    for (let i = array.length; i--;) {
      if (array[i] <= element && (low === undefined || low < array[i])) {
        low = array[i];
      }
    }
    return low;
  }

  return L.extend({}, L.CRS, {
    code: code,
    projection: projection,
    transformation: new L.Transformation(1, -origin[0], -1, origin[1]),
    infinite: false,
    options: {
      origin: origin,
      resolutions: resolutions,
      bounds: bounds,
    },
    bounds: bounds,
    scale(zoom) {
      const iZoom = Math.floor(zoom);
      if (zoom === iZoom) return scales[zoom];
      const baseScale = scales[iZoom] !== undefined ? scales[iZoom] : scales[0];
      const nextScale = scales[iZoom + 1] !== undefined ? scales[iZoom + 1] : baseScale;
      return baseScale + (nextScale - baseScale) * (zoom - iZoom);
    },
    zoom(scale) {
      const downScale = closestElement(scales, scale);
      const downZoom = scales.indexOf(downScale);
      if (scale === downScale) return downZoom;
      if (downScale === undefined) return -Infinity;
      const nextZoom = downZoom + 1;
      const nextScale = scales[nextZoom];
      if (nextScale === undefined) return Infinity;
      return (scale - downScale) / (nextScale - downScale) + downZoom;
    },
    distance: L.CRS.Earth.distance,
    R: L.CRS.Earth.R,
  });
}

// Leaflet Polar CRS instances
export const CRS_ANTARCTIC_3031 = createPolarCRS(
  'EPSG:3031',
  [-4194304, 4194304],
  [8192, 4096, 2048, 1024, 512, 256],
  L.bounds([-4194304, -4194304], [4194304, 4194304])
);

export const CRS_ARCTIC_3413 = createPolarCRS(
  'EPSG:3413',
  [-4194304, 4194304],
  [8192, 4096, 2048, 1024, 512, 256],
  L.bounds([-4194304, -4194304], [4194304, 4194304])
);

export const CRS_MERCATOR_3857 = L.CRS.EPSG3857;

/**
 * Determines appropriate Projection based on latitude
 * South of 60°S -> EPSG:3031
 * North of 60°N -> EPSG:3413
 * Otherwise -> EPSG:3857
 */
export function getProjectionForCoordinates(lat) {
  if (lat <= -60) {
    return {
      code: 'EPSG:3031',
      crs: CRS_ANTARCTIC_3031,
      name: 'Antarctic Polar Stereographic',
      endpoint: 'epsg3031',
      defaultZoom: 2,
      minZoom: 0,
      maxZoom: 5,
      tileSize: 512,
    };
  }
  if (lat >= 60) {
    return {
      code: 'EPSG:3413',
      crs: CRS_ARCTIC_3413,
      name: 'Arctic Polar Stereographic',
      endpoint: 'epsg3413',
      defaultZoom: 2,
      minZoom: 0,
      maxZoom: 5,
      tileSize: 512,
    };
  }
  return {
    code: 'EPSG:3857',
    crs: CRS_MERCATOR_3857,
    name: 'Web Mercator',
    endpoint: 'epsg3857',
    defaultZoom: 3,
    minZoom: 0,
    maxZoom: 9,
    tileSize: 256,
  };
}

/**
 * GIBS Layer Catalog
 */
export const SATELLITE_LAYERS = [
  {
    id: 'MODIS_Terra_CorrectedReflectance_TrueColor',
    name: 'MODIS Terra True Color',
    resolution: '250m',
    format: 'jpg',
    description: 'Natural visible spectrum true-color composite from Terra satellite.',
    category: 'Visible',
    tms: '250m',
    mercatorTms: 'GoogleMapsCompatible_Level9',
  },
  {
    id: 'VIIRS_SNPP_CorrectedReflectance_TrueColor',
    name: 'VIIRS Suomi NPP True Color',
    resolution: '250m',
    format: 'jpg',
    description: 'High-definition 375m/250m daily polar swath reflectance from VIIRS.',
    category: 'Visible',
    tms: '250m',
    mercatorTms: 'GoogleMapsCompatible_Level9',
  },
  {
    id: 'MODIS_Terra_CorrectedReflectance_Bands721',
    name: 'Snow & Ice False Color (Bands 7-2-1)',
    resolution: '250m',
    format: 'jpg',
    description: 'Distinguishes snow/ice (cyan-blue) from liquid water clouds (white).',
    category: 'Glaciology',
    tms: '250m',
    mercatorTms: 'GoogleMapsCompatible_Level9',
  },
  {
    id: 'MODIS_Terra_Sea_Ice',
    name: 'Sea Ice Concentration',
    resolution: '1km',
    format: 'png',
    description: 'Daily polar sea ice pack fraction and lead dynamics.',
    category: 'Sea Ice',
    tms: '1km',
    mercatorTms: 'GoogleMapsCompatible_Level9',
  },
  {
    id: 'MODIS_Terra_NDSI_Snow_Cover',
    name: 'NDSI Snow Cover Extent',
    resolution: '500m',
    format: 'png',
    description: 'Normalized Difference Snow Index extent map.',
    category: 'Snow',
    tms: '500m',
    mercatorTms: 'GoogleMapsCompatible_Level9',
  },
];

/**
 * Builds the WMTS Tile URL for NASA GIBS
 */
export function getGibsTileUrl(projInfo, layerId, dateStr) {
  const layer = SATELLITE_LAYERS.find((l) => l.id === layerId) || SATELLITE_LAYERS[0];
  const tms = projInfo.code === 'EPSG:3857' ? layer.mercatorTms : layer.tms;

  return `https://gibs.earthdata.nasa.gov/wmts/${projInfo.endpoint}/best/${layer.id}/default/${dateStr}/${tms}/{z}/{y}/{x}.${layer.format}`;
}

/**
 * Builds WMS Snapshot URL (NASA Earthdata WVS API)
 */
export function getGibsSnapshotUrl({
  lat,
  lng,
  dateStr,
  layerId = 'MODIS_Terra_CorrectedReflectance_TrueColor',
  boxDelta = 3.5,
  width = 900,
  height = 650,
}) {
  const minLat = Math.max(-90, lat - boxDelta);
  const maxLat = Math.min(90, lat + boxDelta);
  const minLng = Math.max(-180, lng - boxDelta * 2);
  const maxLng = Math.min(180, lng + boxDelta * 2);

  const bbox = `${minLat},${minLng},${maxLat},${maxLng}`;
  return `https://wvs.earthdata.nasa.gov/api/v1/snapshot?REQUEST=GetSnapshot&TIME=${dateStr}&BBOX=${bbox}&CRS=EPSG:4326&LAYERS=${layerId}&WRAP=NONE&FORMAT=image/png&WIDTH=${width}&HEIGHT=${height}`;
}

/**
 * Valid Date Helper: Provides realistic, clear summer dates & latest available dates
 */
export function getRecommendedDates() {
  return [
    { label: 'Austral Summer (Sunlit Ice)', date: '2024-01-15', note: 'Optimal clear-sky polar daylight' },
    { label: 'Late Summer Melt', date: '2024-02-20', note: 'Maximum open water & shelf leads' },
    { label: 'Spring Sea Ice Breakup', date: '2023-11-20', note: 'Pack ice fracturing' },
    { label: 'Autumn Freezeup', date: '2023-04-10', note: 'Rapid fast-ice formation' },
    { label: 'Peak Winter Cryosphere', date: '2023-07-28', note: 'Maximum seasonal sea ice extent' },
  ];
}

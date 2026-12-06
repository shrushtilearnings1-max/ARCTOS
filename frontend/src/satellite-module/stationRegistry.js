/**
 * Station Registry for Satellite Monitoring Module
 * Reads station identifiers and coordinates without duplicating or
 * modifying existing prototype data. Links directly to SystemContext.
 */

export const POLAR_STATIONS = [
  {
    id: 'BHARATI',
    name: 'Bharati Research Station',
    lat: -69.4078,
    lng: 76.1872,
    coordinatesFormatted: "69°24'28\"S, 76°11'14\"E",
    region: 'Larsemann Hills, East Antarctica',
    hemisphere: 'South',
    country: 'India (NCAOR / MoES)',
    hasTelemetry: true,
    elevationMeters: 35,
    description: 'Third Indian Antarctic research facility, operational year-round on rocky promontory with high albedo surrounding ice shelf.',
  },
  {
    id: 'MAITRI',
    name: 'Maitri Research Station',
    lat: -70.7667,
    lng: 11.7333,
    coordinatesFormatted: "70°46'00\"S, 11°44'00\"E",
    region: 'Schirmacher Oasis, Queen Maud Land',
    hemisphere: 'South',
    country: 'India (NCAOR / MoES)',
    hasTelemetry: true,
    elevationMeters: 117,
    description: 'Second permanent Indian Antarctic research station, nestled in ice-free rocky oasis near Lake Priyadarshini.',
  },
  {
    id: 'HIMADRI',
    name: 'Himadri Research Station',
    lat: 78.9244,
    lng: 11.9286,
    coordinatesFormatted: "78°55'28\"N, 11°55'43\"E",
    region: 'Ny-Ålesund, Spitsbergen, Svalbard',
    hemisphere: 'North',
    country: 'India (NCAOR / MoES)',
    hasTelemetry: false,
    elevationMeters: 20,
    description: "India's dedicated Arctic research station located at 79° North, exercising EPSG:3413 Arctic Polar Stereographic projection.",
  },
  {
    id: 'CONCORDIA',
    name: 'Concordia Research Station',
    lat: -75.1000,
    lng: 123.3333,
    coordinatesFormatted: "75°06'00\"S, 123°20'00\"E",
    region: 'Dome C, Antarctic Plateau',
    hemisphere: 'South',
    country: 'France / Italy',
    hasTelemetry: false,
    elevationMeters: 3233,
    description: 'High-altitude inland plateau station in one of the coldest, driest environments on Earth.',
  },
  {
    id: 'MCMURDO',
    name: 'McMurdo Station',
    lat: -77.8460,
    lng: 166.6680,
    coordinatesFormatted: "77°50'46\"S, 166°40'05\"E",
    region: 'Ross Island, McMurdo Sound',
    hemisphere: 'South',
    country: 'United States (USAP)',
    hasTelemetry: false,
    elevationMeters: 24,
    description: 'Largest polar research community in Antarctica, situated on volcanic rock on the southern tip of Ross Island.',
  },
];

export function getStationById(id) {
  return POLAR_STATIONS.find((s) => s.id === id) || POLAR_STATIONS[0];
}

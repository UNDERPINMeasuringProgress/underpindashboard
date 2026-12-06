// Where the data behind a case study's risk factors comes from (public pages).
// Language-neutral reference list: names, scales and links are the same in every
// language; only the labels around them are translated (see recipe.data.* keys).
//
// status:
//   live      -> already loaded in the UNDERPIN dashboard (Overview / Map / Compare)
//   reference -> recommended open source, not yet loaded in the dashboard
//   reported  -> comes from the case owner's own monitoring, not an open dataset

const ERA5 = {
  name: 'ERA5-Land reanalysis (Copernicus Climate Change Service)',
  scale: 'Regular grid of 0.1° (about 9 km), averaged over each region',
  period: '1950 to present, updated monthly',
  status: 'live',
  url: 'https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land',
}

const LOSSES = [
  {
    name: 'JRC Risk Data Hub: disaster losses',
    scale: 'NUTS 2 / NUTS 3 regions and countries, per event',
    period: 'About 1980 to 2024 (varies by region)',
    status: 'live',
    url: 'https://drmkc.jrc.ec.europa.eu/risk-data-hub',
  },
  {
    name: 'EIOPA Catastrophe Data Hub: insured losses',
    scale: 'Country level, three events only (sample of insurers)',
    period: '2013, 2017, 2020 events',
    status: 'live',
    url: 'https://www.eiopa.europa.eu/tools-and-data/catastrophe-data-hub_en',
  },
]

// Hazard data depends on the challenge.
export const HAZARD_SOURCES = {
  flooding: [{ ...ERA5, variable: 'Total precipitation' }, ...LOSSES],
  extremeHeat: [{ ...ERA5, variable: '2 m air temperature' }, LOSSES[0]],
  drought: [{ ...ERA5, variable: 'Precipitation and volumetric soil water' }],
  agriculture: [
    { ...ERA5, variable: 'Temperature, precipitation and soil moisture' },
    {
      name: 'Copernicus seasonal forecasts (C3S)',
      scale: 'Global grid of about 1° (regional downscaling varies)',
      period: 'Forecasts up to 7 months ahead, updated monthly',
      status: 'reference',
      url: 'https://cds.climate.copernicus.eu/datasets/seasonal-original-single-levels',
    },
  ],
  wildfire: [
    {
      name: 'EFFIS fire weather and burnt-area data (Copernicus EMS)',
      scale: 'Gridded fire-danger maps and mapped burnt areas',
      period: 'Fire-danger maps daily; burnt areas since 2000',
      status: 'reference',
      url: 'https://forest-fire.emergency.copernicus.eu',
    },
  ],
  coastalRisks: [
    {
      name: 'Copernicus Marine Service: sea level',
      scale: 'Satellite altimetry grid and tide-gauge points',
      period: 'Since 1993 (satellite era)',
      status: 'reference',
      url: 'https://marine.copernicus.eu',
    },
  ],
  urbanResilience: [
    { ...ERA5, variable: '2 m air temperature and precipitation' },
    LOSSES[0],
  ],
}

// Exposure, vulnerability and adaptation sources are the same for all challenges.
export const OTHER_SOURCES = {
  exposure: [
    {
      name: 'Eurostat regional statistics and Copernicus Land Monitoring Service',
      scale: 'NUTS 2 / NUTS 3 regions; land cover at 10 to 100 m',
      period: 'Annual statistics; land cover updated every few years',
      status: 'reference',
      url: 'https://ec.europa.eu/eurostat/web/regions',
    },
  ],
  vulnerability: [
    {
      name: 'Eurostat census and social statistics, plus local surveys',
      scale: 'NUTS 2 / NUTS 3 regions, sometimes municipalities',
      period: 'Census every 10 years; other series annual',
      status: 'reference',
      url: 'https://ec.europa.eu/eurostat/web/regions',
    },
  ],
  adaptation: [
    {
      name: 'Case-owner monitoring reports (region, city or utility)',
      scale: 'Project area or municipality',
      period: 'As reported by the case owner, usually yearly',
      status: 'reported',
      url: null,
    },
  ],
}

export function sourcesFor(challengeKey) {
  return {
    hazard: HAZARD_SOURCES[challengeKey] || HAZARD_SOURCES.flooding,
    ...OTHER_SOURCES,
  }
}

// Shared option lists + cascading relationships for the dashboard filter
// bar (Overview) and anything else that needs to know "what hazards make
// sense for this region" or "what indicators make sense for this hazard"
// (e.g. Compare, when picking peer regions for the currently selected one).
// Pulled out of DashboardOverview.jsx so it isn't duplicated/out of sync
// across pages.

import FINANCE_COVERAGE from './financeCoverage.json'

export const REGION_KEYS = [
  'all_regions',
  'normandy',
  'basque_country',
  'veneto',
  'bavaria',
  'kosice',
  'cluj',
  'attica',
  'zeeland',
  'wallonia',
  'andalusia',
  'thessaly',
  'alentejo',
]

export const HAZARD_KEYS = ['flooding', 'drought', 'heatwave', 'wildfire', 'storm', 'landslide']

export const INDICATOR_KEYS = [
  'air_temperature',
  'precipitation',
  'soil_moisture',
  'financial_absorption',
  'population_protected',
  'infrastructure_resilience',
  'economic_losses_avoided',
  'water_availability',
  'early_warning',
]

// Indicators backed by real data files (see data-pipeline/ and
// src/lib/climateData.js). Value = JSON file name in the data folder.
export const LIVE_INDICATOR_FILES = {
  air_temperature: 'heat_temperature',
  precipitation: 'drought_precipitation',
  soil_moisture: 'drought_soil_moisture',
}

// "Disaster Financial Absorption Capacity (%)" depends on the hazard, so it has
// one data file per hazard (see data-pipeline/process_finance.py).
const FINANCE_FILES = {
  flooding: 'finance_flood',
  storm: 'finance_storm',
  wildfire: 'finance_wildfire',
  heatwave: 'finance_heatwave',
}

// Data file for an indicator under the chosen hazard, or undefined when the
// indicator has no real data yet.
export function liveFileFor(indicator, hazard) {
  if (indicator === 'financial_absorption') return FINANCE_FILES[hazard]
  return LIVE_INDICATOR_FILES[indicator]
}

// How each live indicator is drawn: "heat" = blue (cool) to red (hot),
// "wet" = brown (dry) to green-blue (wet).
const RAMPS = {
  heat: ['#2c7bb6', '#abd9e9', '#ffffbf', '#fdae61', '#d7191c'],
  wet: ['#a6611a', '#dfc27d', '#f5f5f5', '#80cdc1', '#018571'],
}
export const LIVE_INDICATOR_STYLE = {
  air_temperature: { ramp: RAMPS.heat, lineFrom: '#f59e0b', lineTo: '#ef4444', dot: '#ef4444' },
  precipitation: { ramp: RAMPS.wet, lineFrom: '#80cdc1', lineTo: '#018571', dot: '#018571' },
  soil_moisture: { ramp: RAMPS.wet, lineFrom: '#dfc27d', lineTo: '#a6611a', dot: '#a6611a' },
  // Higher = better financial resilience: brown (low) to green-blue (high).
  financial_absorption: { ramp: RAMPS.wet, lineFrom: '#80cdc1', lineTo: '#018571', dot: '#018571' },
}

export const TIME_RANGE_KEYS = ['last_5_years', 'last_10_years', 'range_2015_2020', 'range_2020_2025', 'custom_range']

// The filters are linked, and only offer choices that have real data:
// - heatwave -> 2m temperature and drought -> precipitation / soil moisture
//   exist for all 12 regions (Copernicus);
// - financial absorption exists only for the region/hazard pairs listed in
//   financeCoverage.json, which data-pipeline/process_finance.py writes from
//   the loss data (so the filters follow the data when it is refreshed).
// "all_regions" is offered for any hazard that has data in at least one region.
export const HAZARD_INDICATORS = {
  flooding: ['financial_absorption'],
  drought: ['precipitation', 'soil_moisture'],
  heatwave: ['air_temperature', 'financial_absorption'],
  wildfire: ['financial_absorption'],
  storm: ['financial_absorption'],
}

const HAZARD_ORDER = ['flooding', 'drought', 'heatwave', 'wildfire', 'storm']

// Indicators of a hazard that have data for the given region.
export function indicatorsFor(hazard, region) {
  return (HAZARD_INDICATORS[hazard] || []).filter((indicator) => {
    if (indicator !== 'financial_absorption') return true
    const regions = FINANCE_COVERAGE[hazard] || []
    return region === 'all_regions' ? regions.length > 0 : regions.includes(region)
  })
}

export const REGION_HAZARDS = Object.fromEntries(
  REGION_KEYS.map((region) => [region, HAZARD_ORDER.filter((hazard) => indicatorsFor(hazard, region).length > 0)])
)

export const DEFAULT_FILTERS = {
  region: REGION_KEYS[0],
  hazard: REGION_HAZARDS[REGION_KEYS[0]][0],
  indicator: indicatorsFor(REGION_HAZARDS[REGION_KEYS[0]][0], REGION_KEYS[0])[0],
  // The whole data period, since the loss data has only a few events.
  timeRange: 'custom_range',
}

// Given a region, returns other regions (excluding "all_regions" and the
// region itself) that share at least one hazard with it — used by Compare
// to pick sensible peers for whichever region was applied on Overview.
export function findPeerRegions(regionKey, count = 3) {
  const hazards = REGION_HAZARDS[regionKey] || []
  const peers = REGION_KEYS.filter((key) => {
    if (key === 'all_regions' || key === regionKey) return false
    const otherHazards = REGION_HAZARDS[key] || []
    return otherHazards.some((h) => hazards.includes(h))
  })
  return peers.slice(0, count)
}

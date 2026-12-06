// Builds "climate status" alerts from the Copernicus series in public/data.
// These describe how the LATEST year in the data compares with the earlier
// years in the same file for each region. They are not live weather warnings
// (ERA5-Land runs a few months behind real time).
//
// Input: { air_temperature, precipitation, soil_moisture } where each value is
// the parsed JSON file for that indicator (any of them may be missing).
// Output: { alerts, suspect } where alerts is an array of
// { id, group, tone, score, region, year, titleKey, vars } sorted most important
// first, and suspect lists indicators whose alerts were hidden (see the guard
// at the end of buildAlerts). `titleKey` is the translation key prefix; the
// UI reads `<titleKey>.title` and `<titleKey>.text` and fills in `vars`.

export const THRESHOLDS = {
  minBaselineYears: 8,
  heatWatch: 1.0, // summer is this many °C above its average
  heatWarning: 1.5,
  dryWatchPct: 15, // annual rainfall this many % below average
  dryWarningPct: 25,
  wetWatchPct: 25, // annual rainfall this many % above average
  soilWatchPercentile: 0.1, // summer soil moisture in the driest 10% of years
  soilWarningPercentile: 0.05,
  compoundHeat: 1.0,
  compoundSoilPercentile: 0.25,
  suspectShare: 0.75, // this share of regions with a record in one year = suspect data
  suspectMinRegions: 6,
}

const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length

function seriesOf(region, field) {
  return region?.[field] ?? region?.[{ annual: 'annualMean', summer: 'summerMean' }[field]]
}

// Latest year with a value, plus the earlier values to compare it with.
function latestAndBaseline(file, regionKey, field) {
  const values = seriesOf(file.regions[regionKey], field)
  if (!values) return null
  let index = values.length - 1
  while (index >= 0 && typeof values[index] !== 'number') index -= 1
  if (index < 0) return null
  const baseline = values.slice(0, index).filter((v) => typeof v === 'number')
  if (baseline.length < THRESHOLDS.minBaselineYears) return null
  const baselineYears = file.years.slice(0, index).filter((_, i) => typeof values[i] === 'number')
  return {
    year: file.years[index],
    value: values[index],
    baselineMean: mean(baseline),
    baselineMin: Math.min(...baseline),
    baselineMax: Math.max(...baseline),
    // share of earlier years whose value was at or below the latest one
    percentile: baseline.filter((v) => v <= values[index]).length / baseline.length,
    from: baselineYears[0],
    to: baselineYears[baselineYears.length - 1],
  }
}

const round = (v, d) => Number(v.toFixed(d))

export function buildAlerts(files) {
  const alerts = []
  const regionKeys = new Set()
  Object.values(files).forEach((f) => f && Object.keys(f.regions).forEach((k) => regionKeys.add(k)))

  for (const region of regionKeys) {
    const heat = files.air_temperature && latestAndBaseline(files.air_temperature, region, 'summer')
    const rain = files.precipitation && latestAndBaseline(files.precipitation, region, 'annual')
    const soil = files.soil_moisture && latestAndBaseline(files.soil_moisture, region, 'summer')

    let heatDelta = null
    if (heat) {
      heatDelta = heat.value - heat.baselineMean
      if (heat.value > heat.baselineMax) {
        alerts.push({
          id: `heat-record-${region}`, group: 'warnings', tone: 'orange', score: 90 + heatDelta, region, year: heat.year,
          titleKey: 'dashboard.alerts.live.heatRecord',
          vars: { year: heat.year, value: round(heat.value, 1), from: heat.from },
        })
      } else if (heatDelta >= THRESHOLDS.heatWatch) {
        const warning = heatDelta >= THRESHOLDS.heatWarning
        alerts.push({
          id: `heat-${region}`, group: warning ? 'warnings' : 'watch', tone: warning ? 'orange' : 'amber',
          score: (warning ? 70 : 40) + heatDelta, region, year: heat.year,
          titleKey: 'dashboard.alerts.live.heat',
          vars: { year: heat.year, value: round(heat.value, 1), delta: round(heatDelta, 1), from: heat.from, to: heat.to },
        })
      }
    }

    if (rain) {
      const pct = ((rain.value - rain.baselineMean) / rain.baselineMean) * 100
      if (rain.value < rain.baselineMin) {
        alerts.push({
          id: `dry-record-${region}`, group: 'warnings', tone: 'amber', score: 85 - pct, region, year: rain.year,
          titleKey: 'dashboard.alerts.live.dryRecord',
          vars: { year: rain.year, value: Math.round(rain.value), from: rain.from },
        })
      } else if (pct <= -THRESHOLDS.dryWatchPct) {
        const warning = pct <= -THRESHOLDS.dryWarningPct
        alerts.push({
          id: `dry-${region}`, group: warning ? 'warnings' : 'watch', tone: 'amber',
          score: (warning ? 65 : 35) - pct, region, year: rain.year,
          titleKey: 'dashboard.alerts.live.dry',
          vars: { year: rain.year, value: Math.round(rain.value), pct: Math.round(-pct), from: rain.from, to: rain.to },
        })
      } else if (pct >= THRESHOLDS.wetWatchPct) {
        alerts.push({
          id: `wet-${region}`, group: 'watch', tone: 'blue', score: 30 + pct, region, year: rain.year,
          titleKey: 'dashboard.alerts.live.wet',
          vars: { year: rain.year, value: Math.round(rain.value), pct: Math.round(pct), from: rain.from, to: rain.to },
        })
      }
    }

    if (soil) {
      if (soil.value < soil.baselineMin) {
        alerts.push({
          id: `soil-record-${region}`, group: 'warnings', tone: 'orange', score: 88, region, year: soil.year,
          titleKey: 'dashboard.alerts.live.soilRecord',
          vars: { year: soil.year, value: round(soil.value, 3), from: soil.from },
        })
      } else if (soil.percentile <= THRESHOLDS.soilWatchPercentile) {
        const warning = soil.percentile <= THRESHOLDS.soilWarningPercentile
        alerts.push({
          id: `soil-${region}`, group: warning ? 'warnings' : 'watch', tone: 'orange',
          score: (warning ? 60 : 38) + (1 - soil.percentile) * 10, region, year: soil.year,
          titleKey: 'dashboard.alerts.live.soil',
          vars: { year: soil.year, value: round(soil.value, 3), pct: Math.max(1, Math.round(soil.percentile * 100)), from: soil.from },
        })
      }
    }

    if (
      heat && soil && heatDelta >= THRESHOLDS.compoundHeat &&
      soil.percentile <= THRESHOLDS.compoundSoilPercentile
    ) {
      alerts.push({
        id: `compound-${region}`, group: 'warnings', tone: 'orange', score: 95 + heatDelta, region, year: heat.year,
        titleKey: 'dashboard.alerts.live.compound',
        vars: { year: heat.year, delta: round(heatDelta, 1), pct: Math.max(1, Math.round(soil.percentile * 100)) },
      })
    }
  }

  // One "data updated" notice, based on the newest processing date.
  const loaded = Object.values(files).filter(Boolean)
  if (loaded.length) {
    const generated = loaded.map((f) => f.generated).filter(Boolean).sort().pop()
    const lastYear = Math.max(...loaded.map((f) => f.years[f.years.length - 1]))
    alerts.push({
      id: 'data-updated', group: 'updates', tone: 'purple', score: 0, region: null, year: lastYear,
      titleKey: 'dashboard.alerts.live.dataUpdated',
      vars: { year: lastYear, date: generated || '' },
    })
  }

  // Safety net: an all-time record in (nearly) every region in the same year is
  // statistically implausible and usually means a data problem (for example an
  // incomplete final year). Hide that indicator's alerts instead of showing
  // misleading ones, and report which ones were hidden so the page can say so.
  const regionsWithData = (file) => (file ? Object.keys(file.regions).length : 0)
  const families = [
    { name: 'temperature', record: 'heat-record-', drop: ['heat-', 'compound-'], total: regionsWithData(files.air_temperature) },
    { name: 'precipitation', record: 'dry-record-', drop: ['dry-', 'wet-'], total: regionsWithData(files.precipitation) },
    { name: 'soil_moisture', record: 'soil-record-', drop: ['soil-', 'compound-'], total: regionsWithData(files.soil_moisture) },
  ]
  const suspect = []
  let kept = alerts
  for (const family of families) {
    const records = alerts.filter((a) => a.id.startsWith(family.record)).length
    if (family.total >= THRESHOLDS.suspectMinRegions && records / family.total >= THRESHOLDS.suspectShare) {
      suspect.push(family.name)
      kept = kept.filter((a) => !family.drop.some((prefix) => a.id.startsWith(prefix)))
    }
  }

  return { alerts: kept.sort((a, b) => b.score - a.score), suspect }
}

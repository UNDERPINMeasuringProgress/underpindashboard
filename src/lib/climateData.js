import { useEffect, useState } from 'react'

// Loads the per-indicator JSON files produced by data-pipeline/process_era5.py.
// By default they are served from this app's own /data folder. Set
// VITE_DATA_BASE_URL (e.g. to a Scaleway Object Storage bucket URL) to load
// them from somewhere else without changing any code.
const BASE_URL = (import.meta.env.VITE_DATA_BASE_URL || `${import.meta.env.BASE_URL}data`).replace(/\/$/, '')

const requests = new Map()

export function loadIndicatorFile(name) {
  if (!requests.has(name)) {
    const request = fetch(`${BASE_URL}/${name}.json`)
      .then((response) => {
        const type = response.headers.get('content-type') || ''
        // The dev server answers unknown paths with index.html (status 200),
        // so a missing file must be detected by content type, not just status.
        if (!response.ok || !type.includes('json')) {
          throw new Error(`Data file ${name}.json not available`)
        }
        return response.json()
      })
      .catch((error) => {
        requests.delete(name) // don't cache failures: a reload can retry
        throw error
      })
    requests.set(name, request)
  }
  return requests.get(name)
}

// Returns { status: 'idle' | 'loading' | 'ready' | 'error', data }.
export function useIndicatorFile(name) {
  const [state, setState] = useState({ status: name ? 'loading' : 'idle', data: null })

  useEffect(() => {
    if (!name) {
      setState({ status: 'idle', data: null })
      return undefined
    }
    let cancelled = false
    setState({ status: 'loading', data: null })
    loadIndicatorFile(name)
      .then((data) => !cancelled && setState({ status: 'ready', data }))
      .catch(() => !cancelled && setState({ status: 'error', data: null }))
    return () => {
      cancelled = true
    }
  }, [name])

  return state
}

export function yearWindow(timeRangeKey, years) {
  const last = years[years.length - 1]
  switch (timeRangeKey) {
    case 'last_5_years':
      return [last - 4, last]
    case 'last_10_years':
      return [last - 9, last]
    case 'range_2015_2020':
      return [2015, 2020]
    case 'range_2020_2025':
      return [2020, 2025]
    default:
      return [years[0], last]
  }
}

// Picks the series to chart for the applied region and time range.
// "all_regions" averages whichever regions have a value in that year.
// Returns { points: [{ label, value }], trendPerDecade } (points may be empty).
const LEGACY_FIELDS = { annual: 'annualMean', summer: 'summerMean' }

// Reads a region's series, also accepting the older file format that used
// annualMean / summerMean instead of annual / summer.
export function regionSeries(region, field) {
  return region?.[field] ?? region?.[LEGACY_FIELDS[field]]
}

// Several regions on one shared year axis (for comparison charts). Each
// region's values line up with `years`, with null where a year has no value.
export function alignedSeries(file, regionKeys, timeRangeKey, field = 'annual') {
  const [from, to] = yearWindow(timeRangeKey, file.years)
  const indexes = file.years.map((year, i) => [year, i]).filter(([year]) => year >= from && year <= to)
  const years = indexes.map(([year]) => year)
  const series = regionKeys
    .filter((key) => file.regions[key])
    .map((key) => ({
      key,
      values: indexes.map(([, i]) => {
        const v = regionSeries(file.regions[key], field)?.[i]
        return typeof v === 'number' ? v : null
      }),
    }))
  return { years, series }
}

export function selectSeries(file, regionKey, timeRangeKey, field = 'annual') {
  const { years, regions } = file
  const [from, to] = yearWindow(timeRangeKey, years)

  // Loss-ratio files (insured / total): "all regions" is the ratio of the summed
  // losses, with each event counted once even if it touches several regions.
  let pooled = null
  if (regionKey === 'all_regions' && String(file.aggregation || '').startsWith('sum(')) {
    pooled = new Map()
    const seen = new Set()
    Object.values(regions).forEach((region) => {
      ;(region.events || []).forEach((event) => {
        const id = event.id || `${event.year}-${event.total}-${event.insured}`
        if (seen.has(id)) return
        seen.add(id)
        const sums = pooled.get(event.year) || { insured: 0, total: 0 }
        sums.insured += event.insured
        sums.total += event.total
        pooled.set(event.year, sums)
      })
    })
  }

  const valueFor = (index) => {
    if (pooled) {
      const sums = pooled.get(years[index])
      return sums && sums.total ? (100 * sums.insured) / sums.total : null
    }
    if (regionKey !== 'all_regions') return regionSeries(regions[regionKey], field)?.[index] ?? null
    const values = Object.values(regions)
      .map((region) => regionSeries(region, field)?.[index])
      .filter((v) => typeof v === 'number')
    return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null
  }

  const points = years
    .map((year, index) => ({ year, value: valueFor(index) }))
    .filter((p) => p.year >= from && p.year <= to && typeof p.value === 'number')
    .map((p) => ({ label: String(p.year), value: Math.round(p.value * 10000) / 10000 }))

  let trendPerDecade = null
  if (regionKey !== 'all_regions') {
    trendPerDecade = regions[regionKey]?.trendPerDecade ?? null
  } else {
    const trends = Object.values(regions)
      .map((r) => r.trendPerDecade)
      .filter((v) => typeof v === 'number')
    if (trends.length) trendPerDecade = trends.reduce((a, b) => a + b, 0) / trends.length
  }
  return { points, trendPerDecade }
}

import { useCallback, useMemo } from 'react'
import RegionMap from './RegionMap.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { LIVE_INDICATOR_STYLE } from '../data/dashboardFilters.js'
import { useIndicatorFile, yearWindow } from '../lib/climateData.js'

const NO_DATA_COLOR = '#e2e6ee'
const HAZARD_KEY = { flooding: 'flood', storm: 'storm', wildfire: 'wildfire', heatwave: 'heatwave' }

// Drops Russia's polygon so it is not drawn on the country map.
function withoutRussia(geojson) {
  if (!geojson?.features) return geojson
  return {
    ...geojson,
    features: geojson.features.filter((f) => {
      const p = f.properties || {}
      return !['RUS', 'RU'].includes(p.region) && !['RUS', 'RU'].includes(p.iso) && !/russia/i.test(p.name || '')
    }),
  }
}

// Country mode of the Map View for the financial-absorption indicator: every
// country with events (insured and total losses both reported), coloured by the
// share of losses that was insured over the applied time range.
function FinanceCountryMap({ hazard, timeRange }) {
  const { t } = useLanguage()
  const countries = useIndicatorFile('finance_countries')
  const boundaries = useIndicatorFile('country_boundaries')
  const ramp = LIVE_INDICATOR_STYLE.financial_absorption.ramp

  const { info, from, to } = useMemo(() => {
    if (countries.status !== 'ready') return { info: {}, from: null, to: null }
    const [lo, hi] = yearWindow(timeRange, countries.data.years)
    const result = {}
    Object.entries(countries.data.hazards[HAZARD_KEY[hazard]] || {}).forEach(([name, entry]) => {
      if (entry.iso === 'RUS' || name === 'Russia') return // Russia is left out of the country view
      const events = entry.events.filter((e) => e.year >= lo && e.year <= hi)
      if (!events.length) return
      const total = events.reduce((s, e) => s + e.total, 0)
      const insured = events.reduce((s, e) => s + e.insured, 0)
      if (total) result[entry.iso] = { name, n: events.length, share: (100 * insured) / total }
    })
    return { info: result, from: lo, to: hi }
  }, [countries, hazard, timeRange])

  // Five equal-width classes over the shares that exist.
  const { classes, colorOf } = useMemo(() => {
    const shares = Object.values(info).map((c) => c.share)
    if (!shares.length) return { classes: [], colorOf: () => null }
    const min = Math.min(...shares)
    const max = Math.max(...shares)
    const step = (max - min) / ramp.length || 1
    return {
      classes: ramp.map((color, i) => ({ color, from: min + step * i, to: min + step * (i + 1) })),
      colorOf: (v) => ramp[Math.max(0, Math.min(Math.floor((v - min) / step), ramp.length - 1))],
    }
  }, [info, ramp])

  const colorFor = useCallback((iso) => (info[iso] ? colorOf(info[iso].share) : null), [info, colorOf])
  const tooltipFor = useCallback(
    (iso) => {
      const c = info[iso]
      return c
        ? `${c.name}: ${c.share.toFixed(1)}% ${t('dashboard.map.live.insuredWord')} (${c.n} ${c.n === 1 ? t('dashboard.map.live.eventWord') : t('dashboard.map.live.eventsWord')})`
        : t('dashboard.map.live.countryNoEvents')
    },
    [info, t]
  )

  const geo = useMemo(() => withoutRussia(boundaries.data), [boundaries.data])

  if (countries.status === 'loading' || boundaries.status === 'loading') return <p className="live-note">{t('dashboard.overview.live.loading')}</p>
  if (countries.status === 'error') return <p className="live-note">{t('dashboard.overview.live.unavailable')}</p>
  if (boundaries.status === 'error') return <p className="live-note">{t('dashboard.map.live.countriesMissing')}</p>
  if (!HAZARD_KEY[hazard]) return null

  return (
    <>
      <div className="map-container">
        <RegionMap geojson={geo} colorFor={colorFor} tooltipFor={tooltipFor} selectedRegion={null} />
        <div className="map-legend map-legend--right">
          <p className="map-legend__title">{t('dashboard.map.live.countryLegend', { from, to })}</p>
          {classes.map((item) => (
            <div key={item.color} className="map-legend__row">
              <span className="map-legend__swatch" style={{ background: item.color }} />
              <span>
                {item.from.toFixed(0)} – {item.to.toFixed(0)} %
              </span>
            </div>
          ))}
          <div className="map-legend__row">
            <span className="map-legend__swatch" style={{ background: NO_DATA_COLOR }} />
            <span>{t('dashboard.map.legend.noData')}</span>
          </div>
        </div>
      </div>
      <p className="live-note live-note--small">{t('dashboard.map.live.countryNote')}</p>
    </>
  )
}

export default FinanceCountryMap

import { useCallback, useMemo, useState } from 'react'
import RegionMap from '../components/RegionMap.jsx'
import FinanceCountryMap from '../components/FinanceCountryMap.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useDashboardFilters } from '../context/DashboardFilterContext.jsx'
import { liveFileFor, LIVE_INDICATOR_STYLE } from '../data/dashboardFilters.js'
import { regionSeries, useIndicatorFile } from '../lib/climateData.js'

const NO_DATA_COLOR = '#e2e6ee'

// Latest available annual mean for every region in the data file.
function latestValues(file) {
  const values = {}
  const years = {}
  let year = null
  file.years.forEach((y, index) => {
    Object.entries(file.regions).forEach(([key, region]) => {
      const v = regionSeries(region, 'annual')?.[index]
      if (typeof v === 'number') {
        values[key] = v
        years[key] = y
        year = y
      }
    })
  })
  return { values, years, year }
}

// Splits the range of values into equal-width classes, one per colour of the ramp.
function buildClasses(values, ramp) {
  const list = Object.values(values)
  if (!list.length) return { classes: [], colorOf: () => null }
  const min = Math.min(...list)
  const max = Math.max(...list)
  const step = (max - min) / ramp.length || 1
  const classes = ramp.map((color, i) => ({
    color,
    from: min + step * i,
    to: min + step * (i + 1),
  }))
  const colorOf = (value) => {
    if (typeof value !== 'number') return null
    const index = Math.min(Math.floor((value - min) / step), ramp.length - 1)
    return ramp[Math.max(index, 0)]
  }
  return { classes, colorOf }
}

function DashboardMapView() {
  const { t } = useLanguage()
  const { appliedFilters } = useDashboardFilters()
  // Financial absorption can also be drawn per country (see FinanceCountryMap).
  const [level, setLevel] = useState('regions')

  const liveFile = appliedFilters ? liveFileFor(appliedFilters.indicator, appliedFilters.hazard) : undefined
  const data = useIndicatorFile(liveFile || null)
  const boundaries = useIndicatorFile(liveFile ? 'region_boundaries' : null)

  const { values, years, year } = useMemo(
    () => (data.status === 'ready' ? latestValues(data.data) : { values: {}, years: {}, year: null }),
    [data]
  )
  const style = LIVE_INDICATOR_STYLE[appliedFilters?.indicator] || LIVE_INDICATOR_STYLE.air_temperature
  const { classes, colorOf } = useMemo(() => buildClasses(values, style.ramp), [values, style])
  const unit = data.data?.unit || ''
  const decimals = data.data?.decimals ?? 1

  const colorFor = useCallback((key) => colorOf(values[key]), [colorOf, values])
  const tooltipFor = useCallback(
    (key) => {
      const name = t(`criteriaForm.regions.${key}`)
      const value = values[key]
      return typeof value === 'number'
        ? `${name}: ${value.toFixed(decimals)} ${unit} (${years[key]})`
        : `${name}: ${t('dashboard.map.legend.noData')}`
    },
    [t, values, years, unit, decimals]
  )

  const header = (
    <div className="dash-overview__header">
      <h1>{t('dashboard.map.title')}</h1>
    </div>
  )
  const message = (text) => (
    <div className="dash-overview">
      {header}
      <div className="card map-empty">
        <p>{text}</p>
      </div>
    </div>
  )

  // Same "nothing until you apply filters" gate as Overview.
  if (!appliedFilters) return message(t('dashboard.overview.emptyState'))
  // Only Copernicus-backed indicators can be drawn on the map.
  if (!liveFile) return message(t('dashboard.overview.live.noCopernicus'))
  if (data.status === 'loading' || boundaries.status === 'loading') return message(t('dashboard.overview.live.loading'))
  if (data.status === 'error') return message(t('dashboard.overview.live.unavailable'))
  if (boundaries.status === 'error') return message(t('dashboard.map.live.boundariesMissing'))

  const indicatorLabel = t(`criteriaForm.indicators.${appliedFilters.indicator}`)

  return (
    <div className="dash-overview">
      {header}

      {appliedFilters.indicator === 'financial_absorption' && (
        <div className="compare-picker__actions">
          <button type="button" className="link-with-icon" disabled={level === 'regions'} onClick={() => setLevel('regions')}>
            {t('dashboard.map.live.regionsToggle')}
          </button>
          <button type="button" className="link-with-icon" disabled={level === 'countries'} onClick={() => setLevel('countries')}>
            {t('dashboard.map.live.countriesToggle')}
          </button>
        </div>
      )}

      {level === 'countries' && appliedFilters.indicator === 'financial_absorption' ? (
        <FinanceCountryMap hazard={appliedFilters.hazard} timeRange={appliedFilters.timeRange} />
      ) : (
      <>
      <div className="map-container">
        <RegionMap
          geojson={boundaries.data}
          colorFor={colorFor}
          tooltipFor={tooltipFor}
          selectedRegion={appliedFilters.region}
        />

        <div className="map-legend map-legend--right">
          <p className="map-legend__title">
            {indicatorLabel} · {year}
          </p>
          {classes.map((item) => (
            <div key={item.color} className="map-legend__row">
              <span className="map-legend__swatch" style={{ background: item.color }} />
              <span>
                {item.from.toFixed(decimals)} – {item.to.toFixed(decimals)} {unit}
              </span>
            </div>
          ))}
          <div className="map-legend__row">
            <span className="map-legend__swatch" style={{ background: NO_DATA_COLOR }} />
            <span>{t('dashboard.map.legend.noData')}</span>
          </div>
        </div>
      </div>

      {data.data.testData && <p className="live-note">{t('dashboard.overview.live.testData')}</p>}
      <p className="live-note live-note--small">
        {data.data.attribution} · {t('dashboard.map.live.boundariesCredit')}
      </p>
      </>
      )}
    </div>
  )
}

export default DashboardMapView

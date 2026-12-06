import { useState, useEffect } from 'react'
import RegionLinesChart from '../components/RegionLinesChart.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useDashboardFilters } from '../context/DashboardFilterContext.jsx'
import { REGION_KEYS, liveFileFor } from '../data/dashboardFilters.js'
import { alignedSeries, regionSeries, useIndicatorFile } from '../lib/climateData.js'

// The 12 pilot regions, in the same order as the Overview filter.
const REGIONS = REGION_KEYS.filter((key) => key !== 'all_regions')

// One fixed colour per region so a region keeps its colour whichever others
// are shown or hidden.
const REGION_COLORS = [
  '#5b4fd6', '#ff6b6b', '#1d9e75', '#e0a53a', '#2fa8c7', '#d4537e',
  '#7a5c3e', '#3b6fd4', '#8e44ad', '#2c3e50', '#e67e22', '#16a085',
]
const colorOf = (key) => REGION_COLORS[REGIONS.indexOf(key) % REGION_COLORS.length]

function DashboardCompare() {
  const { t } = useLanguage()
  const { appliedFilters } = useDashboardFilters()

  const liveFile = appliedFilters ? liveFileFor(appliedFilters.indicator, appliedFilters.hazard) : undefined
  const data = useIndicatorFile(liveFile || null)

  // Which regions are drawn. All 12 by default; the user can hide/show each.
  const [visible, setVisible] = useState(() => new Set(REGIONS))
  const [selectedRegion, setSelectedRegion] = useState(null)

  // Open already focused on the region that was applied on Overview.
  useEffect(() => {
    if (appliedFilters && appliedFilters.region !== 'all_regions') {
      setSelectedRegion(appliedFilters.region)
      setVisible((prev) => (prev.has(appliedFilters.region) ? prev : new Set([...prev, appliedFilters.region])))
    } else {
      setSelectedRegion(null)
    }
  }, [appliedFilters])

  const toggleVisible = (key) => {
    setVisible((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
    if (selectedRegion === key) setSelectedRegion(null)
  }
  const toggleHighlight = (key) => setSelectedRegion((prev) => (prev === key ? null : key))

  const header = (
    <div className="dash-overview__header">
      <h1>{t('dashboard.compare.title')}</h1>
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

  if (!appliedFilters) return message(t('dashboard.overview.emptyState'))
  // Only Copernicus-backed indicators can be compared.
  if (!liveFile) return message(t('dashboard.overview.live.noCopernicus'))
  if (data.status === 'loading') return message(t('dashboard.overview.live.loading'))
  if (data.status === 'error') return message(t('dashboard.overview.live.unavailable'))

  const file = data.data
  // Only regions that have at least one value in this data file are offered.
  const available = REGIONS.filter((key) =>
    regionSeries(file.regions[key], 'annual')?.some((v) => typeof v === 'number')
  )
  const shownKeys = available.filter((key) => visible.has(key))
  const { years, series: rawSeries } = alignedSeries(file, shownKeys, appliedFilters.timeRange)
  const series = rawSeries.map((s) => ({ ...s, color: colorOf(s.key) }))
  const regionName = (key) => t(`criteriaForm.regions.${key}`)

  return (
    <div className="dash-overview">
      <div className="dash-overview__header">
        <h1>{t('dashboard.compare.title')}</h1>
        <button type="button" className="dash-overview__export">
          {t('dashboard.compare.export')}
        </button>
      </div>

      <div className="card compare-chart-card">
        <div className="compare-picker__actions">
          <span className="compare-picker__label">{t('dashboard.compare.live.regionsLabel')}</span>
          <button type="button" className="link-with-icon" onClick={() => setVisible(new Set(REGIONS))}>
            {t('dashboard.compare.live.showAll')}
          </button>
          <button type="button" className="link-with-icon" onClick={() => setVisible(new Set())}>
            {t('dashboard.compare.live.hideAll')}
          </button>
        </div>

        <div className="compare-chart-card__legend">
          {available.map((key) => (
            <label
              key={key}
              className={`compare-legend__item compare-legend__item--button ${
                selectedRegion === key ? 'compare-legend__item--active' : ''
              }`}
              style={{ opacity: visible.has(key) ? 1 : 0.45 }}
            >
              <input type="checkbox" checked={visible.has(key)} onChange={() => toggleVisible(key)} />
              <span className="compare-legend__swatch" style={{ background: colorOf(key) }} />
              {regionName(key)}
            </label>
          ))}
        </div>

        <p className="compare-chart-card__hint">
          {t(`criteriaForm.indicators.${appliedFilters.indicator}`)} ({file.unit}) · {t('dashboard.compare.live.clickHint')}
        </p>

        {years.length >= 1 && series.length ? (
          <RegionLinesChart
            years={years}
            series={series}
            unit={file.unit}
            decimals={file.decimals ?? 1}
            labelFor={regionName}
            selectedKey={selectedRegion}
            onSelectSeries={toggleHighlight}
          />
        ) : (
          <p className="live-note">
            {series.length ? t('dashboard.overview.live.noData') : t('dashboard.compare.live.nothingSelected')}
          </p>
        )}

        <p className="compare-chart-card__note">{file.sourceShort || t('dashboard.compare.live.source')}</p>
      </div>
    </div>
  )
}

export default DashboardCompare

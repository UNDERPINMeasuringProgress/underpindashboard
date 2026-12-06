import { useMemo, useState } from 'react'
import LiveIndicatorChart from '../components/LiveIndicatorChart.jsx'
import FinanceDetails from '../components/FinanceDetails.jsx'
import FinanceCountries from '../components/FinanceCountries.jsx'
import { selectSeries, useIndicatorFile } from '../lib/climateData.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { IconSun, IconDroplet, IconSprout, IconShieldCheck, IconArrowsExchange, IconFlame, IconBarChart } from '../components/icons.jsx'
import { useDashboardFilters } from '../context/DashboardFilterContext.jsx'
import {
  REGION_KEYS,
  HAZARD_KEYS,
  INDICATOR_KEYS,
  TIME_RANGE_KEYS,
  REGION_HAZARDS,
  indicatorsFor,
  DEFAULT_FILTERS,
  liveFileFor,
} from '../data/dashboardFilters.js'

// Icon of the indicator shown on the first key-figure card.
const INDICATOR_ICONS = {
  air_temperature: IconSun,
  precipitation: IconDroplet,
  soil_moisture: IconSprout,
  financial_absorption: IconShieldCheck,
}

function FilterField({ label, translationGroup, optionKeys, value, onChange, t }) {
  return (
    <label className="dash-filters__field">
      <span className="dash-filters__label">{label}</span>
      <div className="dash-filters__control">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {optionKeys.map((optionKey) => (
            <option key={optionKey} value={optionKey}>
              {t(`criteriaForm.${translationGroup}.${optionKey}`)}
            </option>
          ))}
        </select>
        <svg
          className="dash-filters__chevron"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </label>
  )
}

// Each row pulls its value from the selected indicator's entry in
// dashboard.overview.indicatorMetadata (see buildMetadataRows), except
// indicatorName (the indicator's own display label) and updateFrequency
// (currently always "Annual" regardless of indicator).
const METADATA_ROWS = [
  'indicatorName',
  'definition',
  'purpose',
  'indicatorType',
  'unit',
  'geographicScale',
  'dataSource',
  'updateFrequency',
  'methodology',
]

// Maps a metadata row to its value for the currently selected indicator.
// indicatorName reuses the same display label shown in the filter dropdown
// (criteriaForm.indicators.*) so the table header always matches what the
// user actually picked; updateFrequency isn't indicator-specific yet;
// everything else comes from dashboard.overview.indicatorMetadata.<indicator>.
function getMetadataValue(rowKey, indicatorKey, t) {
  if (rowKey === 'indicatorName') return t(`criteriaForm.indicators.${indicatorKey}`)
  if (rowKey === 'updateFrequency') return t('dashboard.overview.metadata.annual')
  const field = rowKey === 'indicatorType' ? 'type' : rowKey
  return t(`dashboard.overview.indicatorMetadata.${indicatorKey}.${field}`)
}

// Which end of the range is the "risky" one: temperature is a risk when high,
// rainfall and soil moisture when low (dry).
// Financial absorption: higher is better, so low values are the risky side.
const RISK_SIDE = { air_temperature: 'high', precipitation: 'low', soil_moisture: 'low', financial_absorption: 'low' }
// Indicators whose extreme-year card says "Highest/Lowest year" instead of warmest/driest.
const GENERIC_EXTREME = new Set(['financial_absorption'])
// Temperature change is shown in degrees; the others as a percentage.
const CHANGE_AS_PERCENT = { air_temperature: false, precipitation: true, soil_moisture: true }

// Summary numbers for the whole data period (not the chosen time range), so
// the ranking and the baseline are always computed on the same years.
function computeStats(file, region, indicator) {
  const { points, trendPerDecade } = selectSeries(file, region, 'custom_range')
  if (points.length < 3) return null
  const latest = points[points.length - 1]
  const earlier = points.slice(0, -1)
  const baseline = earlier.reduce((sum, p) => sum + p.value, 0) / earlier.length
  const side = RISK_SIDE[indicator] || 'high'
  const beats = (a, b) => (side === 'high' ? a > b : a < b)
  const rank = 1 + points.filter((p) => beats(p.value, latest.value)).length
  const extreme = points.reduce((best, p) => (beats(p.value, best.value) ? p : best), points[0])
  const diff = latest.value - baseline
  return {
    latest,
    side,
    rank,
    total: points.length,
    extreme,
    from: points[0].label,
    to: earlier[earlier.length - 1].label,
    baseline,
    diff,
    pct: baseline ? (diff / baseline) * 100 : null,
    asPercent: CHANGE_AS_PERCENT[indicator] ?? false,
    trendPerDecade,
  }
}

const signed = (value, digits) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(digits)}`

function DashboardOverview() {
  const { t } = useLanguage()
  // Results only show once the user has explicitly applied a set of
  // filters — appliedFilters stays null until then. It's a separate copy
  // from the draft `filters` state so tweaking a dropdown doesn't change
  // what's on screen until Apply is clicked again. appliedFilters lives in
  // shared dashboard-wide context (not local state) so Map View, Compare,
  // and Data can all react to whatever was last applied here too.
  const { appliedFilters, setAppliedFilters } = useDashboardFilters()
  // This page unmounts when you switch sections, so the dropdowns start from
  // the last applied selection instead of the defaults.
  const [filters, setFilters] = useState(appliedFilters ?? DEFAULT_FILTERS)

  // Only indicators backed by Copernicus data files show results here (see
  // LIVE_INDICATOR_FILES). The file is loaded once and shared with the chart.
  const liveFile = appliedFilters ? liveFileFor(appliedFilters.indicator, appliedFilters.hazard) : undefined
  const liveState = useIndicatorFile(liveFile || null)
  const latest =
    liveState.status === 'ready'
      ? selectSeries(liveState.data, appliedFilters.region, 'custom_range').points.at(-1)
      : null

  const stats = useMemo(
    () =>
      liveState.status === 'ready' ? computeStats(liveState.data, appliedFilters.region, appliedFilters.indicator) : null,
    [liveState, appliedFilters]
  )
  const decimals = liveState.data?.decimals ?? 1
  const unit = liveState.data?.unit ?? ''

  // Narrow the hazard/indicator option lists based on what's currently
  // selected upstream, so the four fields read as linked rather than
  // independent. If the previously-picked value falls out of the newly
  // available list, snap it back to the first valid option.
  const availableHazards = useMemo(
    () => REGION_HAZARDS[filters.region] || HAZARD_KEYS,
    [filters.region]
  )
  const availableIndicators = useMemo(
    () => indicatorsFor(filters.hazard, filters.region),
    [filters.hazard, filters.region]
  )

  const handleRegionChange = (value) => {
    setFilters((prev) => {
      const nextHazards = REGION_HAZARDS[value] || HAZARD_KEYS
      const hazard = nextHazards.includes(prev.hazard) ? prev.hazard : nextHazards[0]
      const nextIndicators = indicatorsFor(hazard, value)
      const indicator = nextIndicators.includes(prev.indicator) ? prev.indicator : nextIndicators[0]
      return { ...prev, region: value, hazard, indicator }
    })
  }

  const handleHazardChange = (value) => {
    setFilters((prev) => {
      const nextIndicators = indicatorsFor(value, prev.region)
      const indicator = nextIndicators.includes(prev.indicator) ? prev.indicator : nextIndicators[0]
      return { ...prev, hazard: value, indicator }
    })
  }

  const handleIndicatorChange = (value) => {
    setFilters((prev) => ({ ...prev, indicator: value }))
  }

  const handleTimeRangeChange = (value) => {
    setFilters((prev) => ({ ...prev, timeRange: value }))
  }

  const handleApply = () => {
    // No backend yet — this just freezes the current draft as "applied" so
    // the results below render. Once the API is wired up, this is where a
    // real fetch keyed on `filters` would happen.
    setAppliedFilters(filters)
  }

  return (
    <div className="dash-overview">
      <div className="dash-overview__header">
        <h1>{t('dashboard.overview.title')}</h1>
        <button type="button" className="dash-overview__export">
          {t('dashboard.overview.export')}
        </button>
      </div>

      <div className="card dash-filters">
        <FilterField
          label={t('criteriaForm.fieldLabels.region')}
          translationGroup="regions"
          optionKeys={REGION_KEYS}
          value={filters.region}
          onChange={handleRegionChange}
          t={t}
        />
        <FilterField
          label={t('criteriaForm.fieldLabels.hazard')}
          translationGroup="hazards"
          optionKeys={availableHazards}
          value={filters.hazard}
          onChange={handleHazardChange}
          t={t}
        />
        <FilterField
          label={t('criteriaForm.fieldLabels.indicator')}
          translationGroup="indicators"
          optionKeys={availableIndicators}
          value={filters.indicator}
          onChange={handleIndicatorChange}
          t={t}
        />
        <FilterField
          label={t('criteriaForm.fieldLabels.timeRange')}
          translationGroup="timeRanges"
          optionKeys={TIME_RANGE_KEYS}
          value={filters.timeRange}
          onChange={handleTimeRangeChange}
          t={t}
        />
        <button type="button" className="btn btn--primary dash-filters__submit" onClick={handleApply}>
          {t('dashboard.overview.applyFilters')}
        </button>
      </div>

      {!appliedFilters ? (
        <div className="card dash-filters__empty">
          <p>{t('dashboard.overview.emptyState')}</p>
        </div>
      ) : !liveFile ? (
        // Only Copernicus-backed indicators show results on this page.
        <div className="card dash-filters__empty">
          <p>{t('dashboard.overview.live.noCopernicus')}</p>
        </div>
      ) : (
        <>
          <div className="risk-grid">
            <div className="risk-card">
              <span className="card-icon card-icon--corner">{(() => { const Icon = INDICATOR_ICONS[appliedFilters.indicator] || IconBarChart; return <Icon width="22" height="22" /> })()}</span>
              <p className="risk-card__label">{t(`dashboard.overview.live.latest.${appliedFilters.indicator}`)}</p>
              <p className="risk-card__value">
                {latest ? `${latest.value.toFixed(liveState.data.decimals ?? 1)} ${liveState.data.unit}` : '—'}
              </p>
              <p className="risk-card__trend">
                {latest ? `${latest.label} · ${t(`criteriaForm.regions.${appliedFilters.region}`)}` : ''}
              </p>
            </div>

            {stats && (
              <>
                <div className="risk-card">
                  <span className="card-icon card-icon--corner"><IconArrowsExchange width="22" height="22" /></span>
                  <p className="risk-card__label">{t('dashboard.overview.live.stats.change.title')}</p>
                  <p className="risk-card__value">
                    {stats.asPercent && stats.pct !== null
                      ? `${signed(stats.pct, 0)}%`
                      : `${signed(stats.diff, decimals)} ${unit}`}
                  </p>
                  <p className="risk-card__trend">
                    {t('dashboard.overview.live.stats.change.sub', {
                      year: stats.latest.label,
                      from: stats.from,
                      to: stats.to,
                    })}
                  </p>
                </div>

                <div className="risk-card">
                  <span className="card-icon card-icon--corner"><IconFlame width="22" height="22" /></span>
                  <p className="risk-card__label">{t(
                      GENERIC_EXTREME.has(appliedFilters.indicator)
                        ? `dashboard.overview.live.stats.extreme.generic.${stats.side}`
                        : `dashboard.overview.live.stats.extreme.title.${stats.side}`
                    )}</p>
                  <p className="risk-card__value">{stats.extreme.label}</p>
                  <p className="risk-card__trend">
                    {stats.extreme.value.toFixed(decimals)} {unit}
                  </p>
                </div>

                {typeof stats.trendPerDecade === 'number' && (
                  <div className="risk-card">
                    <span className="card-icon card-icon--corner"><IconBarChart width="22" height="22" /></span>
                    <p className="risk-card__label">{t('dashboard.overview.live.stats.trend.title')}</p>
                    <p className="risk-card__value">
                      {signed(stats.trendPerDecade, decimals + 1)} {unit}
                    </p>
                    <p className="risk-card__trend">
                      {t('dashboard.overview.live.stats.trend.sub', { from: stats.from, to: stats.latest.label })}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {liveState.data?.testData && <p className="live-note">{t('dashboard.overview.live.testData')}</p>}

          {appliedFilters.indicator === 'financial_absorption' && (
            <FinanceDetails fileName={liveFile} region={appliedFilters.region} timeRange={appliedFilters.timeRange} />
          )}
          {appliedFilters.indicator === 'financial_absorption' && (
            <FinanceCountries hazard={appliedFilters.hazard} timeRange={appliedFilters.timeRange} />
          )}

          <div className="dash-overview__grid">
            <div className="card dash-card">
              <p className="results__section-label results__section-label--inline">
                {t('dashboard.overview.metadataLabel')}
              </p>
              <table className="metadata-table">
                <tbody>
                  {METADATA_ROWS.map((rowKey) => (
                    <tr key={rowKey}>
                      <td>{t(`dashboard.overview.metadata.${rowKey}`)}</td>
                      <td>{getMetadataValue(rowKey, appliedFilters.indicator, t)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card dash-card">
              <p className="results__section-label results__section-label--inline">
                {t(`criteriaForm.indicators.${appliedFilters.indicator}`)}
              </p>
              <LiveIndicatorChart
                indicator={appliedFilters.indicator}
                fileName={liveFile}
                region={appliedFilters.region}
                timeRange={appliedFilters.timeRange}
              />
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default DashboardOverview

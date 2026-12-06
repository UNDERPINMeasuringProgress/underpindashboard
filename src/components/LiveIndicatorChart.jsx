import RegionLinesChart from './RegionLinesChart.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { LIVE_INDICATOR_STYLE } from '../data/dashboardFilters.js'
import { selectSeries, useIndicatorFile } from '../lib/climateData.js'

// Chart for an indicator backed by real data (see data-pipeline/). Shows a
// loading note, a "not available yet" note if the JSON file is missing, or the
// real series for the applied region and time range, plus the Copernicus
// attribution the data licence requires.
function LiveIndicatorChart({ indicator, fileName, region, timeRange }) {
  const { t } = useLanguage()
  const { status, data } = useIndicatorFile(fileName)
  const style = LIVE_INDICATOR_STYLE[indicator] || LIVE_INDICATOR_STYLE.air_temperature

  if (status === 'loading') return <p className="live-note">{t('dashboard.overview.live.loading')}</p>
  if (status === 'error' || !data) return <p className="live-note">{t('dashboard.overview.live.unavailable')}</p>

  const decimals = data.decimals ?? 1
  const { points, trendPerDecade } = selectSeries(data, region, timeRange)
  if (points.length < 1) return <p className="live-note">{t('dashboard.overview.live.noData')}</p>

  const highlightIndex = points.length - 1
  const sign = trendPerDecade > 0 ? '+' : ''

  return (
    <>
      <RegionLinesChart
        years={points.map((p) => p.label)}
        series={[{ key: 'value', values: points.map((p) => p.value), color: style.dot }]}
        unit={data.unit}
        decimals={decimals}
        height={300}
        showValues
      />
      <p className="live-note">
        {points[0].label}–{points[highlightIndex].label} · {data.unit}
        {typeof trendPerDecade === 'number' &&
          ` · ${t('dashboard.overview.live.trend')}: ${sign}${trendPerDecade.toFixed(decimals + 1)} ${data.unit}/${t('dashboard.overview.live.decade')}`}
      </p>
      <p className="live-note live-note--small">{data.attribution}</p>
    </>
  )
}

export default LiveIndicatorChart

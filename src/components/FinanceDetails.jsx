import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useIndicatorFile, yearWindow } from '../lib/climateData.js'

// Money amounts in the file are in thousand US$ (EM-DAT's unit).
function formatMoney(thousands) {
  const dollars = thousands * 1000
  if (dollars >= 1e9) return `${(dollars / 1e9).toFixed(1)} bn US$`
  if (dollars >= 1e6) return `${(dollars / 1e6).toFixed(0)} m US$`
  return `${(dollars / 1e3).toFixed(0)} k US$`
}

// Extra detail for the financial-absorption indicator: the two variables behind
// the percentage (total and insured losses) and the disaster events they come
// from, for the applied region, hazard and time range.
function FinanceDetails({ fileName, region, timeRange }) {
  const { t } = useLanguage()
  const { status, data } = useIndicatorFile(fileName)
  if (status !== 'ready' || !data) return null

  const [from, to] = yearWindow(timeRange, data.years)
  const regionKeys = region === 'all_regions' ? Object.keys(data.regions) : [region]

  // A shared event (touching several pilot regions) is counted once.
  const seen = new Set()
  const events = []
  regionKeys.forEach((key) => {
    ;(data.regions[key]?.events || []).forEach((event) => {
      const unique = event.id ? `${event.id}` : `${key}-${event.year}-${event.total}`
      if (event.year < from || event.year > to || seen.has(unique)) return
      seen.add(unique)
      events.push({ ...event, region: key })
    })
  })
  events.sort((a, b) => b.year - a.year)

  const total = events.reduce((sum, e) => sum + e.total, 0)
  const insured = events.reduce((sum, e) => sum + e.insured, 0)
  const share = total ? (100 * insured) / total : null

  if (!events.length) return <p className="live-note">{t('dashboard.overview.finance.noEvents')}</p>

  return (
    <>
      <div className="risk-grid">
        <div className="risk-card">
          <p className="risk-card__label">{t('dashboard.overview.finance.total')}</p>
          <p className="risk-card__value">{formatMoney(total)}</p>
          <p className="risk-card__trend">{t('dashboard.overview.finance.period', { from, to })}</p>
        </div>
        <div className="risk-card">
          <p className="risk-card__label">{t('dashboard.overview.finance.insured')}</p>
          <p className="risk-card__value">{formatMoney(insured)}</p>
          <p className="risk-card__trend">
            {share !== null ? t('dashboard.overview.finance.share', { pct: share.toFixed(1) }) : ''}
          </p>
        </div>
        <div className="risk-card">
          <p className="risk-card__label">{t('dashboard.overview.finance.events')}</p>
          <p className="risk-card__value">{events.length}</p>
          <p className="risk-card__trend">{t('dashboard.overview.finance.eventsNote')}</p>
        </div>
      </div>

      <div className="card dash-card">
        <p className="results__section-label results__section-label--inline">{t('dashboard.overview.finance.tableTitle')}</p>
        <table className="metadata-table">
          <tbody>
            <tr>
              <td>{t('dashboard.overview.finance.colYear')}</td>
              {region === 'all_regions' && <td>{t('dashboard.overview.finance.colRegion')}</td>}
              <td>{t('dashboard.overview.finance.colTotal')}</td>
              <td>{t('dashboard.overview.finance.colInsured')}</td>
              <td>{t('dashboard.overview.finance.colShare')}</td>
            </tr>
            {events.map((event) => (
              <tr key={`${event.id}-${event.region}-${event.year}`}>
                <td>{event.year}</td>
                {region === 'all_regions' && <td>{t(`criteriaForm.regions.${event.region}`)}</td>}
                <td>{formatMoney(event.total)}</td>
                <td>{formatMoney(event.insured)}</td>
                <td>{event.total ? `${((100 * event.insured) / event.total).toFixed(1)}%` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="live-note live-note--small">{t('dashboard.overview.finance.note')}</p>
      </div>
    </>
  )
}

export default FinanceDetails

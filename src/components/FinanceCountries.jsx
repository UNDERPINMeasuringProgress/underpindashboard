import { useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useIndicatorFile, yearWindow } from '../lib/climateData.js'

// Dashboard hazard key -> key used in finance_countries.json
const HAZARD_KEY = { flooding: 'flood', storm: 'storm', wildfire: 'wildfire', heatwave: 'heatwave' }

function formatMoney(thousands) {
  const dollars = thousands * 1000
  if (dollars >= 1e9) return `${(dollars / 1e9).toFixed(1)} bn US$`
  if (dollars >= 1e6) return `${(dollars / 1e6).toFixed(0)} m US$`
  return `${(dollars / 1e3).toFixed(0)} k US$`
}

// Country view of the financial-absorption indicator: every country in the
// EM-DAT file that has events with both insured and total losses for the
// applied hazard and time range, not only the pilot regions.
function FinanceCountries({ hazard, timeRange }) {
  const { t } = useLanguage()
  const { status, data } = useIndicatorFile('finance_countries')
  const [sort, setSort] = useState('total')

  const rows = useMemo(() => {
    const countries = data?.hazards?.[HAZARD_KEY[hazard]]
    if (!countries) return []
    const [from, to] = yearWindow(timeRange, data.years)
    return Object.entries(countries)
      .filter(([name, entry]) => name !== 'Russia' && entry.iso !== 'RUS') // Russia is left out of the country view
      .map(([name, entry]) => {
        const events = entry.events.filter((e) => e.year >= from && e.year <= to)
        const total = events.reduce((s, e) => s + e.total, 0)
        const insured = events.reduce((s, e) => s + e.insured, 0)
        return { name, n: events.length, total, insured, share: total ? (100 * insured) / total : null }
      })
      .filter((r) => r.n > 0)
      .sort((a, b) => (sort === 'share' ? a.share - b.share : b.total - a.total))
  }, [data, hazard, timeRange, sort])

  if (status !== 'ready' || !HAZARD_KEY[hazard]) return null
  const [from, to] = yearWindow(timeRange, data.years)

  return (
    <div className="card dash-card">
      <p className="results__section-label results__section-label--inline">
        {t('dashboard.overview.finance.countryTitle')} ({from}–{to})
      </p>
      {!rows.length ? (
        <p className="live-note">{t('dashboard.overview.finance.countryNone')}</p>
      ) : (
        <>
          <label className="live-note">
            {t('dashboard.overview.finance.sortBy')}{' '}
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="total">{t('dashboard.overview.finance.sortTotal')}</option>
              <option value="share">{t('dashboard.overview.finance.sortShare')}</option>
            </select>
          </label>
          <table className="metadata-table">
            <tbody>
              <tr>
                <td>{t('dashboard.overview.finance.colCountry')}</td>
                <td>{t('dashboard.overview.finance.colEvents')}</td>
                <td>{t('dashboard.overview.finance.colTotal')}</td>
                <td>{t('dashboard.overview.finance.colInsured')}</td>
                <td>{t('dashboard.overview.finance.colShare')}</td>
              </tr>
              {rows.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.n}</td>
                  <td>{formatMoney(row.total)}</td>
                  <td>{formatMoney(row.insured)}</td>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        width: `${Math.max(2, Math.min(100, row.share))}px`,
                        height: 8,
                        marginRight: 8,
                        borderRadius: 4,
                        background: '#018571',
                        opacity: row.n === 1 ? 0.4 : 1,
                      }}
                    />
                    {row.share !== null ? `${row.share.toFixed(1)}%` : '—'}
                    {row.n === 1 ? ` (${t('dashboard.overview.finance.oneEvent')})` : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="live-note live-note--small">{t('dashboard.overview.finance.countryNote')}</p>
        </>
      )}
    </div>
  )
}

export default FinanceCountries

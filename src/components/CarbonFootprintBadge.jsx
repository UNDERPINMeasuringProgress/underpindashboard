import { useEffect, useRef, useState } from 'react'
import { IconLeaf, IconX } from './icons.jsx'
import { Sparkline } from './charts.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// Per-page-view estimate from the Sustainable Web Design Model v4 (SWDM),
// the open, industry-standard methodology behind websitecarbon.com
// (released July 2025): 0.36g CO2e is the current global average footprint
// of one page view (data transferred x energy intensity of 0.30 kWh/GB x
// global grid intensity of 494g CO2e/kWh). See
// https://sustainablewebdesign.org/estimating-digital-emissions/
// Not real telemetry — swap for this app's actual measured page weight and
// hosting's real grid intensity once that's available from the backend.
const GRAMS_PER_PAGE_VIEW = 0.36

// Real-world equivalents, styled after CodeCarbon's "put emissions in
// context" dashboard view. Conversion factors are commonly cited
// ballpark averages, not precise figures.
const GRAMS_PER_KM_DRIVEN = 120 // average passenger car, EU fleet average
const GRAMS_PER_PHONE_CHARGE = 8 // one full smartphone charge
const GRAMS_PER_WEB_SEARCH = 0.2 // one search-engine query

// SWDM v4's own energy-segment split (device / network / data center),
// applied to the total instead of an invented breakdown. See the same
// SWDM v4 source cited above.
const SOURCE_BREAKDOWN = [
  { key: 'network', share: 0.24 },
  { key: 'server', share: 0.22 },
  { key: 'device', share: 0.54 },
]

const TABS = ['overview', 'equivalents', 'sources', 'trend']

// Small persistent widget, mounted once in App so it survives page
// switches and shows a running estimate of this session's footprint.
// Clicking it opens a CodeCarbon-inspired panel: an overview, real-world
// equivalents, a source breakdown, and a live trend of the session.
function CarbonFootprintBadge({ view }) {
  const { t } = useLanguage()
  const [pageViews, setPageViews] = useState(1)
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('overview')
  const [trend, setTrend] = useState([])
  const lastView = useRef(view)

  useEffect(() => {
    if (lastView.current !== view) {
      setPageViews((n) => n + 1)
      lastView.current = view
    }
  }, [view])

  // Page views are the only input to the estimate — see the
  // GRAMS_PER_PAGE_VIEW comment above for why time-on-page isn't factored
  // in here.
  const grams = pageViews * GRAMS_PER_PAGE_VIEW

  // Sample the running total into a trend series so the "Trend" tab has
  // something to chart, similar to CodeCarbon's live-emissions-as-you-run view.
  useEffect(() => {
    setTrend((prev) => {
      const next = [...prev, grams]
      return next.length > 24 ? next.slice(-24) : next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageViews])

  const kmDriven = grams / GRAMS_PER_KM_DRIVEN
  const phoneCharges = grams / GRAMS_PER_PHONE_CHARGE
  const webSearches = grams / GRAMS_PER_WEB_SEARCH

  return (
    <div className="carbon-badge">
      {open && (
        <div className="carbon-badge__panel">
          <div className="carbon-badge__panel-header">
            <span className="carbon-badge__panel-title">{t('carbon.title')}</span>
            <button
              type="button"
              className="carbon-badge__close"
              onClick={() => setOpen(false)}
              aria-label={t('carbon.close')}
            >
              <IconX />
            </button>
          </div>

          <div className="carbon-badge__tabs">
            {TABS.map((key) => (
              <button
                key={key}
                type="button"
                className={`carbon-badge__tab ${tab === key ? 'carbon-badge__tab--active' : ''}`}
                onClick={() => setTab(key)}
              >
                {t(`carbon.tabs.${key}`)}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="carbon-badge__tab-panel">
              <p className="carbon-badge__panel-value">{grams.toFixed(2)} g CO₂e</p>
              <ul className="carbon-badge__breakdown">
                <li>
                  {pageViews} {pageViews === 1 ? t('carbon.pageViews') : t('carbon.pageViewsPlural')} ×{' '}
                  {GRAMS_PER_PAGE_VIEW}g
                </li>
              </ul>
              <p className="carbon-badge__note">{t('carbon.overviewNote')}</p>
            </div>
          )}

          {tab === 'equivalents' && (
            <div className="carbon-badge__tab-panel">
              <p className="carbon-badge__section-label">{t('carbon.equivalentsLabel')}</p>
              <ul className="carbon-badge__equivalents">
                <li>
                  <span className="carbon-badge__equivalent-value">{kmDriven.toFixed(3)} km</span>
                  <span className="carbon-badge__equivalent-label">{t('carbon.drivenByCar')}</span>
                </li>
                <li>
                  <span className="carbon-badge__equivalent-value">{phoneCharges.toFixed(2)}</span>
                  <span className="carbon-badge__equivalent-label">{t('carbon.smartphoneCharges')}</span>
                </li>
                <li>
                  <span className="carbon-badge__equivalent-value">{webSearches.toFixed(1)}</span>
                  <span className="carbon-badge__equivalent-label">{t('carbon.webSearches')}</span>
                </li>
              </ul>
              <p className="carbon-badge__note">{t('carbon.equivalentsNote')}</p>
            </div>
          )}

          {tab === 'sources' && (
            <div className="carbon-badge__tab-panel">
              <p className="carbon-badge__section-label">{t('carbon.sourcesLabel')}</p>
              <ul className="carbon-badge__sources">
                {SOURCE_BREAKDOWN.map((source) => (
                  <li key={source.key}>
                    <div className="carbon-badge__source-row">
                      <span>{t(`carbon.sources.${source.key}`)}</span>
                      <span>{(grams * source.share).toFixed(2)}g</span>
                    </div>
                    <div className="carbon-badge__source-bar">
                      <span style={{ width: `${source.share * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="carbon-badge__note">{t('carbon.sourcesNote')}</p>
            </div>
          )}

          {tab === 'trend' && (
            <div className="carbon-badge__tab-panel">
              <p className="carbon-badge__section-label">{t('carbon.sessionTrend')}</p>
              {trend.length > 1 ? (
                <div className="carbon-badge__trend-chart">
                  <Sparkline data={trend} width={208} height={54} color="#2f9e5e" />
                </div>
              ) : (
                <p className="carbon-badge__note">{t('carbon.keepBrowsing')}</p>
              )}
              <p className="carbon-badge__note">{t('carbon.trendNote')}</p>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className="carbon-badge__trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <IconLeaf />
        <span>{grams.toFixed(2)} g CO₂e</span>
      </button>
    </div>
  )
}

export default CarbonFootprintBadge

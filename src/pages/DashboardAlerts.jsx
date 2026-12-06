import { useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { buildAlerts } from '../lib/alerts.js'
import { buildFinanceAlerts } from '../lib/financeAlerts.js'
import { LIVE_INDICATOR_FILES } from '../data/dashboardFilters.js'
import { useIndicatorFile } from '../lib/climateData.js'

const GROUPS = ['warnings', 'watch', 'updates']

function AlertCard({ alert, isRead, onRead, t }) {
  const vars = { ...alert.vars, region: alert.region ? t(`criteriaForm.regions.${alert.region}`) : '' }
  return (
    <button
      type="button"
      className={`alert-card ${!isRead ? 'alert-card--unread' : ''}`}
      onClick={() => onRead(alert.id)}
    >
      <span className={`alert-card__dot alert-card__dot--${alert.tone ?? 'blue'}`} aria-hidden="true" />
      <span className="alert-card__body">
        <span className="alert-card__title">{t(`${alert.titleKey}.title`, vars)}</span>
        <span className="alert-card__text">{t(`${alert.titleKey}.text`, vars)}</span>
      </span>
      <span className="alert-card__time">{alert.year}</span>
    </button>
  )
}

// Alerts computed from the Copernicus series (see lib/alerts.js): how the
// latest year compares with the earlier years, region by region.
function DashboardAlerts() {
  const { t } = useLanguage()
  const heat = useIndicatorFile(LIVE_INDICATOR_FILES.air_temperature)
  const rain = useIndicatorFile(LIVE_INDICATOR_FILES.precipitation)
  const soil = useIndicatorFile(LIVE_INDICATOR_FILES.soil_moisture)
  const finFlood = useIndicatorFile('finance_flood')
  const finStorm = useIndicatorFile('finance_storm')
  const finFire = useIndicatorFile('finance_wildfire')
  const finHeat = useIndicatorFile('finance_heatwave')
  const [readIds, setReadIds] = useState(new Set())

  const states = [heat, rain, soil]
  const settled = states.every((s) => s.status === 'ready' || s.status === 'error')
  const anyReady = states.some((s) => s.status === 'ready')

  const result = useMemo(
    () =>
      buildAlerts({
        air_temperature: heat.status === 'ready' ? heat.data : undefined,
        precipitation: rain.status === 'ready' ? rain.data : undefined,
        soil_moisture: soil.status === 'ready' ? soil.data : undefined,
      }),
    [heat, rain, soil]
  )
  const financeAlerts = useMemo(
    () =>
      buildFinanceAlerts({
        flood: finFlood.status === 'ready' ? finFlood.data : undefined,
        storm: finStorm.status === 'ready' ? finStorm.data : undefined,
        wildfire: finFire.status === 'ready' ? finFire.data : undefined,
        heatwave: finHeat.status === 'ready' ? finHeat.data : undefined,
      }),
    [finFlood, finStorm, finFire, finHeat]
  )

  const header = (extra) => (
    <div className="dash-overview__header dash-overview__header--tight">
      <div>
        <h1>{t('dashboard.alerts.title')}</h1>
        {extra}
      </div>
    </div>
  )
  const message = (text) => (
    <div className="dash-overview">
      {header(null)}
      <div className="card map-empty">
        <p>{text}</p>
      </div>
    </div>
  )

  if (!settled) return message(t('dashboard.overview.live.loading'))
  if (!anyReady) return message(t('dashboard.overview.live.unavailable'))

  const { suspect } = result
  // Climate alerts and insurance-gap alerts, most important first.
  const alerts = [...result.alerts, ...financeAlerts].sort((x, y) => y.score - x.score)
  const real = alerts.filter((a) => a.group !== 'updates')
  const markRead = (id) => setReadIds((prev) => new Set(prev).add(id))

  return (
    <div className="dash-overview">
      {header(<p className="dash-alerts__count">{t('dashboard.alerts.count', { count: real.length })}</p>)}

      {suspect.length > 0 && (
        <div className="card map-empty">
          <p>{t('dashboard.alerts.live.suspect', { indicators: suspect.join(', ') })}</p>
        </div>
      )}

      {real.length === 0 && (
        <div className="card map-empty">
          <p>{t('dashboard.alerts.live.none')}</p>
        </div>
      )}

      {GROUPS.map((group) => {
        const items = alerts.filter((a) => a.group === group)
        if (!items.length) return null
        return (
          <section key={group} className="dash-alerts__group">
            <p className="dash-alerts__group-label">{t(`dashboard.alerts.live.groups.${group}`)}</p>
            <div className="dash-alerts__list">
              {items.map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  isRead={group === 'updates' || readIds.has(alert.id)}
                  onRead={markRead}
                  t={t}
                />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default DashboardAlerts

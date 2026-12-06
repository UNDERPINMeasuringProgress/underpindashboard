// "Insurance protection gap" alerts, computed from the financial-absorption
// files (finance_<hazard>.json, built from EM-DAT by data-pipeline/). For each
// region and hazard, all recorded events are added up and the insured share of
// the total loss is compared with simple thresholds. Alerts are not raised on
// synthetic test data.
//
// Output uses the same alert shape as lib/alerts.js so the Alerts page can mix both.

export const FINANCE_THRESHOLDS = {
  lowShareWarning: 25, // % insured below this (2+ events) = warning
  lowShareWatch: 40, // % insured below this (2+ events) = watch
  veryLowSingleEvent: 5, // a single event insured below this % = watch
  minEvents: 2,
  uninsuredWatch: 5e6, // thousand US$ (= 5 bn US$) of uninsured loss
  uninsuredWarning: 10e6, // thousand US$ (= 10 bn US$)
}

const HAZARD_LABEL = { flood: 'Flood', storm: 'Storm', wildfire: 'Wildfire', heatwave: 'Heatwave' }

function money(thousands) {
  const dollars = thousands * 1000
  if (dollars >= 1e9) return `${(dollars / 1e9).toFixed(1)} bn US$`
  return `${(dollars / 1e6).toFixed(0)} m US$`
}

export function buildFinanceAlerts(files) {
  const T = FINANCE_THRESHOLDS
  const alerts = []
  let latestYear = null
  let generated = ''

  Object.entries(files).forEach(([hazard, file]) => {
    if (!file || file.testData) return
    generated = generated > (file.generated || '') ? generated : file.generated || ''
    Object.entries(file.regions).forEach(([region, data]) => {
      const events = data.events || []
      if (!events.length) return
      const total = events.reduce((s, e) => s + e.total, 0)
      const insured = events.reduce((s, e) => s + e.insured, 0)
      if (!total) return
      const share = (100 * insured) / total
      const uninsured = total - insured
      const years = events.map((e) => e.year)
      const first = Math.min(...years)
      const last = Math.max(...years)
      latestYear = latestYear === null ? last : Math.max(latestYear, last)
      const vars = {
        hazard: HAZARD_LABEL[hazard] || hazard,
        pct: share.toFixed(1),
        n: events.length,
        from: first,
        to: last,
        period: first === last ? `${first}` : `${first}–${last}`,
        total: money(total),
        uninsured: money(uninsured),
      }

      if (events.length >= T.minEvents && share < T.lowShareWatch) {
        const warning = share < T.lowShareWarning
        alerts.push({
          id: `fin-low-${hazard}-${region}`, group: warning ? 'warnings' : 'watch', tone: warning ? 'orange' : 'amber',
          score: (warning ? 60 : 30) + (T.lowShareWatch - share) / 2 + events.length, region, year: last,
          titleKey: 'dashboard.alerts.live.finLow', vars,
        })
      } else if (events.length === 1 && share < T.veryLowSingleEvent) {
        alerts.push({
          id: `fin-low1-${hazard}-${region}`, group: 'watch', tone: 'amber', score: 25, region, year: last,
          titleKey: 'dashboard.alerts.live.finLowOne', vars,
        })
      }

      if (uninsured >= T.uninsuredWatch) {
        const warning = uninsured >= T.uninsuredWarning
        alerts.push({
          id: `fin-gap-${hazard}-${region}`, group: warning ? 'warnings' : 'watch', tone: warning ? 'orange' : 'amber',
          score: (warning ? 65 : 32) + uninsured / 1e6, region, year: last,
          titleKey: 'dashboard.alerts.live.finGap', vars,
        })
      }
    })
  })

  if (latestYear !== null) {
    alerts.push({
      id: 'fin-data-updated', group: 'updates', tone: 'purple', score: 0, region: null, year: latestYear,
      titleKey: 'dashboard.alerts.live.finUpdated', vars: { year: latestYear, date: generated },
    })
  }
  return alerts
}

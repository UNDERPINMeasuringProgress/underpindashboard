import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { IconSun, IconDroplet, IconSprout, IconShieldCheck } from '../components/icons.jsx'
import { regionSeries, useIndicatorFile } from '../lib/climateData.js'

// Public home content: one box per indicator. All fixed text comes from the
// translation files (indicatorsPage.*); the sentences about the data are built
// from the data files themselves, with numbers filled into translated templates.

const INDICATORS = [
  { key: 'air_temperature', kind: 'climate', files: [{ file: 'heat_temperature' }] },
  { key: 'precipitation', kind: 'climate', files: [{ file: 'drought_precipitation' }] },
  { key: 'soil_moisture', kind: 'climate', files: [{ file: 'drought_soil_moisture' }] },
  {
    key: 'financial_absorption',
    kind: 'finance',
    files: [
      { file: 'finance_flood', hazard: 'flood' },
      { file: 'finance_storm', hazard: 'storm' },
      { file: 'finance_wildfire', hazard: 'wildfire' },
      { file: 'finance_heatwave', hazard: 'heatwave' },
    ],
  },
]

const ICONS = {
  air_temperature: IconSun,
  precipitation: IconDroplet,
  soil_moisture: IconSprout,
  financial_absorption: IconShieldCheck,
}

const num = (v, d = 1) => (typeof v === 'number' ? v.toFixed(d) : '–')

// Facts about a climate file: spread between regions and direction of change.
function climateText(file, name, regionName, t) {
  const decimals = file.decimals ?? 1
  const latest = []
  const trends = []
  Object.entries(file.regions).forEach(([key, region]) => {
    const values = regionSeries(region, 'annual') || []
    let last = -1
    values.forEach((v, i) => typeof v === 'number' && (last = i))
    if (last >= 0) latest.push({ key, value: values[last] })
    if (typeof region.trendPerDecade === 'number') trends.push(region.trendPerDecade)
  })
  if (!latest.length) return ''
  latest.sort((a, b) => a.value - b.value)
  const lo = latest[0]
  const hi = latest[latest.length - 1]
  const withUnit = (v) => `${num(v, decimals)} ${file.unit}`
  let text = t('indicatorsPage.gen.climate1', {
    n: latest.length,
    from: file.years[0],
    to: file.years[file.years.length - 1],
    name,
    lo: withUnit(lo.value),
    loRegion: regionName(lo.key),
    hi: withUnit(hi.value),
    hiRegion: regionName(hi.key),
  })
  if (trends.length) {
    text +=
      ' ' +
      t('indicatorsPage.gen.climate2', {
        up: trends.filter((x) => x > 0).length,
        total: trends.length,
        min: num(Math.min(...trends), decimals),
        max: withUnit(Math.max(...trends)),
      })
  }
  return text
}

// Facts about the finance files: how many regions and events have both losses.
function financeText(files, t) {
  const parts = []
  files.forEach(({ hazard, file }) => {
    if (!file) return
    const hazardName = t(`indicatorsPage.gen.hazards.${hazard}`)
    const regionsWith = Object.values(file.regions).filter((r) => (r.annual || []).some((v) => typeof v === 'number')).length
    const seen = new Map()
    Object.values(file.regions).forEach((r) => (r.events || []).forEach((e) => seen.set(e.id, e)))
    const events = [...seen.values()]
    const total = events.reduce((s, e) => s + (e.total || 0), 0)
    const insured = events.reduce((s, e) => s + (e.insured || 0), 0)
    if (!events.length) {
      parts.push(t('indicatorsPage.gen.financeNone', { hazard: hazardName }))
      return
    }
    parts.push(
      t('indicatorsPage.gen.financeItem', {
        hazard: hazardName,
        n: events.length,
        r: regionsWith,
        pct: total ? ((insured / total) * 100).toFixed(0) : '–',
      })
    )
  })
  if (!parts.length) return ''
  const joined =
    parts.length === 1
      ? parts[0]
      : `${parts.slice(0, -1).join('; ')} ${t('indicatorsPage.gen.and')} ${parts[parts.length - 1]}`
  return t('indicatorsPage.gen.finance1', { list: joined })
}

function useFiles(specs) {
  // Hooks must run in a fixed order: the spec lists are constants.
  const a = useIndicatorFile(specs[0]?.file || null)
  const b = useIndicatorFile(specs[1]?.file || null)
  const c = useIndicatorFile(specs[2]?.file || null)
  const d = useIndicatorFile(specs[3]?.file || null)
  return [a, b, c, d].slice(0, specs.length)
}

function IndicatorBox({ item, highlighted }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const states = useFiles(item.files)

  const name = t(`criteriaForm.indicators.${item.key}`)
  const box = (field) => t(`indicatorsPage.box.${item.key}.${field}`)
  const tags = box('tags')
  const ready = states.every((s) => s.status === 'ready')
  let observed = ''
  if (ready) {
    observed =
      item.kind === 'climate'
        ? climateText(states[0].data, name.toLowerCase(), (k) => t(`criteriaForm.regions.${k}`), t)
        : financeText(item.files.map((spec, i) => ({ hazard: spec.hazard, file: states[i].data })), t)
  }
  const testData = ready && states.some((s) => s.data.testData)
  const Icon = ICONS[item.key]

  return (
    <article className={`ind-card${open ? ' ind-card--open' : ''}${highlighted ? ' ind-card--highlight' : ''}`}>
      <button type="button" className="ind-card__top" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="card-icon card-icon--lg">{Icon ? <Icon width="26" height="26" /> : null}</span>
        <span className="ind-card__title">
          <h3>{name}</h3>
          <span className="ind-card__tags">
            {Array.isArray(tags) && tags.map((tag) => <span key={tag}>{tag}</span>)}
          </span>
        </span>
        <span className="ind-card__toggle" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="ind-card__body">
          <h4>{t('indicatorsPage.labels.measures')}</h4>
          <p>{box('measures')}</p>

          <h4>{t('indicatorsPage.labels.shows')}</h4>
          <p>
            {ready ? observed : t('indicatorsPage.labels.loading')}
            {testData ? ` ${t('indicatorsPage.labels.testData')}` : ''}
          </p>

          <h4>{t('indicatorsPage.labels.read')}</h4>
          <p>{box('how')}</p>

          <h4>{t('indicatorsPage.labels.source')}</h4>
          <p>{box('source')}</p>

          <h4>{t('indicatorsPage.labels.limits')}</h4>
          <p>{box('limits')}</p>
        </div>
      )}
    </article>
  )
}

// `highlight`: optional Set of indicator keys to colour (those of the region
// selected on the map).
function IndicatorsPage({ highlight }) {
  return (
    <div className="ind-list">
      {INDICATORS.map((item) => (
        <IndicatorBox key={item.key} item={item} highlighted={Boolean(highlight?.has(item.key))} />
      ))}
    </div>
  )
}

export default IndicatorsPage

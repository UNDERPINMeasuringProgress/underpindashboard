import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { IconSun, IconDroplet, IconSprout, IconShieldCheck } from '../components/icons.jsx'
import { INDICATOR_DATASETS } from '../data/indicatorDatasets.js'
import { regionSeries, useIndicatorFile } from '../lib/climateData.js'

// Public home content: one box per indicator, written as short text with an
// interpretation. Everything is generated from indicatorDatasets.js (metadata)
// and from the data files themselves, so the text never drifts from the data.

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

const HOW_TO_READ = {
  air_temperature:
    'Rising annual and summer means indicate a growing heat hazard for health, energy demand and agriculture. The values are regional averages, so peaks in cities and valleys are higher than shown.',
  precipitation:
    'Lower yearly totals and more dry years point to drought pressure, while very wet years point to flood hazard. Read it together with soil moisture, because the same rainfall has different effects depending on the soil.',
  soil_moisture:
    'This is the share of the top soil layer filled with water. A persistent decline signals agricultural and ecological drought even when rainfall totals look normal.',
  financial_absorption:
    'A high share means most of the losses of a disaster were insured, so recovery is financed. A low share reveals a protection gap: the cost falls on households, businesses and public budgets.',
}

const num = (v, d = 1) => (typeof v === 'number' ? v.toFixed(d) : '–')
const list = (items) => (items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`)

// Facts about a climate file: spread between regions and direction of change.
function climateText(file, name, regionName) {
  const decimals = file.decimals ?? 1
  const latest = []
  const trends = []
  Object.entries(file.regions).forEach(([key, region]) => {
    const values = regionSeries(region, 'annual') || []
    let last = -1
    values.forEach((v, i) => typeof v === 'number' && (last = i))
    if (last >= 0) latest.push({ key, year: file.years[last], value: values[last] })
    if (typeof region.trendPerDecade === 'number') trends.push({ key, value: region.trendPerDecade })
  })
  if (!latest.length) return ''
  latest.sort((a, b) => a.value - b.value)
  const lo = latest[0]
  const hi = latest[latest.length - 1]
  const up = trends.filter((x) => x.value > 0).length
  const tMin = Math.min(...trends.map((x) => x.value))
  const tMax = Math.max(...trends.map((x) => x.value))
  return (
    `${latest.length} regions are covered from ${file.years[0]} to ${file.years[file.years.length - 1]}. ` +
    `In the latest year, ${name} ranges from ${num(lo.value, decimals)} ${file.unit} in ${regionName(lo.key)} to ${num(hi.value, decimals)} ${file.unit} in ${regionName(hi.key)}. ` +
    (trends.length
      ? `The trend is positive in ${up} of ${trends.length} regions, between ${num(tMin, decimals)} and ${num(tMax, decimals)} ${file.unit} per decade.`
      : '')
  )
}

// Facts about the finance files: how many regions and events have both losses.
function financeText(files) {
  const parts = []
  files.forEach(({ hazard, file }) => {
    if (!file) return
    const regionsWith = Object.values(file.regions).filter((r) => (r.annual || []).some((v) => typeof v === 'number')).length
    const seen = new Map()
    Object.values(file.regions).forEach((r) => (r.events || []).forEach((e) => seen.set(e.id, e)))
    const events = [...seen.values()]
    const total = events.reduce((s, e) => s + (e.total || 0), 0)
    const insured = events.reduce((s, e) => s + (e.insured || 0), 0)
    if (!events.length) {
      parts.push(`${hazard}: no event with both losses in the pilot regions`)
      return
    }
    parts.push(`${hazard}: ${events.length} event${events.length > 1 ? 's' : ''} in ${regionsWith} region${regionsWith > 1 ? 's' : ''}, insured share ${total ? ((insured / total) * 100).toFixed(0) : '–'}%`)
  })
  return parts.length
    ? `Events reporting both insured and total losses are rare, so most region-years are empty. Pooled over all events, ${list(parts)}.`
    : ''
}

function useFiles(specs) {
  // Hooks must run in a fixed order: the spec lists are constants.
  const a = useIndicatorFile(specs[0]?.file || null)
  const b = useIndicatorFile(specs[1]?.file || null)
  const c = useIndicatorFile(specs[2]?.file || null)
  const d = useIndicatorFile(specs[3]?.file || null)
  return [a, b, c, d].slice(0, specs.length)
}

function IndicatorBox({ item }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const meta = INDICATOR_DATASETS[item.key]
  const states = useFiles(item.files)
  if (!meta) return null

  const name = t(`criteriaForm.indicators.${item.key}`)
  const ready = states.every((s) => s.status === 'ready')
  let observed = ''
  if (ready) {
    observed =
      item.kind === 'climate'
        ? climateText(states[0].data, name.toLowerCase(), (k) => t(`criteriaForm.regions.${k}`))
        : financeText(item.files.map((spec, i) => ({ hazard: spec.hazard, file: states[i].data })))
  }
  const testData = ready && states.some((s) => s.data.testData)
  const { info, quality, mapping } = meta

  return (
    <article className={`ind-card${open ? ' ind-card--open' : ''}`}>
      <button type="button" className="ind-card__top" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="card-icon card-icon--lg">{(() => { const Icon = ICONS[item.key]; return Icon ? <Icon width="26" height="26" /> : null })()}</span>
        <span className="ind-card__title">
          <h3>{name}</h3>
          <span className="ind-card__tags">
            <span>{mapping.indicatorType}</span>
            <span>{mapping.hazard}</span>
            <span>{mapping.unit}</span>
          </span>
        </span>
        <span className="ind-card__toggle" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="ind-card__body">
          <h4>What it measures</h4>
          <p>
            {info.description} {mapping.calculationMethod ? `Calculation: ${mapping.calculationMethod}.` : ''}
          </p>

          <h4>What the data shows</h4>
          <p>{ready ? observed : 'Loading…'}{testData ? ' (test data)' : ''}</p>

          <h4>How to read it</h4>
          <p>{HOW_TO_READ[item.key]}</p>

          <h4>Where it comes from</h4>
          <p>
            {info.datasetName}, provided by {info.provider}. Spatial scale: {info.spatialResolution}; {info.spatialCoverage}. Time coverage: {info.temporalCoverage}. Updated: {info.updateFrequency}. Licence: {info.license}. Access: {info.accessLevel}.
            {info.doi && /^10\./.test(info.doi) ? ` DOI ${info.doi}.` : ''}
          </p>

          <h4>Limits to keep in mind</h4>
          <p>
            {quality.accuracy}. {quality.completeness}. {quality.consistency && quality.consistency.length > 12 ? `${quality.consistency}. ` : ''}
            {quality.confidenceLevel ? `Confidence: ${quality.confidenceLevel}.` : ''}
          </p>
        </div>
      )}
    </article>
  )
}

function IndicatorsPage() {
  return (
    <div className="ind-list">
      {INDICATORS.map((item) => (
        <IndicatorBox key={item.key} item={item} />
      ))}
    </div>
  )
}

export default IndicatorsPage

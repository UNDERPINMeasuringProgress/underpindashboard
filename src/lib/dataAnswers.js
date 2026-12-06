// Answers questions about the Copernicus data in public/data, without any AI
// service. Every number in an answer is read straight from the JSON files, so
// the chat cannot invent values. It understands questions about: the latest or
// a given year's value for a region, rankings across regions, comparisons,
// trends and alerts. Anything else returns null so the caller can fall back.
//
// answerQuestion(question, files) -> { text, grounded } | null
//   files: { air_temperature, precipitation, soil_moisture } (parsed JSON,
//   any of them may be missing)

import { buildAlerts } from './alerts.js'
import { TRANSLATIONS } from '../i18n/translations.js'

const EN = TRANSLATIONS.EN
const regionName = (key) => EN.criteriaForm.regions[key] || key
const shortName = (key) => regionName(key).split(',')[0]

const REGION_WORDS = {
  normandy: ['normandy', 'normandie'],
  basque_country: ['basque'],
  veneto: ['veneto', 'venice'],
  bavaria: ['bavaria', 'bayern'],
  kosice: ['kosice', 'košice'],
  cluj: ['cluj'],
  attica: ['attica', 'athens'],
  zeeland: ['zeeland'],
  wallonia: ['wallonia', 'wallonie'],
  andalusia: ['andalusia', 'andalucia', 'andalucía'],
  thessaly: ['thessaly', 'thessalia'],
  alentejo: ['alentejo'],
}

const INDICATORS = {
  air_temperature: { label: '2m temperature', high: 'Warmest', low: 'Coolest' },
  precipitation: { label: 'Total precipitation', high: 'Wettest', low: 'Driest' },
  soil_moisture: { label: 'Volumetric soil water layer 1', high: 'Wettest soil', low: 'Driest soil' },
}

function detectIndicator(q) {
  if (/soil|moisture/.test(q)) return 'soil_moisture'
  if (/temperature|\bhot|heat|warm|cold|cool|celsius|°c/.test(q)) return 'air_temperature'
  if (/rain|precip|\bwet|\bdry|dri(er|est)|drought|snow/.test(q)) return 'precipitation'
  return null
}

function detectRegions(q) {
  return Object.keys(REGION_WORDS).filter((key) => REGION_WORDS[key].some((w) => q.includes(w)))
}

const seriesOf = (region, field) => region?.[field] ?? region?.[{ annual: 'annualMean', summer: 'summerMean' }[field]]

function valueAt(file, regionKey, field, year) {
  const v = seriesOf(file.regions[regionKey], field)?.[file.years.indexOf(year)]
  return typeof v === 'number' ? v : null
}

function lastYearWithData(file) {
  for (let i = file.years.length - 1; i >= 0; i -= 1) {
    if (Object.values(file.regions).some((r) => typeof seriesOf(r, 'annual')?.[i] === 'number')) return file.years[i]
  }
  return null
}

const fmt = (file, v) => `${v.toFixed(file.decimals ?? 1)} ${file.unit}`
const signed = (v, d) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(d)}`
const fieldName = (field) => (field === 'summer' ? 'June–August mean' : 'annual value')

function fillTemplate(text, vars) {
  return text.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`))
}

function answerAlerts(files, regions) {
  const { alerts } = buildAlerts(files)
  const live = alerts.filter((a) => a.group !== 'updates' && (!regions.length || regions.includes(a.region)))
  if (!live.length) {
    return regions.length
      ? `No unusual conditions are flagged for ${regions.map(shortName).join(' and ')} in the latest year of data.`
      : 'No unusual conditions are flagged in the latest year of data.'
  }
  const lines = live.slice(0, 5).map((a) => {
    const key = a.titleKey.split('.').pop()
    const entry = EN.dashboard.alerts.live[key]
    const vars = { ...a.vars, region: shortName(a.region) }
    return `${fillTemplate(entry.title, vars)}: ${fillTemplate(entry.text, vars)}`
  })
  const more = live.length > 5 ? ` (${live.length - 5} more on the Alerts page)` : ''
  return `${live.length} alert${live.length > 1 ? 's' : ''} in the latest data. ${lines.join(' ')}${more}`
}

// ---- Disaster losses and insurance (finance_<hazard>.json, from EM-DAT) ----
const FINANCE_HAZARDS = {
  flood: { file: 'finance_flood', label: 'floods', words: /flood/ },
  storm: { file: 'finance_storm', label: 'storms', words: /storm|wind/ },
  wildfire: { file: 'finance_wildfire', label: 'wildfires', words: /fire/ },
  heatwave: { file: 'finance_heatwave', label: 'heatwaves', words: /heat/ },
}

const money = (thousands) => {
  const dollars = thousands * 1000
  return dollars >= 1e9 ? `${(dollars / 1e9).toFixed(1)} bn US$` : `${(dollars / 1e6).toFixed(0)} m US$`
}

function sumEvents(events) {
  const total = events.reduce((s, e) => s + e.total, 0)
  const insured = events.reduce((s, e) => s + e.insured, 0)
  return { total, insured, n: events.length, share: total ? (100 * insured) / total : null }
}

function answerCountries(q, files) {
  const file = files.finance_countries
  if (!file) return null
  const chosen = Object.entries(FINANCE_HAZARDS).filter(([, h]) => h.words.test(q))
  const hazards = chosen.length ? chosen : [['flood', FINANCE_HAZARDS.flood]]
  const parts = hazards.map(([key, hazard]) => {
    const rows = Object.entries(file.hazards[key] || {})
      .map(([name, entry]) => ({ name, ...sumEvents(entry.events) }))
      .filter((r) => r.n >= 3)
      .sort((a, b) => a.share - b.share)
    if (rows.length < 2) return null
    const low = rows[0]
    const high = rows[rows.length - 1]
    const biggest = [...rows].sort((a, b) => b.total - a.total)[0]
    return `${hazard.label[0].toUpperCase()}${hazard.label.slice(1)} (countries with 3+ events): lowest insured share ${low.name} ${low.share.toFixed(1)}% (${low.n} events); highest ${high.name} ${high.share.toFixed(1)}% (${high.n} events); largest losses ${biggest.name} (${money(biggest.total)}).`
  })
  const text = parts.filter(Boolean).join(' ')
  return text ? { text: `${text} Source: EM-DAT.`, grounded: true } : null
}

function answerFinance(q, files, regions) {
  if (!regions.length && /countr/.test(q)) {
    const byCountry = answerCountries(q, files)
    if (byCountry) return byCountry
  }
  const chosen = Object.entries(FINANCE_HAZARDS).filter(([, h]) => h.words.test(q))
  const hazards = chosen.length ? chosen : Object.entries(FINANCE_HAZARDS)
  const parts = []

  hazards.forEach(([, hazard]) => {
    const file = files[hazard.file]
    if (!file) return
    if (regions.length) {
      regions.forEach((key) => {
        const events = file.regions[key]?.events || []
        if (!events.length) return
        const s = sumEvents(events)
        const years = events.map((e) => e.year)
        const span = Math.min(...years) === Math.max(...years) ? `${years[0]}` : `${Math.min(...years)}–${Math.max(...years)}`
        parts.push(
          `${shortName(key)}, ${hazard.label}: ${s.share.toFixed(1)}% of ${money(s.total)} in losses was insured (${s.n} event${s.n > 1 ? 's' : ''}, ${span}).`
        )
      })
    } else {
      // All regions: each event counted once, then the regions with the lowest/highest insured share.
      const seen = new Set()
      const all = []
      Object.values(file.regions).forEach((r) =>
        (r.events || []).forEach((e) => {
          const id = e.id || `${e.year}-${e.total}`
          if (!seen.has(id)) {
            seen.add(id)
            all.push(e)
          }
        })
      )
      if (!all.length) return
      const s = sumEvents(all)
      const byRegion = Object.entries(file.regions)
        .map(([key, r]) => ({ key, ...sumEvents(r.events || []) }))
        .filter((r) => r.n >= 2)
        .sort((a, b) => a.share - b.share)
      let extra = ''
      if (byRegion.length >= 2) {
        const low = byRegion[0]
        const high = byRegion[byRegion.length - 1]
        extra = ` Lowest insured share: ${shortName(low.key)} ${low.share.toFixed(1)}%; highest: ${shortName(high.key)} ${high.share.toFixed(1)}% (regions with 2+ events).`
      }
      parts.push(`${hazard.label[0].toUpperCase()}${hazard.label.slice(1)}: ${s.share.toFixed(1)}% of ${money(s.total)} in losses was insured (${s.n} event${s.n > 1 ? 's' : ''}).${extra}`)
    }
  })

  if (!parts.length) {
    return { text: 'I have no disaster loss records with both insured and total losses for that region and hazard.', grounded: true }
  }
  return {
    text: `${parts.join(' ')} Source: EM-DAT; only events reporting both insured and total damage are used, so figures rest on few events.`,
    grounded: true,
  }
}

export function answerQuestion(question, files) {
  const q = question.toLowerCase()
  const regions = detectRegions(q)
  const yearMatch = q.match(/\b(19|20)\d{2}\b/)
  const wantsSummer = /summer/.test(q)

  if (/\b(alert|warning|unusual|anomal)/.test(q)) {
    return { text: answerAlerts(files, regions), grounded: true }
  }

  if (/insur|financial|absorption|protection gap|economic loss|damage|losses|uninsured/.test(q)) {
    return answerFinance(q, files, regions)
  }

  if (/which regions|list.*regions|what regions|how many regions/.test(q)) {
    return {
      text: `The dashboard covers 12 regions: ${Object.keys(REGION_WORDS).map(shortName).join(', ')}.`,
      grounded: true,
    }
  }

  const indicator = detectIndicator(q) || (regions.length ? 'air_temperature' : null)
  if (!indicator) return null
  const file = files[indicator]
  const meta = INDICATORS[indicator]
  if (!file) return { text: `The ${meta.label} data is not loaded yet.`, grounded: true }

  const lastYear = lastYearWithData(file)
  const year = yearMatch ? Number(yearMatch[0]) : lastYear
  if (!file.years.includes(year)) {
    return {
      text: `I only have ${meta.label} data for ${file.years[0]}–${lastYear}, so I can't answer for ${year}.`,
      grounded: true,
    }
  }
  const field = wantsSummer ? 'summer' : 'annual'
  const regionKeys = Object.keys(file.regions)
  const heading = `${meta.label}, ${fieldName(field)}, ${year}`

  const suspectRain = indicator === 'precipitation' && buildAlerts(files).suspect.includes('precipitation')
  const caution =
    ' Note: the latest rainfall values look unusually low in almost every region, so treat them with caution while the data is being checked.'
  const note = suspectRain && year === lastYear ? caution : ''
  const trendNote = suspectRain ? caution : ''

  const wantsTrend = /trend|increas|decreas|warming|drying|per decade|getting/.test(q)
  const goesLow = /cold|cool|dri(er|est)|\bdry\b|lowest|least|minimum/.test(q)

  // Trends
  if (wantsTrend) {
    if (regions.length === 1) {
      const trend = file.regions[regions[0]]?.trendPerDecade
      if (typeof trend !== 'number') return { text: `No trend is available for ${shortName(regions[0])}.`, grounded: true }
      return {
        text: `${shortName(regions[0])}: ${meta.label} changes by ${signed(trend, (file.decimals ?? 1) + 1)} ${file.unit} per decade (${file.years[0]}–${lastYear}).${trendNote}`,
        grounded: true,
      }
    }
    const ranked = regionKeys
      .filter((k) => typeof file.regions[k].trendPerDecade === 'number')
      .sort((a, b) => file.regions[b].trendPerDecade - file.regions[a].trendPerDecade)
    const top = (goesLow ? [...ranked].reverse() : ranked).slice(0, 3)
    return {
      text: `${meta.label}, trend per decade (${file.years[0]}–${lastYear}). ${goesLow ? 'Smallest' : 'Largest'}: ${top
        .map((k) => `${shortName(k)} ${signed(file.regions[k].trendPerDecade, (file.decimals ?? 1) + 1)} ${file.unit}`)
        .join('; ')}.${trendNote}`,
      grounded: true,
    }
  }

  // Several regions: side-by-side
  if (regions.length >= 2) {
    const rows = regions
      .filter((k) => file.regions[k])
      .map((k) => ({ k, v: valueAt(file, k, field, year) }))
      .filter((r) => r.v !== null)
    if (rows.length < 2) return { text: `I don't have ${meta.label} values for those regions in ${year}.`, grounded: true }
    rows.sort((a, b) => b.v - a.v)
    return {
      text: `${heading}: ${rows.map((r) => `${shortName(r.k)} ${fmt(file, r.v)}`).join('; ')}. Difference: ${fmt(
        file,
        rows[0].v - rows[rows.length - 1].v
      )}.${note}`,
      grounded: true,
    }
  }

  // One region: value, change vs average, record year
  if (regions.length === 1) {
    const key = regions[0]
    const values = file.years
      .map((y) => ({ y, v: valueAt(file, key, field, y) }))
      .filter((p) => p.v !== null)
    const current = values.find((p) => p.y === year)
    if (!current) return { text: `I don't have ${meta.label} for ${shortName(key)} in ${year}.`, grounded: true }
    const earlier = values.filter((p) => p.y < year)
    let extra = ''
    if (earlier.length >= 3) {
      const baseline = earlier.reduce((s, p) => s + p.v, 0) / earlier.length
      const diff = current.v - baseline
      const asPct = indicator !== 'air_temperature'
      extra += ` That is ${
        asPct ? `${signed((diff / baseline) * 100, 0)}%` : `${signed(diff, file.decimals ?? 1)} ${file.unit}`
      } compared with the ${earlier[0].y}–${earlier[earlier.length - 1].y} average.`
    }
    const best = values.reduce((a, p) => (p.v > a.v ? p : a), values[0])
    const worst = values.reduce((a, p) => (p.v < a.v ? p : a), values[0])
    extra += ` Highest year: ${best.y} (${fmt(file, best.v)}); lowest: ${worst.y} (${fmt(file, worst.v)}).`
    return { text: `${shortName(key)}, ${heading}: ${fmt(file, current.v)}.${extra}${note}`, grounded: true }
  }

  // No region: ranking across all regions
  const rows = regionKeys
    .map((k) => ({ k, v: valueAt(file, k, field, year) }))
    .filter((r) => r.v !== null)
    .sort((a, b) => (goesLow ? a.v - b.v : b.v - a.v))
  if (!rows.length) return { text: `I don't have ${meta.label} values for ${year}.`, grounded: true }
  const label = goesLow ? meta.low : meta.high
  return {
    text: `${heading}. ${label} regions: ${rows
      .slice(0, 3)
      .map((r, i) => `${i + 1}. ${shortName(r.k)} ${fmt(file, r.v)}`)
      .join('; ')}.${note}`,
    grounded: true,
  }
}

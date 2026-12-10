import { useCallback, useMemo } from 'react'
import RegionMap from './RegionMap.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { REGION_HAZARDS, indicatorsFor, liveFileFor } from '../data/dashboardFilters.js'
import { regionSeries, useIndicatorFile } from '../lib/climateData.js'

// Interactive map of the public home page: the 12 pilot regions. Clicking a
// region opens a popup listing its hazards, the indicator(s) of each hazard and
// the latest value of each, and tells the page which region is selected so the
// indicator list below can highlight the matching indicators.

const FILL = '#7c72e8'

// Latest non-empty annual value of a region in a data file.
function latestValue(file, regionKey) {
  const values = regionSeries(file?.regions?.[regionKey], 'annual') || []
  for (let i = values.length - 1; i >= 0; i -= 1) {
    if (typeof values[i] === 'number') return { value: values[i], year: file.years[i] }
  }
  return null
}

function HomeRegionMap({ onSelectRegion }) {
  const { t } = useLanguage()
  const boundaries = useIndicatorFile('region_boundaries')
  const heat = useIndicatorFile('heat_temperature')
  const rain = useIndicatorFile('drought_precipitation')
  const soil = useIndicatorFile('drought_soil_moisture')
  const flood = useIndicatorFile('finance_flood')
  const storm = useIndicatorFile('finance_storm')
  const fire = useIndicatorFile('finance_wildfire')
  const heatLoss = useIndicatorFile('finance_heatwave')

  const files = useMemo(
    () => ({
      heat_temperature: heat.data,
      drought_precipitation: rain.data,
      drought_soil_moisture: soil.data,
      finance_flood: flood.data,
      finance_storm: storm.data,
      finance_wildfire: fire.data,
      finance_heatwave: heatLoss.data,
    }),
    [heat.data, rain.data, soil.data, flood.data, storm.data, fire.data, heatLoss.data]
  )

  const colorFor = useCallback(() => FILL, [])
  const tooltipFor = useCallback((key) => t(`criteriaForm.regions.${key}`), [t])

  const popupFor = useCallback(
    (key) => {
      const hazards = REGION_HAZARDS[key] || []
      const blocks = hazards
        .map((hazard) => {
          const rows = indicatorsFor(hazard, key)
            .map((indicator) => {
              const file = files[liveFileFor(indicator, hazard)]
              const last = file ? latestValue(file, key) : null
              const decimals = file?.decimals ?? 1
              const value = last
                ? `<b>${last.value.toFixed(decimals)} ${file.unit}</b> <span>(${last.year})</span>`
                : `<span>${t('indicatorsPage.map.noValue')}</span>`
              return `<li><em>${t(`criteriaForm.indicators.${indicator}`)}</em><br/>${value}</li>`
            })
            .join('')
          return `<div class="region-popup__hazard"><h4>${t(`criteriaForm.hazards.${hazard}`)}</h4><ul>${rows}</ul></div>`
        })
        .join('')
      return `<div class="region-popup"><h3>${t(`criteriaForm.regions.${key}`)}</h3>${blocks}<p class="region-popup__note">${t('indicatorsPage.map.popupNote')}</p></div>`
    },
    [files, t]
  )

  if (boundaries.status === 'loading') return <p className="live-note">{t('indicatorsPage.labels.loading')}</p>
  if (boundaries.status !== 'ready') return null

  return (
    <div className="map-container map-container--home">
      <RegionMap
        geojson={boundaries.data}
        colorFor={colorFor}
        tooltipFor={tooltipFor}
        selectedRegion={null}
        popupFor={popupFor}
        onRegionClick={onSelectRegion}
      />
    </div>
  )
}

export default HomeRegionMap

import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// Mock option lists. Swap these for API-driven data once the backend is
// ready. Each option's `value` is a stable key (not the display text) so
// switching languages doesn't change what's actually stored as the
// selected criteria — only its translated label.
const SECTOR_KEYS = ['water_management', 'agriculture', 'energy', 'transport', 'health', 'urban_development']
const HAZARD_KEYS = ['flooding', 'drought', 'heatwave', 'wildfire', 'storm', 'landslide']
const INDICATOR_KEYS = [
  'population_protected',
  'infrastructure_resilience',
  'economic_losses_avoided',
  'water_availability',
  'early_warning',
]
const TIME_RANGE_KEYS = ['last_5_years', 'last_10_years', 'range_2015_2020', 'range_2020_2025', 'custom_range']
const REGION_KEYS = ['all_regions', 'north_africa', 'sub_saharan_africa', 'middle_east', 'europe', 'asia', 'americas']

const FIELDS = [
  { key: 'sector', translationGroup: 'sectors', optionKeys: SECTOR_KEYS },
  { key: 'hazard', translationGroup: 'hazards', optionKeys: HAZARD_KEYS },
  { key: 'indicator', translationGroup: 'indicators', optionKeys: INDICATOR_KEYS },
  { key: 'timeRange', translationGroup: 'timeRanges', optionKeys: TIME_RANGE_KEYS },
  { key: 'region', translationGroup: 'regions', optionKeys: REGION_KEYS },
]

const DEFAULT_VALUES = {
  sector: SECTOR_KEYS[0],
  hazard: HAZARD_KEYS[0],
  indicator: INDICATOR_KEYS[0],
  timeRange: TIME_RANGE_KEYS[3],
  region: REGION_KEYS[0],
}

function Field({ label, translationGroup, optionKeys, value, onChange, t }) {
  return (
    <label className="criteria-field">
      <span className="criteria-field__label">{label}</span>
      <div className="criteria-field__control">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {optionKeys.map((optionKey) => (
            <option key={optionKey} value={optionKey}>
              {t(`criteriaForm.${translationGroup}.${optionKey}`)}
            </option>
          ))}
        </select>
        <svg
          className="criteria-field__chevron"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </label>
  )
}

function CriteriaForm({ onSubmit }) {
  const { t } = useLanguage()
  const [values, setValues] = useState(DEFAULT_VALUES)

  const handleChange = (key) => (value) => {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend yet — hand the selected criteria up to the app so it can
    // switch to the results screen. Swap this for a real API call later.
    onSubmit?.(values)
  }

  return (
    <form className="criteria-card" onSubmit={handleSubmit}>
      <h2 className="criteria-card__title">{t('criteriaForm.heading')}</h2>

      <div className="criteria-card__grid">
        {FIELDS.map((field) => (
          <Field
            key={field.key}
            label={t(`criteriaForm.fieldLabels.${field.key}`)}
            translationGroup={field.translationGroup}
            optionKeys={field.optionKeys}
            value={values[field.key]}
            onChange={handleChange(field.key)}
            t={t}
          />
        ))}
      </div>

      <div className="criteria-card__footer">
        <button type="submit" className="btn btn--primary">
          {t('criteriaForm.submit')}
        </button>
      </div>
    </form>
  )
}

export default CriteriaForm

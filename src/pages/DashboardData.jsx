import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useDashboardFilters } from '../context/DashboardFilterContext.jsx'
import { INDICATOR_DATASETS } from '../data/indicatorDatasets.js'

// Field labels are generic and reused for whichever indicator is selected;
// the actual values come from INDICATOR_DATASETS, keyed by the indicator
// applied on the Overview filter bar, instead of always describing the
// same fixed flooding dataset.
function DataTable({ title, columns, rows, t }) {
  return (
    <div className="card data-card">
      <h2 className="data-card__title">{title}</h2>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{columns[0]}</th>
              <th>{columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([labelKey, value]) => (
              <tr key={labelKey}>
                <td>{t(`dashboard.data.fields.${labelKey}`)}</td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function DashboardData() {
  const { t } = useLanguage()
  const { appliedFilters } = useDashboardFilters()

  if (!appliedFilters) {
    return (
      <div className="dash-overview">
        <div className="dash-overview__header">
          <h1>{t('dashboard.data.title')}</h1>
        </div>
        <div className="card map-empty">
          <p>{t('dashboard.overview.emptyState')}</p>
        </div>
      </div>
    )
  }

  const dataset = INDICATOR_DATASETS[appliedFilters.indicator]
  const infoRows = Object.entries(dataset.info)
  const qualityRows = Object.entries(dataset.quality)
  const mappingRows = Object.entries(dataset.mapping)

  return (
    <div className="dash-overview">
      <div className="dash-overview__header">
        <h1>{t('dashboard.data.title')}</h1>
      </div>

      <DataTable
        title={t('dashboard.data.datasetInformation')}
        columns={[t('dashboard.data.fields.field'), t('dashboard.data.fields.value')]}
        rows={infoRows}
        t={t}
      />
      <DataTable
        title={t('dashboard.data.dataQuality')}
        columns={[t('dashboard.data.fields.qualityMetric'), t('dashboard.data.fields.value')]}
        rows={qualityRows}
        t={t}
      />
      <DataTable
        title={t('dashboard.data.indicatorMapping')}
        columns={[t('dashboard.data.fields.metadata'), t('dashboard.data.fields.value')]}
        rows={mappingRows}
        t={t}
      />
    </div>
  )
}

export default DashboardData

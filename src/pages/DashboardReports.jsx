import { useMemo, useState } from 'react'
import { IconSearch } from '../components/icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// Real publications and data pages. They open on the official site.
const TOPICS = ['copernicus', 'finance']
const TYPES = ['report', 'data', 'tool', 'documentation']

const PUBLICATIONS = [
  { group: 'copernicus', key: 'esotc', type: 'report', date: 'Apr 2026', url: 'https://climate.copernicus.eu/esotc/2025', category: 'category', source: 'sourceName' },
  { group: 'copernicus', key: 'bulletins', type: 'report', date: 'Monthly', url: 'https://climate.copernicus.eu/monthly-climate-bulletins', category: 'category', source: 'sourceName' },
  {
    group: 'copernicus',
    key: 'atlas',
    type: 'tool',
    date: 'Interactive',
    url: 'https://insitu.copernicus.eu/resources/use-cases-folder/copernicus-interactive-climate-atlas-provides-access-to-observations-and-model-data',
    category: 'category',
    source: 'sourceName',
  },
  { group: 'finance', key: 'eiopaGap', type: 'tool', date: 'Dashboard', url: 'https://www.eiopa.europa.eu/tools-and-data/dashboard-insurance-protection-gap-natural-catastrophes_en', category: 'category', source: 'eiopa' },
  { group: 'finance', key: 'eiopaHub', type: 'data', date: 'Data hub', url: 'https://www.eiopa.europa.eu/tools-and-data/catastrophe-data-hub_en', category: 'category', source: 'eiopa' },
  { group: 'finance', key: 'emdat', type: 'documentation', date: 'Documentation', url: 'https://doc.emdat.be/docs/data-structure-and-content/emdat-public-table/', category: 'category', source: 'emdat' },
]

function PublicationCard({ report, t }) {
  const base = `dashboard.reports.${report.group}`
  return (
    <article className="report-card">
      <h3 className="report-card__title">{t(`${base}.${report.key}.title`)}</h3>
      <p className="report-card__text">{t(`${base}.${report.key}.text`)}</p>
      <p className="report-card__meta">
        {report.date} <span className="report-card__meta-dot" /> {t(`${base}.${report.source}`)}
      </p>
      <span className="report-card__tag report-card__tag--blue">{t(`${base}.${report.category}`)}</span>{' '}
      <a href={report.url} target="_blank" rel="noopener noreferrer" className="link-with-icon">
        {t('dashboard.reports.copernicus.open')} ↗
      </a>
    </article>
  )
}

function DashboardReports() {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const [type, setType] = useState('all')

  // Search the text the user can see (title, description, source) in the current language.
  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return PUBLICATIONS.filter((report) => {
      if (topic !== 'all' && report.group !== topic) return false
      if (type !== 'all' && report.type !== type) return false
      const base = `dashboard.reports.${report.group}`
      const haystack = `${t(`${base}.${report.key}.title`)} ${t(`${base}.${report.key}.text`)} ${t(`${base}.${report.source}`)}`.toLowerCase()
      return words.every((word) => haystack.includes(word))
    })
  }, [query, topic, type, t])

  return (
    <div className="dash-overview">
      <div className="dash-overview__header">
        <h1>{t('dashboard.reports.title')}</h1>
      </div>

      <div className="card reports-search-card">
        <div className="reports-search">
          <IconSearch className="reports-search__icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('dashboard.reports.live.searchPlaceholder')}
          />
        </div>

        <div className="reports-filters">
          <select className="reports-filter-chip" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label={t('dashboard.reports.live.topicLabel')}>
            <option value="all">{t('dashboard.reports.live.topicAll')}</option>
            {TOPICS.map((key) => (
              <option key={key} value={key}>
                {t(`dashboard.reports.${key}.category`)}
              </option>
            ))}
          </select>
          <select className="reports-filter-chip" value={type} onChange={(e) => setType(e.target.value)} aria-label={t('dashboard.reports.live.typeLabel')}>
            <option value="all">{t('dashboard.reports.live.typeAll')}</option>
            {TYPES.map((key) => (
              <option key={key} value={key}>
                {t(`dashboard.reports.live.types.${key}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="reports-list">
          {results.length ? (
            results.map((report) => <PublicationCard key={report.key} report={report} t={t} />)
          ) : (
            <p className="live-note">{t('dashboard.reports.live.noResults')}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default DashboardReports

import Header from '../components/Header.jsx'
import Reveal from '../components/Reveal.jsx'
import { TrendChart, CountRing } from '../components/charts.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import {
  IconInfo,
  IconArrowRight,
  IconFilter,
  IconUsers,
  IconTrendDown,
  IconShield,
  IconShieldCheck,
  IconCheck,
} from '../components/icons.jsx'

// Mock data standing in for the backend. Once the API exists, fetch this
// by indicator/sector/hazard/timeRange/region instead of hard-coding it.
// Translation keys (not display text) live here; components resolve them
// through t() so switching languages relabels everything automatically.
const STATUS_METRICS = [
  { value: 78, suffix: '%', progress: 78, captionKey: 'in2024', colorFrom: '#5b4fd6', colorTo: '#ff6b6b' },
  { value: 20, prefix: '+', suffix: '%', progress: 20, captionKey: 'since2020', colorFrom: '#1d9e75', colorTo: '#2fa8c7' },
  { isAboveLabel: true, captionKey: 'euAverage', colorFrom: '#e0a53a', colorTo: '#f0672d' },
  { value: 34, suffix: '%', progress: 34, captionKey: 'target2030', colorFrom: '#7f77dd', colorTo: '#d4537e' },
]

const TREND_DATA = [
  { label: '2020', value: 62 },
  { label: '2021', value: 66 },
  { label: '2022', value: 70 },
  { label: '2023', value: 75 },
  { label: '2024', value: 78 },
]

const ACTIONS = [
  { key: 'floodInfosheets', investment: '45M', statusKey: 'completed' },
  { key: 'floodPlanRestorations', investment: '18M', statusKey: 'inProgress' },
  { key: 'riverbankUpgrades', investment: '30M', statusKey: 'completed' },
  { key: 'urbanDrainage', investment: '50M', statusKey: 'inProgress' },
  { key: 'floodAwareness', investment: '12M', statusKey: 'incomplete' },
  { key: 'emergencyTraining', investment: '8M', statusKey: 'completed' },
  { key: 'wetlandRestoration', investment: '22M', statusKey: 'inProgress' },
]

const OBSERVED_RESULTS = [
  { Icon: IconUsers, value: '+250,000', key: 'additionalPeopleProtected', tone: 'blue' },
  { Icon: IconTrendDown, value: '-12%', key: 'floodExposureReduction', tone: 'teal' },
  { Icon: IconShield, value: '-18%', key: 'floodDamageReduction', tone: 'amber' },
  { Icon: IconShieldCheck, value: '+15', key: 'municipalitiesImproved', tone: 'purple' },
]

const RECOMMENDATION_KEYS = ['expandNatureBased', 'focusInland', 'increaseInvestment']

const RELATED_KEYS = ['floodRiskIndex', 'floodExposure', 'investmentInAdaptation']

function statusClass(statusKey) {
  if (statusKey === 'completed') return 'status-dot--success'
  if (statusKey === 'inProgress') return 'status-dot--warning'
  return 'status-dot--danger'
}

function ResultsPage({ criteria, onOpenFilters, onLoginClick }) {
  const { t } = useLanguage()
  const title = criteria?.indicator
    ? t(`criteriaForm.indicators.${criteria.indicator}`)
    : t('results.defaultTitle')

  return (
    <div className="page results-page">
      <Header onLoginClick={onLoginClick} />

      <div className="results">
        <Reveal className="results__title-bar" as="div">
          <h1>{title}</h1>
          <button type="button" className="btn btn--filters" onClick={onOpenFilters}>
            <IconFilter />
            {t('results.filters')}
          </button>
        </Reveal>

        <Reveal className="results__section-label" delay={80}>
          {t('results.currentStatus')}
        </Reveal>

        <div className="status-grid">
          {STATUS_METRICS.map((metric, i) => (
            <Reveal key={metric.captionKey} className="status-card" delay={i * 80}>
              <CountRing
                value={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                progress={metric.progress}
                label={metric.isAboveLabel ? t('results.aboveLabel') : undefined}
                gradientId={`statusRing${i}`}
                colorFrom={metric.colorFrom}
                colorTo={metric.colorTo}
              />
              <div className="status-card__caption">
                <span>{t(`results.statusCaptions.${metric.captionKey}`)}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="trend-grid">
          <Reveal className="card trend-card">
            <div className="trend-card__header">
              <span className="results__section-label results__section-label--inline">{t('results.trend')}</span>
              <button type="button" className="link-with-icon">
                {t('results.howCalculated')} <IconInfo />
              </button>
            </div>
            <TrendChart data={TREND_DATA} highlightIndex={2} highlightLabel="152" />
          </Reveal>

          <Reveal className="card ai-card" delay={120}>
            <span className="ai-card__label">{t('results.aiSummaryLabel')}</span>
            <p className="ai-card__text">{t('results.aiSummaryText')}</p>
            <AiIllustration />
          </Reveal>
        </div>

        <Reveal className="card section-card">
          <div className="section-card__header">
            <div>
              <span className="results__section-label results__section-label--inline">
                {t('results.adaptationActions')}
              </span>
              <p className="section-card__subtitle">{t('results.actionsSubtitle')}</p>
            </div>
            <a href="#" className="link-with-icon">
              {t('results.seeAll')} <IconArrowRight />
            </a>
          </div>

          <table className="actions-table">
            <thead>
              <tr>
                <th>{t('results.actionsTable.action')}</th>
                <th>{t('results.actionsTable.investment')}</th>
                <th>{t('results.actionsTable.status')}</th>
              </tr>
            </thead>
            <tbody>
              {ACTIONS.map((action) => (
                <tr key={action.key}>
                  <td>{t(`results.actions.${action.key}`)}</td>
                  <td>{action.investment}</td>
                  <td>
                    <span className={`status-dot ${statusClass(action.statusKey)}`} />
                    {t(`results.status.${action.statusKey}`)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal className="results__section-label results__section-label--with-link">
          <span>{t('results.observedResults')}</span>
          <a href="#" className="link-with-icon">
            {t('results.seeAll')} <IconArrowRight />
          </a>
        </Reveal>

        <div className="observed-grid">
          {OBSERVED_RESULTS.map(({ Icon, value, key, tone }, i) => (
            <Reveal key={key} className="observed-card" delay={i * 80}>
              <div className={`observed-card__icon observed-card__icon--${tone}`}>
                <Icon />
              </div>
              <p className="observed-card__value">{value}</p>
              <p className="observed-card__label">{t(`results.observed.${key}`)}</p>
            </Reveal>
          ))}
        </div>

        <div className="bottom-grid">
          <Reveal className="card recommendation-card">
            <div className="section-card__header">
              <span className="results__section-label results__section-label--inline results__section-label--on-dark">
                {t('results.recommendation')}
              </span>
              <a href="#" className="link-with-icon link-with-icon--on-dark">
                {t('results.seeAll')} <IconArrowRight />
              </a>
            </div>
            <ul className="recommendation-list">
              {RECOMMENDATION_KEYS.map((key) => (
                <li key={key}>
                  <IconCheck className="recommendation-list__icon" />
                  <div>
                    <p className="recommendation-list__title">{t(`results.recommendations.${key}.title`)}</p>
                    <p className="recommendation-list__text">{t(`results.recommendations.${key}.text`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="bottom-grid__side">
            <Reveal className="card related-card" delay={80}>
              <div className="section-card__header">
                <span className="results__section-label results__section-label--inline">
                  {t('results.relatedIndication')}
                </span>
                <a href="#" className="link-with-icon">
                  {t('results.seeAll')} <IconArrowRight />
                </a>
              </div>
              <ul className="related-list">
                {RELATED_KEYS.map((key) => (
                  <li key={key}>
                    <IconArrowRight className="related-list__icon" />
                    {t(`results.related.${key}`)}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="card cta-card" delay={160}>
              <h2>{t('results.ctaTitle')}</h2>
              <button type="button" className="btn btn--outline-light" onClick={onLoginClick}>
                {t('results.ctaButton')}
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}

function AiIllustration() {
  return (
    <svg viewBox="0 0 180 110" className="ai-card__illustration" role="img" aria-label="Illustration of two people examining a lightbulb of ideas">
      <circle cx="130" cy="40" r="26" fill="#ffffff" opacity="0.08" />
      <circle cx="128" cy="34" r="14" fill="#f2934a" opacity="0.9" />
      <path d="M122 46h12M124 50h8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="150" cy="26" r="3" fill="#ffffff" opacity="0.6" />
      <circle cx="112" cy="20" r="2" fill="#ffffff" opacity="0.6" />
      <circle cx="150" cy="55" r="2.5" fill="#ffffff" opacity="0.6" />

      <g>
        <circle cx="40" cy="34" r="8" fill="#ffffff" opacity="0.85" />
        <path d="M28 78 q12 -20 24 0 l0 22 q-12 6 -24 0 Z" fill="#ffffff" opacity="0.85" />
      </g>
      <g>
        <circle cx="95" cy="30" r="8" fill="#f0672d" />
        <path d="M83 74 q12 -20 24 0 l0 24 q-12 6 -24 0 Z" fill="#f0672d" />
      </g>
    </svg>
  )
}

export default ResultsPage

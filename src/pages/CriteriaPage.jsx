import { useMemo, useState } from 'react'
import Header from '../components/Header.jsx'
import HomeRegionMap from '../components/HomeRegionMap.jsx'
import ChallengesSection from '../components/ChallengesSection.jsx'
import IndicatorsPage from './IndicatorsPage.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { REGION_HAZARDS, indicatorsFor } from '../data/dashboardFilters.js'
import { IconReport, IconUsers, IconFilter, IconMap, IconGrid, IconArrowsExchange, IconBell, IconDatabase } from '../components/icons.jsx'

// One icon per guide step / dashboard page, in the same order as the texts.
const STEP_ICONS = [IconReport, IconUsers, IconFilter, IconMap]
const CONTAINS_ICONS = [IconGrid, IconMap, IconArrowsExchange, IconBell, IconDatabase]

// Public home: intro, interactive map of the pilot regions, the indicator list
// (the indicators of the clicked region are highlighted), a log-in call to
// action, and the guide on how to use the dashboard.
function CriteriaPage({ onLoginClick }) {
  const { t } = useLanguage()
  const [selectedRegion, setSelectedRegion] = useState(null)

  // Indicators that exist for the selected region, whatever the hazard.
  const highlight = useMemo(() => {
    if (!selectedRegion) return null
    const set = new Set()
    ;(REGION_HAZARDS[selectedRegion] || []).forEach((hazard) => {
      indicatorsFor(hazard, selectedRegion).forEach((indicator) => set.add(indicator))
    })
    return set
  }, [selectedRegion])

  return (
    <div className="page">
      <Header onLoginClick={onLoginClick} />
      <main className="hero">
        <div className="hero__decor" aria-hidden="true">
          <span className="hero__blob hero__blob--one" />
          <span className="hero__blob hero__blob--two" />
          <span className="hero__blob hero__blob--three" />
          <svg className="hero__grid" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="heroDotGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.4" fill="#ffffff" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroDotGrid)" />
          </svg>
        </div>

        <div className="hero__content">
          <div className="hero__text">
            <h1>
              <span className="hero__eyebrow">{t('hero.titleLine1')}</span>
              <span className="hero__headline">{t('hero.titleLine2')}</span>
            </h1>
            <p>{t('indicatorsPage.subtitle')}</p>
            <button
              type="button"
              className="btn btn--primary hero__cta"
              onClick={() => document.getElementById('how-to-use')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              {t('indicatorsPage.guide.title')}
            </button>
          </div>
        </div>

        {/* 1. Interactive map */}
        <section className="challenge-section guide">
          <div className="challenge-section__header">
            <h2>{t('indicatorsPage.map.title')}</h2>
          </div>
          <p className="guide__intro">{t('indicatorsPage.map.intro')}</p>
          <HomeRegionMap onSelectRegion={setSelectedRegion} />
        </section>

        {/* 2. Indicator list, highlighted for the selected region */}
        <section className="challenge-section guide">
          <div className="challenge-section__header">
            <h2>{t('indicatorsPage.listTitle')}</h2>
          </div>
          <p className="guide__intro">{t('indicatorsPage.listIntro')}</p>
          {selectedRegion && (
            <p className="ind-highlight-note">
              <span>
                {t('indicatorsPage.map.highlighted', { region: t(`criteriaForm.regions.${selectedRegion}`) })}
              </span>
              <button type="button" onClick={() => setSelectedRegion(null)}>
                {t('indicatorsPage.map.clear')}
              </button>
            </p>
          )}
          <IndicatorsPage highlight={highlight} />
        </section>

        {/* 3. Adaptation challenges -> adaptation cases */}
        <section className="challenge-section guide">
          <div className="challenge-section__header">
            <h2>{t('indicatorsPage.map.challengesTitle')}</h2>
          </div>
          <p className="guide__intro">{t('indicatorsPage.map.challengesIntro')}</p>
          <ChallengesSection />
        </section>

        {/* 4. How to use the dashboard (the hero button scrolls here) */}
        <section className="challenge-section guide" id="how-to-use">
          <div className="challenge-section__header">
            <h2>{t('indicatorsPage.guide.title')}</h2>
          </div>
          <p className="guide__intro">{t('indicatorsPage.guide.intro')}</p>
          <ol className="guide__steps">
            {t('indicatorsPage.guide.steps').map((step, i) => (
              <li className="guide__step" key={step.title}>
                <span className="guide__top">
                  <span className="card-icon">{(() => { const Icon = STEP_ICONS[i]; return Icon ? <Icon width="22" height="22" /> : null })()}</span>
                  <span className="guide__num">{i + 1}</span>
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <h2 className="guide__h2">{t('indicatorsPage.guide.containsTitle')}</h2>
          <div className="guide__contains">
            {t('indicatorsPage.guide.contains').map((item, i) => (
              <div className="guide__box" key={item.title}>
                <span className="card-icon">{(() => { const Icon = CONTAINS_ICONS[i]; return Icon ? <Icon width="22" height="22" /> : null })()}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <p className="guide__note">{t('indicatorsPage.guide.regionsNote')}</p>

          <h2 className="guide__h2">{t('indicatorsPage.guide.readTitle')}</h2>
          <ul className="guide__tips">
            {t('indicatorsPage.guide.read').map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>

          <p className="alpha-note alpha-note--end">
            <span className="alpha-note__tag">ALPHA</span>
            <span className="alpha-note__text">{t('indicatorsPage.alpha')}</span>
          </p>
        </section>
      </main>
    </div>
  )
}

export default CriteriaPage

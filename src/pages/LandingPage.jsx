import Header from '../components/Header.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CHALLENGES, totalRecipes, totalRegions } from '../data/challenges.js'

// First screen visitors land on. Introduces the UNDERPIN "recipe book"
// concept (challenge -> recipe -> six-section evidence) and hands off to
// the challenge picker (HomePage / CriteriaPage) via onExplore.
function LandingPage({ onExplore, onLoginClick }) {
  const { t } = useLanguage()
  const steps = t('landing.steps')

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
              <span className="hero__eyebrow">{t('landing.eyebrow')}</span>
              <span className="hero__headline">{t('landing.headline')}</span>
            </h1>
            <p>{t('landing.subtitle')}</p>
            <button type="button" className="btn btn--primary hero__cta" onClick={onExplore}>
              {t('landing.cta')}
            </button>
          </div>
        </div>

        <section className="landing-concept">
          <div className="landing-concept__header">
            <h2>{t('landing.conceptTitle')}</h2>
            <p>{t('landing.conceptSubtitle')}</p>
            <div className="challenge-section__stats">
              <span>
                <b>{CHALLENGES.length}</b> {t('challengeHome.statChallenges')}
              </span>
              <span>
                <b>{totalRecipes()}</b> {t('challengeHome.statRecipes')}
              </span>
              <span>
                <b>{totalRegions()}</b> {t('challengeHome.statRegions')}
              </span>
            </div>
          </div>

          <div className="landing-concept__steps">
            {steps.map((step, index) => (
              <div className="landing-step" key={step.title}>
                <span className="landing-step__number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <button type="button" className="btn btn--primary landing-concept__cta" onClick={onExplore}>
            {t('landing.cta')}
          </button>
        </section>
      </main>
    </div>
  )
}

export default LandingPage

import Header from '../components/Header.jsx'
import IndicatorsPage from './IndicatorsPage.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { IconReport, IconUsers, IconFilter, IconMap, IconGrid, IconArrowsExchange, IconBell, IconDatabase } from '../components/icons.jsx'

// One icon per guide step / dashboard page, in the same order as the texts.
const STEP_ICONS = [IconReport, IconUsers, IconFilter, IconMap]
const CONTAINS_ICONS = [IconGrid, IconMap, IconArrowsExchange, IconBell, IconReport, IconDatabase]

// Public home: the indicators loaded in the dashboard, one text box each.
function CriteriaPage({ onLoginClick }) {
  const { t } = useLanguage()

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
          </div>
        </div>

        <section className="challenge-section guide">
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

          <h2 className="guide__h2">{t('indicatorsPage.listTitle')}</h2>
          <p className="guide__intro">{t('indicatorsPage.listIntro')}</p>
          <IndicatorsPage />
        </section>
      </main>
    </div>
  )
}

export default CriteriaPage

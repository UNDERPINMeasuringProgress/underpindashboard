import Header from '../components/Header.jsx'
import MapPlaceholder from '../components/MapPlaceholder.jsx'
import IngredientGroup from '../components/IngredientGroup.jsx'
import Timeline from '../components/Timeline.jsx'
import ResultTile from '../components/ResultTile.jsx'
import RelatedCard from '../components/RelatedCard.jsx'
import { IconArrowRight } from '../components/icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CHALLENGES } from '../data/challenges.js'
import { RECIPE_DETAILS } from '../data/recipeDetails.js'

// Full recipe evidence page: breadcrumb back to the challenge, then six
// numbered sections (challenge, ingredients, actions, results, insight,
// learn from others), mirroring underpin-app's Recipe.jsx. Detail content
// (intro/ingredients/actions/results/insight/related) lives in
// recipeDetails.js; title/goal/tags stay in challenges.js.
function RecipePage({ challengeKey, recipeId, onBackHome, onBackChallenge, onSelectRecipe, onLoginClick }) {
  const { t } = useLanguage()
  const challenge = CHALLENGES.find((c) => c.key === challengeKey)
  const recipe = challenge?.recipes.find((r) => r.id === recipeId)
  const detail = RECIPE_DETAILS[recipeId]

  if (!challenge || !recipe || !detail) {
    return (
      <div className="page">
        <Header onLoginClick={onLoginClick} />
        <main className="challenge-detail">
          <button type="button" className="breadcrumb__link" onClick={onBackHome}>
            {t('challengePage.breadcrumbHome')}
          </button>
        </main>
      </div>
    )
  }

  const challengeTitle = t(`challengeHome.challenges.${challengeKey}.title`)
  const others = challenge.recipes.filter((r) => r.id !== recipe.id)

  return (
    <div className="page">
      <Header onLoginClick={onLoginClick} />
      <main className="challenge-detail" style={{ '--challenge-color': challenge.color }}>
        <nav className="breadcrumb">
          <button type="button" className="breadcrumb__link" onClick={onBackHome}>
            {t('challengePage.breadcrumbHome')}
          </button>
          <span className="breadcrumb__sep">›</span>
          <button type="button" className="breadcrumb__link" onClick={() => onBackChallenge(challengeKey)}>
            {challengeTitle}
          </button>
          <span className="breadcrumb__sep">›</span>
          <span className="breadcrumb__current">{recipe.title}</span>
        </nav>

        <div className="recipe-hero">
          <h1>{recipe.title}</h1>
          <p className="recipe-hero__goal">
            <b>{t('recipe.goal')}</b>
            {recipe.goal}
          </p>
        </div>

        <div className="section-eyebrow">
          <span>01 - {t('recipe.section1')}</span>
        </div>
        <div className="two-col">
          <div className="panel challenge-copy">
            <p>{detail.intro}</p>
            <div className="stat-tile">
              <div className="stat-tile__label">{detail.baseline.label}</div>
              <div className="stat-tile__value">{detail.baseline.value}</div>
              <div className="stat-tile__note">{detail.baseline.note}</div>
            </div>
          </div>
          <div className="panel map-panel">
            <MapPlaceholder seed={recipe.id} color={challenge.color} />
            <div className="map-caption">
              {detail.region} · {t('recipe.mapCaption')}
            </div>
          </div>
        </div>

        <div className="section-eyebrow">
          <span>02 - {t('recipe.section2')}</span>
        </div>
        <div className="ingredient-grid">
          <IngredientGroup label={t('recipe.hazard')} items={detail.ingredients.hazard} />
          <IngredientGroup label={t('recipe.exposure')} items={detail.ingredients.exposure} />
          <IngredientGroup label={t('recipe.vulnerability')} items={detail.ingredients.vulnerability} />
          <IngredientGroup label={t('recipe.adaptation')} items={detail.ingredients.adaptation} />
        </div>

        <div className="section-eyebrow">
          <span>03 - {t('recipe.section3')}</span>
        </div>
        <div className="panel">
          <Timeline actions={detail.actions} />
        </div>

        <div className="section-eyebrow">
          <span>04 - {t('recipe.section4')}</span>
        </div>
        <div className="results-grid">
          {detail.results.map((res, i) => (
            <ResultTile key={i} result={res} />
          ))}
        </div>

        <div className="section-eyebrow">
          <span>05 - {t('recipe.section5')}</span>
        </div>
        <div className="insight-panel">
          <div className="insight-panel__label">{t('recipe.keyInsight')}</div>
          <p className="insight-panel__text">{detail.insight.text}</p>
          <div className="insight-panel__uncertainty">
            <b>{t('recipe.evidenceNote')}</b>
            {detail.insight.uncertainty}
          </div>
        </div>

        <div className="section-eyebrow">
          <span>06 - {t('recipe.section6')}</span>
        </div>
        <div className="related-grid">
          {detail.related.map((rel, i) => (
            <RelatedCard key={i} related={rel} />
          ))}
        </div>

        <div className="recipe-footer">
          <button type="button" className="recipe-footer__back" onClick={() => onBackChallenge(challengeKey)}>
            <IconArrowRight style={{ transform: 'rotate(180deg)' }} /> {t('recipe.backTo', { challenge: challengeTitle })}
          </button>
          <div className="recipe-footer__others">
            {others.map((r) => (
              <button
                key={r.id}
                type="button"
                className="recipe-footer__pill"
                onClick={() => onSelectRecipe(challenge, r)}
              >
                {r.title}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default RecipePage

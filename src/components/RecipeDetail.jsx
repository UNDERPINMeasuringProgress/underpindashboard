import MapPlaceholder from './MapPlaceholder.jsx'
import IngredientGroup from './IngredientGroup.jsx'
import Timeline from './Timeline.jsx'
import ResultTile from './ResultTile.jsx'
import CaseDataSources from './CaseDataSources.jsx'
import RelatedCard from './RelatedCard.jsx'
import { IconArrowRight } from './icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { getRecipeDetail, getRecipeCard } from '../data/contentLookup.js'

// The six-section recipe evidence body (challenge, ingredients, actions,
// results, insight, learn from others). Content-only — no page chrome or
// breadcrumb — so it can be dropped inline under a challenge's recipe grid
// as an expanding section rather than a full page navigation.
function RecipeDetail({ challenge, recipe, onClose, onSelectRecipe }) {
  const { t, lang } = useLanguage()
  const detail = getRecipeDetail(lang, recipe.id)
  if (!detail) return null

  const others = challenge.recipes
    .filter((r) => r.id !== recipe.id)
    .map((r) => getRecipeCard(lang, challenge.key, r.id, r))

  return (
    <div className="recipe-detail" style={{ '--challenge-color': challenge.color }}>
      <div className="recipe-detail__top">
        <h2 className="recipe-hero__title">{recipe.title}</h2>
        <button type="button" className="recipe-detail__close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
      <p className="recipe-hero__goal">
        <b>{t('recipe.goal')}</b>
        {recipe.goal}
      </p>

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
      <details className="case-data-toggle">
        <summary>{t('recipe.data.title')}</summary>
        <CaseDataSources challengeKey={challenge.key} />
      </details>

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
        <button type="button" className="recipe-footer__back" onClick={onClose}>
          <IconArrowRight style={{ transform: 'rotate(180deg)' }} /> Collapse
        </button>
        <div className="recipe-footer__others">
          {others.map((r) => (
            <button key={r.id} type="button" className="recipe-footer__pill" onClick={() => onSelectRecipe(r)}>
              {r.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RecipeDetail

import { useLanguage } from '../i18n/LanguageContext.jsx'

// One recipe tile on the challenge detail page. Selecting it toggles the
// full recipe evidence write-up open inline, below the grid, on this same
// page (see RecipeDetail.jsx / ChallengePage.jsx) rather than navigating
// away — isExpanded just highlights the currently open card.
function RecipeCard({ recipe, onSelect, isExpanded }) {
  const { t } = useLanguage()

  return (
    <button
      type="button"
      className={`recipe-card${isExpanded ? ' recipe-card--expanded' : ''}`}
      onClick={() => onSelect?.(recipe)}
    >
      <h3 className="recipe-card__title">{recipe.title}</h3>
      <p className="recipe-card__goal">
        <b>{t('challengePage.goal')}</b>
        {recipe.goal}
      </p>
      <div className="chip-row">
        {recipe.tags.map((tag) => (
          <span className="chip" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </button>
  )
}

export default RecipeCard

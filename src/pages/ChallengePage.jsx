import { useEffect, useRef, useState } from 'react'
import Header from '../components/Header.jsx'
import RecipeCard from '../components/RecipeCard.jsx'
import RecipeDetail from '../components/RecipeDetail.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CHALLENGES } from '../data/challenges.js'
import { getChallengeIntro, getRecipeCard } from '../data/contentLookup.js'

// Detail page for a single challenge: breadcrumb back to Home, the
// challenge's icon/name/intro, and a grid of its recipes. Mirrors
// underpin-app's Challenge.jsx, styled with this app's design system.
// Selecting a recipe expands its full evidence write-up inline below the
// grid, on this same page, rather than navigating to a separate route.
function ChallengePage({ challengeKey, onBackHome, onLoginClick }) {
  const { t, lang } = useLanguage()
  const challenge = CHALLENGES.find((c) => c.key === challengeKey)
  const [expandedRecipeId, setExpandedRecipeId] = useState(null)
  const detailRef = useRef(null)

  useEffect(() => {
    if (expandedRecipeId && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [expandedRecipeId])

  if (!challenge) {
    return (
      <div className="page">
        <Header onLoginClick={onLoginClick} />
        <main className="challenge-detail-page">
          <div className="challenge-detail-page__top">
            <p>{t('challengePage.breadcrumbHome')}</p>
          </div>
        </main>
      </div>
    )
  }

  const { Icon, color, recipes } = challenge
  const title = t(`challengeHome.challenges.${challengeKey}.title`)
  const intro = getChallengeIntro(lang, challengeKey)
  const localizedRecipes = recipes.map((r) => getRecipeCard(lang, challengeKey, r.id, r))
  const expandedRecipe = localizedRecipes.find((r) => r.id === expandedRecipeId) || null

  const handleToggleRecipe = (recipe) => {
    setExpandedRecipeId((prev) => (prev === recipe.id ? null : recipe.id))
  }

  return (
    <div className="page">
      <Header onLoginClick={onLoginClick} />
      <main className="challenge-detail-page">
        <div className="challenge-detail-page__top">
          <nav className="breadcrumb">
            <button type="button" className="breadcrumb__link" onClick={onBackHome}>
              {t('challengePage.breadcrumbHome')}
            </button>
            <span className="breadcrumb__sep">›</span>
            <span className="breadcrumb__current">{title}</span>
          </nav>

          <div className="challenge-detail__header" style={{ '--challenge-color': color }}>
            <span className="challenge-detail__icon" aria-hidden="true">
              <Icon />
            </span>
            <div>
              <h1>{title}</h1>
              <p>{intro}</p>
            </div>
          </div>
        </div>

        <section className="challenge-section">
          <div className="section-eyebrow" style={{ '--challenge-color': color }}>
            <span>{t('challengePage.chooseRecipe')}</span>
          </div>

          <div className="recipe-grid" style={{ '--challenge-color': color }}>
            {localizedRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isExpanded={recipe.id === expandedRecipeId}
                onSelect={handleToggleRecipe}
              />
            ))}
          </div>

          {expandedRecipe && (
            <div ref={detailRef}>
              <RecipeDetail
                challenge={challenge}
                recipe={expandedRecipe}
                onClose={() => setExpandedRecipeId(null)}
                onSelectRecipe={handleToggleRecipe}
              />
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default ChallengePage

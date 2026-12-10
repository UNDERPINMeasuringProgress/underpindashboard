import { useEffect, useRef, useState } from 'react'
import ChallengeCard from './ChallengeCard.jsx'
import RecipeCard from './RecipeCard.jsx'
import RecipeDetail from './RecipeDetail.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CHALLENGES } from '../data/challenges.js'
import { getChallengeIntro, getRecipeCard } from '../data/contentLookup.js'

// Home page block: the list of adaptation challenges. Selecting a challenge
// shows its adaptation cases; selecting a case opens its full write-up inline
// (challenge, risk factors, actions, results, insight, lessons from others).
function ChallengesSection() {
  const { t, lang } = useLanguage()
  const [challengeKey, setChallengeKey] = useState(null)
  const [recipeId, setRecipeId] = useState(null)
  const casesRef = useRef(null)
  const detailRef = useRef(null)

  const challenge = CHALLENGES.find((c) => c.key === challengeKey) || null
  const recipes = challenge ? challenge.recipes.map((r) => getRecipeCard(lang, challenge.key, r.id, r)) : []
  const recipe = recipes.find((r) => r.id === recipeId) || null

  useEffect(() => {
    if (challengeKey && casesRef.current) casesRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [challengeKey])

  useEffect(() => {
    if (recipeId && detailRef.current) detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [recipeId])

  const handleSelectChallenge = (key) => {
    setRecipeId(null)
    setChallengeKey((prev) => (prev === key ? null : key))
  }
  const handleToggleRecipe = (r) => setRecipeId((prev) => (prev === r.id ? null : r.id))

  return (
    <>
      <div className="challenge-grid">
        {CHALLENGES.map((c) => (
          <div key={c.key} className={c.key === challengeKey ? 'challenge-tile challenge-tile--active' : 'challenge-tile'}>
            <ChallengeCard challenge={c} onSelect={handleSelectChallenge} />
          </div>
        ))}
      </div>

      {challenge && (
        <div ref={casesRef} className="challenge-cases" style={{ '--challenge-color': challenge.color }}>
          <h3 className="challenge-cases__title">{t(`challengeHome.challenges.${challenge.key}.title`)}</h3>
          <p className="challenge-cases__intro">{getChallengeIntro(lang, challenge.key)}</p>
          <div className="section-eyebrow">
            <span>{t('challengePage.chooseRecipe')}</span>
          </div>
          <div className="recipe-grid">
            {recipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} isExpanded={r.id === recipeId} onSelect={handleToggleRecipe} />
            ))}
          </div>

          {recipe && (
            <div ref={detailRef}>
              <RecipeDetail
                challenge={challenge}
                recipe={recipe}
                onClose={() => setRecipeId(null)}
                onSelectRecipe={handleToggleRecipe}
              />
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default ChallengesSection

import { IconArrowRight } from './icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// One tile in the home page's challenge grid. Selecting it navigates to
// that challenge's detail page (ChallengePage), passing up the challenge
// key rather than jumping straight to results.
function ChallengeCard({ challenge, onSelect }) {
  const { t } = useLanguage()
  const { key, Icon, color, recipes } = challenge

  return (
    <button
      type="button"
      className="challenge-card"
      style={{ '--challenge-color': color }}
      onClick={() => onSelect?.(key)}
    >
      <span className="challenge-card__icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="challenge-card__title">{t(`challengeHome.challenges.${key}.title`)}</span>
      <span className="challenge-card__description">{t(`challengeHome.challenges.${key}.description`)}</span>
      <span className="challenge-card__footer">
        <span className="challenge-card__count">
          {recipes.length} {t('challengeHome.recipesLabel')}
        </span>
        <IconArrowRight className="challenge-card__arrow" />
      </span>
    </button>
  )
}

export default ChallengeCard

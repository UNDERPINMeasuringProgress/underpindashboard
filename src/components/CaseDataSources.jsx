import { useLanguage } from '../i18n/LanguageContext.jsx'
import { sourcesFor } from '../data/caseDataSources.js'

const GROUPS = ['hazard', 'exposure', 'vulnerability', 'adaptation']

// "Where does this data come from?" table for a case study: for each type of
// risk factor, the dataset, its spatial scale, time coverage and status.
function CaseDataSources({ challengeKey }) {
  const { t } = useLanguage()
  const sources = sourcesFor(challengeKey)

  return (
    <div className="case-data">
      <p className="case-data__intro">{t('recipe.data.intro')}</p>
      <div className="case-data__grid">
        {GROUPS.map((group) => (
          <div className="case-data__group" key={group}>
            <span className="ingredient-group__label">{t(`recipe.${group}`)}</span>
            {sources[group].map((s) => (
              <div className="case-data__item" key={s.name}>
                <div className="case-data__name">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.name}
                    </a>
                  ) : (
                    s.name
                  )}
                  <span className={`case-data__badge case-data__badge--${s.status}`}>{t(`recipe.data.status.${s.status}`)}</span>
                </div>
                {s.variable && (
                  <div className="case-data__row">
                    <b>{t('recipe.data.variable')}</b> {s.variable}
                  </div>
                )}
                <div className="case-data__row">
                  <b>{t('recipe.data.scale')}</b> {s.scale}
                </div>
                <div className="case-data__row">
                  <b>{t('recipe.data.period')}</b> {s.period}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="case-data__note">{t('recipe.data.note')}</p>
    </div>
  )
}

export default CaseDataSources

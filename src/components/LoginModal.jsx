import { useState } from 'react'
import { IconX } from './icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// No backend yet — swap handleSubmit for a real auth call once available.
function LoginModal({ onClose, onSuccess }) {
  const { t } = useLanguage()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [accepted, setAccepted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login attempt', { username, accepted })
    onSuccess?.()
  }

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="login-card__close" onClick={onClose} aria-label={t('login.close')}>
          <IconX />
        </button>

        <div className="login-card__form">
          <h1>{t('login.title')}</h1>
          <p className="login-card__subtitle">{t('login.subtitle')}</p>

          <form onSubmit={handleSubmit}>
            <label className="login-field">
              <span className="login-field__label">{t('login.username')}</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t('login.usernamePlaceholder')}
                autoComplete="username"
              />
            </label>

            <label className="login-field">
              <span className="login-field__label">{t('login.password')}</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                autoComplete="current-password"
              />
            </label>

            <label className="login-checkbox">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
              />
              <span>
                {t('login.termsPrefix')} <a href="#">{t('login.termsLink')}</a>
              </span>
            </label>

            <button type="submit" className="login-card__submit">
              {t('login.submit')}
            </button>
          </form>

          <p className="login-card__signup">
            {t('login.noAccount')} <a href="#">{t('login.signup')}</a>
          </p>
        </div>

        <div className="login-card__visual">
          <img src={`${import.meta.env.BASE_URL}logo-mark.svg`} alt="" className="login-card__logo" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

export default LoginModal

import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function Logo() {
  return <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="UNDERPIN" className="site-header__logo-img" />
}

// Actually switches the app's language now — selecting an option updates
// LanguageContext, which every translated component reads from, instead of
// just relabeling this button like it used to.
function LanguageSelect() {
  const [open, setOpen] = useState(false)
  const { lang, setLang, languages } = useLanguage()

  return (
    <div className="lang-select">
      <button
        type="button"
        className="lang-select__trigger"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 4 6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-6-4-9s1.5-6.4 4-9z" />
        </svg>
        <span>{lang}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul className="lang-select__menu" role="listbox">
          {languages.map((option) => (
            <li key={option.code}>
              <button
                type="button"
                className="lang-select__option"
                onClick={() => {
                  setLang(option.code)
                  setOpen(false)
                }}
              >
                {option.code}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Header({ onLoginClick }) {
  const { t } = useLanguage()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__logo">
          <Logo />
        </div>

        <nav className="site-header__nav">
          <a href="https://www.underpinclimate.eu/about/" target="_blank" rel="noopener noreferrer">
            {t('header.about')}
          </a>
          <a href="https://www.underpinclimate.eu/contact/" target="_blank" rel="noopener noreferrer">
            {t('header.contact')}
          </a>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="btn btn--login" onClick={onLoginClick}>
            {t('header.login')}
          </button>
          <LanguageSelect />
        </div>
      </div>
    </header>
  )
}

export default Header

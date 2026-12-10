import { useState } from 'react'
import {
  IconGrid,
  IconMap,
  IconArrowsExchange,
  IconBell,
  IconDatabase,
  IconDownload,
  IconHelp,
} from './icons.jsx'
import ChatWidget from './ChatWidget.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { DashboardFilterProvider } from '../context/DashboardFilterContext.jsx'

const NAV_ITEMS = [
  { key: 'overview', labelKey: 'overview', Icon: IconGrid },
  { key: 'map', labelKey: 'map', Icon: IconMap },
  { key: 'compare', labelKey: 'compare', Icon: IconArrowsExchange },
  { key: 'alerts', labelKey: 'alerts', Icon: IconBell },
  { key: 'data', labelKey: 'data', Icon: IconDatabase },
  { key: 'export', labelKey: 'export', Icon: IconDownload },
  { key: 'help', labelKey: 'help', Icon: IconHelp },
]

// Shell for the logged-in dashboard: sidebar nav + topbar. Only "Overview"
// has real content right now — the rest are placeholders you can build out
// page by page the same way DashboardOverview.jsx was built.
function DashboardShell({ active = 'overview', onNavigate, onLogout, children }) {
  const { t } = useLanguage()
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <DashboardFilterProvider>
    <div className="dash">
      <aside className="dash-sidebar">
        <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="UNDERPIN" className="dash-sidebar__logo" />

        <nav className="dash-sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`dash-nav-item ${active === item.key ? 'dash-nav-item--active' : ''}`}
              onClick={() => onNavigate?.(item.key)}
            >
              <item.Icon className="dash-nav-item__icon" />
              <span>{t(`dashboard.shell.nav.${item.labelKey}`)}</span>
              {item.badge ? <span className="dash-nav-item__badge">{item.badge}</span> : null}
            </button>
          ))}
        </nav>

        <div className="dash-sidebar__help">
          <p className="dash-sidebar__help-title">{t('dashboard.shell.needHelp')}</p>
          <p className="dash-sidebar__help-text">{t('dashboard.shell.askAssistant')}</p>
          <button type="button" className="dash-sidebar__chat" onClick={() => setChatOpen(true)}>
            {t('dashboard.shell.openChat')}
          </button>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <button type="button" className="dash-topbar__icon-btn" aria-label={t('dashboard.shell.notifications')}>
            <IconBell />
          </button>
          <button
            type="button"
            className="dash-avatar"
            onClick={onLogout}
            title={t('dashboard.shell.logout')}
            aria-label={t('dashboard.shell.logout')}
          >
            JJ
          </button>
        </header>

        <main className="dash-content">
          {children}
          <p className="alpha-note alpha-note--dash">
            <span className="alpha-note__tag">ALPHA</span>
            <span className="alpha-note__text">{t('indicatorsPage.alpha')}</span>
          </p>
        </main>
      </div>

      <ChatWidget open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
    </DashboardFilterProvider>
  )
}

export default DashboardShell

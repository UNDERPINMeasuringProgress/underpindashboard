import { useEffect, useState } from 'react'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext.jsx'
import CriteriaPage from './pages/CriteriaPage.jsx'
import ChallengePage from './pages/ChallengePage.jsx'
import ResultsPage from './pages/ResultsPage.jsx'
import DashboardOverview from './pages/DashboardOverview.jsx'
import DashboardMapView from './pages/DashboardMapView.jsx'
import DashboardCompare from './pages/DashboardCompare.jsx'
import DashboardAlerts from './pages/DashboardAlerts.jsx'
import DashboardReports from './pages/DashboardReports.jsx'
import DashboardData from './pages/DashboardData.jsx'
import DashboardShell from './components/DashboardShell.jsx'
import CarbonFootprintBadge from './components/CarbonFootprintBadge.jsx'
import LoginModal from './components/LoginModal.jsx'

// Pages that exist behind login right now. Add a case + component here as
// more of the sidebar (Export, Help...) gets built.
function DashboardRoute({ page }) {
  if (page === 'overview') return <DashboardOverview />
  if (page === 'map') return <DashboardMapView />
  if (page === 'compare') return <DashboardCompare />
  if (page === 'alerts') return <DashboardAlerts />
  if (page === 'reports') return <DashboardReports />
  if (page === 'data') return <DashboardData />
  const { t } = useLanguage()
  return (
    <div className="dash-placeholder">
      <p>{t('dashboard.shell.notBuilt')}</p>
    </div>
  )
}

const DASHBOARD_PAGES = ['overview', 'map', 'compare', 'alerts', 'reports', 'data', 'export', 'help']

// Translates a URL path into { view, dashboardPage } so the browser's
// back/forward buttons (popstate) and a fresh page load both land on the
// right screen. There's no server-side routing here — pushState only
// updates the URL bar and browser history within the already-loaded page,
// so this doesn't need any backend/hosting changes to work. (A hard
// refresh on a deep link like /dashboard/map would need the host to serve
// index.html for all paths — not set up yet, but irrelevant to in-app
// back/forward, which is purely client-side.)
// The app can live in a sub-folder (GitHub Pages project sites serve it from
// /<repo-name>/). BASE is that folder, or '' when served from the root.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

function parsePath(fullPathname) {
  const pathname = BASE && fullPathname.startsWith(BASE) ? fullPathname.slice(BASE.length) || '/' : fullPathname
  if (pathname === '/results') return { view: 'results', dashboardPage: 'overview', challengeKey: null }
  if (pathname.startsWith('/challenge/')) {
    const key = pathname.replace('/challenge/', '')
    return { view: 'challenge', dashboardPage: 'overview', challengeKey: key }
  }
  if (pathname.startsWith('/dashboard')) {
    const sub = pathname.replace(/^\/dashboard\/?/, '')
    const page = DASHBOARD_PAGES.includes(sub) ? sub : 'overview'
    return { view: 'dashboard', dashboardPage: page, challengeKey: null }
  }
  return { view: 'home', dashboardPage: 'overview', challengeKey: null }
}

function pathForView(view, dashboardPage, challengeKey) {
  if (view === 'results') return `${BASE}/results`
  if (view === 'challenge') return `${BASE}/challenge/${challengeKey}`
  if (view === 'dashboard') return `${BASE}/dashboard/${dashboardPage}`
  return `${BASE}/`
}

function AppShell() {
  const initial =
    typeof window !== 'undefined' ? parsePath(window.location.pathname) : { view: 'home', dashboardPage: 'overview', challengeKey: null }
  const [view, setView] = useState(initial.view) // 'home' | 'challenge' | 'results' | 'dashboard'
  const [criteria, setCriteria] = useState(null)
  const [loginOpen, setLoginOpen] = useState(false)
  const [dashboardPage, setDashboardPage] = useState(initial.dashboardPage)
  const [challengeKey, setChallengeKey] = useState(initial.challengeKey)

  // Make sure the very first history entry matches whatever we rendered,
  // then listen for the user pressing back/forward and sync our state to
  // match the URL they land on.
  useEffect(() => {
    window.history.replaceState(
      { view: initial.view, dashboardPage: initial.dashboardPage, challengeKey: initial.challengeKey },
      '',
      pathForView(initial.view, initial.dashboardPage, initial.challengeKey)
    )

    const handlePopState = () => {
      const next = parsePath(window.location.pathname)
      setView(next.view)
      setDashboardPage(next.dashboardPage)
      setChallengeKey(next.challengeKey)
      window.scrollTo({ top: 0 })
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const goTo = (nextView, nextDashboardPage = dashboardPage, nextChallengeKey = challengeKey) => {
    setView(nextView)
    if (nextView === 'dashboard') setDashboardPage(nextDashboardPage)
    if (nextView === 'challenge') setChallengeKey(nextChallengeKey)
    window.history.pushState(
      { view: nextView, dashboardPage: nextDashboardPage, challengeKey: nextChallengeKey },
      '',
      pathForView(nextView, nextDashboardPage, nextChallengeKey)
    )
    window.scrollTo({ top: 0 })
  }

  const handleSelectChallenge = (key) => {
    goTo('challenge', dashboardPage, key)
  }

  const handleOpenFilters = () => {
    goTo('home')
  }

  const handleLoginSuccess = () => {
    setLoginOpen(false)
    goTo('dashboard', 'overview')
  }

  const handleLogout = () => {
    goTo('home')
  }

  const handleDashboardNavigate = (page) => {
    goTo('dashboard', page)
  }

  return (
    <>
      {view === 'dashboard' ? (
        <DashboardShell active={dashboardPage} onNavigate={handleDashboardNavigate} onLogout={handleLogout}>
          <DashboardRoute page={dashboardPage} />
        </DashboardShell>
      ) : view === 'results' ? (
        <ResultsPage
          criteria={criteria}
          onOpenFilters={handleOpenFilters}
          onLoginClick={() => setLoginOpen(true)}
        />
      ) : view === 'challenge' ? (
        <ChallengePage
          challengeKey={challengeKey}
          onBackHome={() => goTo('home')}
          onLoginClick={() => setLoginOpen(true)}
        />
      ) : (
        <CriteriaPage onSelectChallenge={handleSelectChallenge} onLoginClick={() => setLoginOpen(true)} />
      )}

      {loginOpen && (
        <LoginModal onClose={() => setLoginOpen(false)} onSuccess={handleLoginSuccess} />
      )}

      <CarbonFootprintBadge view={view} />
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  )
}

export default App

import { createContext, useContext, useState } from 'react'

// Shared "currently applied" dashboard filters. Overview owns the filter
// bar UI and writes to this via setAppliedFilters when the user clicks
// Apply; every other dashboard page (Map View, Compare, Data, ...) just
// reads appliedFilters so they all stay in sync with whatever was last
// applied, instead of each page keeping its own disconnected state.
const DashboardFilterContext = createContext(null)

export function DashboardFilterProvider({ children }) {
  const [appliedFilters, setAppliedFilters] = useState(null)

  return (
    <DashboardFilterContext.Provider value={{ appliedFilters, setAppliedFilters }}>
      {children}
    </DashboardFilterContext.Provider>
  )
}

export function useDashboardFilters() {
  const ctx = useContext(DashboardFilterContext)
  if (!ctx) {
    throw new Error('useDashboardFilters must be used within a DashboardFilterProvider')
  }
  return ctx
}

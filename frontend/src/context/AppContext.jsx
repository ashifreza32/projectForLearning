import { createContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [appState, setAppState] = useState({})

  return (
    <AppContext.Provider value={{ appState, setAppState }}>
      {children}
    </AppContext.Provider>
  )
}

export default AppContext

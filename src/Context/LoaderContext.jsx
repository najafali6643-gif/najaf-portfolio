import { createContext, useCallback, useContext, useState } from 'react'

const LoaderContext = createContext(null)

export function LoaderProvider({ children }) {
  const [loaderDone, setLoaderDone] = useState(true)

  const completeLoader = useCallback(() => setLoaderDone(true), [])

  return (
    <LoaderContext.Provider value={{ loaderDone, completeLoader }}>
      {children}
    </LoaderContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLoader() {
  return useContext(LoaderContext)
}
import { createContext, type ReactNode, useContext } from 'react'
import type { ExaminationSession } from './examination/session/session'

const SessionContext = createContext<ExaminationSession | null>(null)

export function ExaminationSessionProvider({
  session,
  children
}: {
  session: ExaminationSession
  children: ReactNode
}) {
  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  )
}

export function useExaminationSessionStore() {
  const session = useContext(SessionContext)

  if (!session) {
    throw new Error('ExaminationSessionProvider is missing')
  }

  return session
}

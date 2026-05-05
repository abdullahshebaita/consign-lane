'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { Persona } from '@/lib/types'
import { PERSONAS, getDefaultPersona, savePersona } from '@/lib/persona'

interface PersonaContextValue {
  persona: Persona
  setPersona: (p: Persona) => void
  personas: Persona[]
}

const PersonaContext = createContext<PersonaContextValue>({
  persona: PERSONAS[0],
  setPersona: () => {},
  personas: PERSONAS,
})

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [persona, setPersonaState] = useState<Persona>(PERSONAS[0])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setPersonaState(getDefaultPersona())
    setMounted(true)
  }, [])

  function setPersona(p: Persona) {
    setPersonaState(p)
    savePersona(p)
  }

  if (!mounted) return null

  return (
    <PersonaContext.Provider value={{ persona, setPersona, personas: PERSONAS }}>
      {children}
    </PersonaContext.Provider>
  )
}

export function usePersona() {
  return useContext(PersonaContext)
}

'use client'

import { PERSONAS } from './seed'
import type { Persona } from './types'

const STORAGE_KEY = 'cl_persona'

export function getDefaultPersona(): Persona {
  if (typeof window === 'undefined') return PERSONAS[0]
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    const found = PERSONAS.find((p) => p.label === stored)
    if (found) return found
  }
  return PERSONAS[0]
}

export function savePersona(persona: Persona) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, persona.label)
  }
}

export { PERSONAS }

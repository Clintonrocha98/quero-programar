import { createContext } from 'react'
import type { LinguagemCodigo } from '@/features/system-design/types/system-design'

interface LinguagemCodigoValor {
  linguagem: LinguagemCodigo
  escolher: (linguagem: LinguagemCodigo) => void
}

export const LinguagemCodigoContext = createContext<LinguagemCodigoValor | null>(null)

import { useState, type ReactNode } from 'react'
import { LinguagemCodigoContext } from '@/features/system-design/contexts/linguagem-codigo-context'
import type { LinguagemCodigo } from '@/features/system-design/types/system-design'

export function LinguagemCodigoProvider({ children }: { children: ReactNode }) {
  const [linguagem, escolher] = useState<LinguagemCodigo>('pseudocodigo')

  return <LinguagemCodigoContext.Provider value={{ linguagem, escolher }}>{children}</LinguagemCodigoContext.Provider>
}

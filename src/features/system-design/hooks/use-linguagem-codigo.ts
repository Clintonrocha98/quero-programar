import { useContext } from 'react'
import { LinguagemCodigoContext } from '@/features/system-design/contexts/linguagem-codigo-context'

export function useLinguagemCodigo() {
  const valor = useContext(LinguagemCodigoContext)

  if (!valor) {
    throw new Error('useLinguagemCodigo precisa de um LinguagemCodigoProvider acima.')
  }

  return valor
}

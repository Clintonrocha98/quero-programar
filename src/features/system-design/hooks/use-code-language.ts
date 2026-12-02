import { useContext } from 'react'
import { CodeLanguageContext } from '@/features/system-design/contexts/code-language-context'

export function useCodeLanguage() {
  const value = useContext(CodeLanguageContext)

  if (!value) {
    throw new Error('useLinguagemCodigo precisa de um LinguagemCodigoProvider acima.')
  }

  return value
}

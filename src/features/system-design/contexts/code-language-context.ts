import { createContext } from 'react'
import type { CodeLanguage } from '@/features/system-design/types/system-design'

interface CodeLanguageValue {
  language: CodeLanguage
  choose: (language: CodeLanguage) => void
}

export const CodeLanguageContext = createContext<CodeLanguageValue | null>(null)

import { useState, type ReactNode } from 'react'
import { CodeLanguageContext } from '@/features/system-design/contexts/code-language-context'
import type { CodeLanguage } from '@/features/system-design/types/system-design'

export function CodeLanguageProvider({ children }: { children: ReactNode }) {
  const [language, choose] = useState<CodeLanguage>('pseudocode')

  return <CodeLanguageContext.Provider value={{ language, choose }}>{children}</CodeLanguageContext.Provider>
}

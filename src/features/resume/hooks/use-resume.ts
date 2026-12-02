import { useContext } from 'react'
import { ResumeContext, type ResumeContextValue } from '@/features/resume/contexts/resume-context'

export function useResume(): ResumeContextValue {
  const context = useContext(ResumeContext)
  if (!context) {
    throw new Error('useCurriculo deve ser usado dentro de um CurriculoProvider')
  }
  return context
}

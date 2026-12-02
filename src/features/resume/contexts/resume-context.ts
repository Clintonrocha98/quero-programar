import { createContext, type Dispatch } from 'react'
import type { ResumeAction } from '@/features/resume/lib/resume-reducer'
import type { ValidationWarning, ResumeBuilderState } from '@/features/resume/types/resume'

export interface ResumeContextValue {
  state: ResumeBuilderState
  dispatch: Dispatch<ResumeAction>
  warnings: ValidationWarning[]
  draftSaved: boolean
}

export const ResumeContext = createContext<ResumeContextValue | null>(null)

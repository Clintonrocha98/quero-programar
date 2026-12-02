import { useEffect, useReducer, useState, type ReactNode } from 'react'
import { sampleState } from '@/features/resume/data/resume-sample'
import { resumeReducer } from '@/features/resume/lib/resume-reducer'
import { loadDraft, saveDraft } from '@/features/resume/lib/resume-storage'
import { validateResume } from '@/features/resume/lib/resume-validation'
import { ResumeContext, type ResumeContextValue } from '@/features/resume/contexts/resume-context'

interface ResumeProviderProps {
  children: ReactNode
}

export function ResumeProvider({ children }: ResumeProviderProps) {
  const [state, dispatch] = useReducer(resumeReducer, undefined, () => loadDraft() ?? sampleState())
  const [draftSaved, setDraftSaved] = useState(false)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDraftSaved(saveDraft(state))
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [state])

  const warnings = validateResume(state.data)

  const value: ResumeContextValue = { state, dispatch, warnings, draftSaved }

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
}

import type { ResumeBuilderState } from '@/features/resume/types/resume'

const STORAGE_KEY = 'qp:resume-draft:v1'
const LEGACY_STORAGE_KEY = 'qp:curriculo-rascunho:v1'

interface DraftPayload {
  version: 1
  state: ResumeBuilderState
}

type ReadPayload = { version?: unknown; state?: { data?: { header?: unknown } } } | null

export function loadDraft(): ResumeBuilderState | null {
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY)
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const payload = JSON.parse(raw) as ReadPayload

    if (payload?.version !== 1 || !payload.state?.data?.header) return null

    return payload.state as ResumeBuilderState
  } catch {
    return null
  }
}

export function saveDraft(state: ResumeBuilderState): boolean {
  try {
    const payload: DraftPayload = { version: 1, state }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    return true
  } catch {
    return false
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    return
  }
}

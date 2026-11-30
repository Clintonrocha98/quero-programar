import { createContext, type Dispatch } from 'react'
import type { CurriculoAction } from '@/features/curriculo/lib/curriculo-reducer'
import type { AvisoValidacao, CurriculoBuilderState } from '@/features/curriculo/types/curriculo'

export interface CurriculoContextValue {
  state: CurriculoBuilderState
  dispatch: Dispatch<CurriculoAction>
  avisos: AvisoValidacao[]
  rascunhoSalvo: boolean
}

export const CurriculoContext = createContext<CurriculoContextValue | null>(null)

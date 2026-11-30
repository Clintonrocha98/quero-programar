import { useEffect, useReducer, useState, type ReactNode } from 'react'
import { estadoDoModelo } from '@/features/curriculo/data/curriculo-modelo'
import { curriculoReducer } from '@/features/curriculo/lib/curriculo-reducer'
import { carregarRascunho, salvarRascunho } from '@/features/curriculo/lib/curriculo-storage'
import { validarCurriculo } from '@/features/curriculo/lib/curriculo-validation'
import { CurriculoContext, type CurriculoContextValue } from '@/features/curriculo/contexts/curriculo-context'

interface CurriculoProviderProps {
  children: ReactNode
}

export function CurriculoProvider({ children }: CurriculoProviderProps) {
  const [state, dispatch] = useReducer(
    curriculoReducer,
    undefined,
    () => carregarRascunho() ?? estadoDoModelo(),
  )
  const [rascunhoSalvo, setRascunhoSalvo] = useState(false)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setRascunhoSalvo(salvarRascunho(state))
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [state])

  const avisos = validarCurriculo(state.data)

  const value: CurriculoContextValue = { state, dispatch, avisos, rascunhoSalvo }

  return <CurriculoContext.Provider value={value}>{children}</CurriculoContext.Provider>
}

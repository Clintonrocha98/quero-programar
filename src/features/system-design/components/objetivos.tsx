import { ArrowDownRight } from 'lucide-react'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import type { Objetivo } from '@/features/system-design/types/system-design'

interface ObjetivosProps {
  objetivos: Objetivo[]
  totalPassos: number
}

export function Objetivos({ objetivos, totalPassos }: ObjetivosProps) {
  const { irPara } = usePassoCena(totalPassos)

  const verNaCena = (passo: number) => {
    irPara(passo - 1)
    document.getElementById('cena')?.scrollIntoView({ block: 'start' })
  }

  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {objetivos.map((objetivo) => (
        <li key={objetivo.texto}>
          <button
            type="button"
            onClick={() => verNaCena(objetivo.passo)}
            className="group flex h-full w-full items-start gap-3 rounded-lg border border-metal-700 bg-metal-900/50 px-4 py-3 text-left transition-colors hover:border-metal-500"
          >
            <span className="flex-1 text-metal-200">{objetivo.texto}</span>
            <span className="inline-flex flex-shrink-0 items-center gap-1 font-mono text-xs text-metal-400 transition-colors group-hover:text-steel-blue-light tabular-nums">
              passo {objetivo.passo}
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

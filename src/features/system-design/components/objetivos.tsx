import { useId } from 'react'
import { Check } from 'lucide-react'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import type { Objetivo } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

interface ObjetivosProps {
  objetivos: Objetivo[]
  totalPassos: number
  className?: string
}

export function Objetivos({ objetivos, totalPassos, className }: ObjetivosProps) {
  const { indice, irPara } = usePassoCena(totalPassos)
  const idTitulo = useId()

  return (
    <section aria-labelledby={idTitulo} className={className}>
      <h2 id={idTitulo} className="mb-2 font-mono text-[11px] uppercase text-metal-400">
        Você vai aprender
      </h2>
      <ul className="space-y-1 text-sm">
        {objetivos.map((objetivo) => {
          const feito = indice + 1 >= objetivo.passo

          return (
            <li key={objetivo.texto}>
              <button
                type="button"
                data-goal={objetivo.passo}
                onClick={() => irPara(objetivo.passo - 1)}
                className="group flex w-full gap-2 rounded-md px-1 py-1 text-left transition-colors hover:bg-metal-800"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border',
                    feito ? 'border-emerald-accent bg-emerald-accent/20 text-emerald-accent' : 'border-metal-600',
                  )}
                >
                  {feito && <Check className="h-3 w-3" />}
                </span>
                <span className={cn('flex-1', feito ? 'text-metal-200' : 'text-metal-400')}>{objetivo.texto}</span>
                <span className="shrink-0 font-mono text-xs text-metal-500 tabular-nums group-hover:text-steel-blue-light">
                  passo {objetivo.passo}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

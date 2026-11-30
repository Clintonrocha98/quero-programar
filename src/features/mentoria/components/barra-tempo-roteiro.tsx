import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { gsap } from '@/lib/gsap'
import { useStateMotion } from '@/hooks/use-state-motion'
import { ajudaRoteiro, type DuracaoSessao } from '@/features/mentoria/data/mentoria-roteiro'
import type { BlocoComFaixa } from '@/features/mentoria/lib/mentoria-roteiro'

interface BarraTempoRoteiroProps {
  faixas: BlocoComFaixa[]
  duracao: DuracaoSessao
  marcados: Record<string, boolean>
}

export function BarraTempoRoteiro({ faixas, duracao, marcados }: BarraTempoRoteiroProps) {
  const barraRef = useRef<HTMLDivElement>(null)

  useStateMotion(
    (instant) => {
      barraRef.current?.querySelectorAll<HTMLElement>('[data-minutes]').forEach((bloco) => {
        gsap.to(bloco, { flexGrow: Number(bloco.dataset.minutes), duration: instant ? 0 : 0.3, ease: 'power2.out' })
      })
    },
    { scope: barraRef, dependencies: [duracao] },
  )

  return (
    <div className="space-y-2">
      <p className="text-sm leading-relaxed text-metal-300">{ajudaRoteiro.marcar}</p>
      <div aria-hidden="true" className="space-y-1">
        <div ref={barraRef} className="flex h-6 gap-0.5 overflow-hidden rounded-md">
          {faixas.map(({ bloco }) => {
            const minutos = bloco.minutos[duracao]
            const marcado = !!marcados[bloco.id]

            return (
              <div
                key={bloco.id}
                data-minutes={minutos}
                className={cn(
                  'flex min-w-0 basis-0 items-center justify-center text-[11px] font-semibold tabular-nums',
                  'transition-[background-color,color] duration-300 ease-out motion-reduce:transition-none',
                  marcado ? 'bg-steel-blue-light text-metal-950' : 'bg-metal-700 text-metal-200',
                )}
              >
                {minutos}
              </div>
            )
          })}
        </div>
        <div className="flex justify-between text-xs text-metal-300">
          <span>0 min</span>
          <span>{duracao} min</span>
        </div>
      </div>
    </div>
  )
}

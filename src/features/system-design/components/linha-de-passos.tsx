import { ChevronLeft, ChevronRight } from 'lucide-react'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import type { Passo } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

interface LinhaDePassosProps {
  passos: readonly Passo[]
}

const botaoSeta =
  'grid h-8 w-8 place-items-center rounded-full border border-metal-600 text-metal-100 transition-colors hover:bg-metal-800 disabled:opacity-40 disabled:hover:bg-transparent'

export function LinhaDePassos({ passos }: LinhaDePassosProps) {
  const total = passos.length
  const { indice, irPara, avancar, voltar } = usePassoCena(total)

  return (
    <nav aria-label="Passos do tópico" className="shrink-0 rounded-xl border border-metal-700 bg-metal-900 px-5 py-3">
      <div className="hidden lg:block">
        <div className="mb-2 flex justify-between font-mono text-[11px] uppercase tracking-wide text-metal-400">
          <span>Neste tópico</span>
          <span>
            Passo {indice + 1} de {total}
          </span>
        </div>
        <ol className="flex items-start justify-between">
          {passos.map((passo, i) => (
            <li key={passo.id} className="relative flex flex-1 flex-col items-center">
              {i > 0 && (
                <span
                  className={cn(
                    'absolute right-1/2 top-3.5 h-0.5 w-full -translate-y-1/2',
                    i <= indice ? 'bg-metal-300' : 'bg-metal-700',
                  )}
                />
              )}
              <button
                type="button"
                onClick={() => irPara(i)}
                aria-current={i === indice ? 'step' : undefined}
                aria-label={`Passo ${i + 1}: ${passo.titulo}`}
                className={cn(
                  'relative z-10 grid h-7 w-7 place-items-center rounded-full border font-mono text-xs transition-colors',
                  i === indice
                    ? 'border-amber-accent bg-amber-accent text-metal-950'
                    : i < indice
                      ? 'border-metal-300 bg-metal-800 text-metal-100'
                      : 'border-metal-600 bg-metal-900 text-metal-400',
                )}
              >
                {i + 1}
              </button>
              <span className={cn('mt-1 text-xs', i === indice ? 'text-metal-100' : 'text-metal-500')}>
                {passo.curto ?? passo.id.split('-').join(' ')}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-center justify-between font-mono text-sm text-metal-100 lg:hidden">
        <button
          type="button"
          onClick={voltar}
          disabled={indice === 0}
          aria-label="Passo anterior"
          className={botaoSeta}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="tabular-nums">
          {indice + 1} / {total}
        </span>
        <button
          type="button"
          onClick={avancar}
          disabled={indice === total - 1}
          aria-label="Próximo passo"
          className={botaoSeta}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}

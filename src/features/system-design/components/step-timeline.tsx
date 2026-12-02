import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSceneStep } from '@/features/system-design/hooks/use-scene-step'
import type { Step } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

interface StepTimelineProps {
  steps: readonly Step[]
}

const arrowButton =
  'grid h-8 w-8 place-items-center rounded-full border border-metal-600 text-metal-100 transition-colors hover:bg-metal-800 disabled:opacity-40 disabled:hover:bg-transparent'

export function StepTimeline({ steps }: StepTimelineProps) {
  const total = steps.length
  const { index, goTo, goForward, goBack } = useSceneStep(total)

  return (
    <nav aria-label="Passos do tópico" className="shrink-0 rounded-xl border border-metal-700 bg-metal-900 px-5 py-3">
      <div className="hidden lg:block">
        <div className="mb-2 flex justify-between font-mono text-[11px] uppercase tracking-wide text-metal-400">
          <span>Neste tópico</span>
          <span>
            Passo {index + 1} de {total}
          </span>
        </div>
        <ol className="flex items-start justify-between">
          {steps.map((step, i) => (
            <li key={step.id} className="relative flex flex-1 flex-col items-center">
              {i > 0 && (
                <span
                  className={cn(
                    'absolute right-1/2 top-3.5 h-0.5 w-full -translate-y-1/2',
                    i <= index ? 'bg-metal-300' : 'bg-metal-700',
                  )}
                />
              )}
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === index ? 'step' : undefined}
                aria-label={`Passo ${i + 1}: ${step.title}`}
                className={cn(
                  'relative z-10 grid h-7 w-7 place-items-center rounded-full border font-mono text-xs transition-colors',
                  i === index
                    ? 'border-amber-accent bg-amber-accent text-metal-950'
                    : i < index
                      ? 'border-metal-300 bg-metal-800 text-metal-100'
                      : 'border-metal-600 bg-metal-900 text-metal-400',
                )}
              >
                {i + 1}
              </button>
              <span className={cn('mt-1 text-xs', i === index ? 'text-metal-100' : 'text-metal-500')}>
                {step.short ?? step.id.split('-').join(' ')}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-center justify-between font-mono text-sm text-metal-100 lg:hidden">
        <button
          type="button"
          onClick={goBack}
          disabled={index === 0}
          aria-label="Passo anterior"
          className={arrowButton}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="tabular-nums">
          {index + 1} / {total}
        </span>
        <button
          type="button"
          onClick={goForward}
          disabled={index === total - 1}
          aria-label="Próximo passo"
          className={arrowButton}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}

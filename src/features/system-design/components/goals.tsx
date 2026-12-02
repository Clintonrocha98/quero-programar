import { useId } from 'react'
import { Check } from 'lucide-react'
import { useSceneStep } from '@/features/system-design/hooks/use-scene-step'
import type { Goal } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

interface GoalsProps {
  goals: Goal[]
  totalSteps: number
  className?: string
}

export function Goals({ goals, totalSteps, className }: GoalsProps) {
  const { index, goTo } = useSceneStep(totalSteps)
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className={className}>
      <h2 id={titleId} className="mb-2 font-mono text-[11px] uppercase text-metal-400">
        Você vai aprender
      </h2>
      <ul className="space-y-1 text-sm">
        {goals.map((goal) => {
          const done = index + 1 >= goal.step

          return (
            <li key={goal.text}>
              <button
                type="button"
                data-goal={goal.step}
                onClick={() => goTo(goal.step - 1)}
                className="group flex w-full gap-2 rounded-md px-1 py-1 text-left transition-colors hover:bg-metal-800"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border',
                    done ? 'border-emerald-accent bg-emerald-accent/20 text-emerald-accent' : 'border-metal-600',
                  )}
                >
                  {done && <Check className="h-3 w-3" />}
                </span>
                <span className={cn('flex-1', done ? 'text-metal-200' : 'text-metal-400')}>{goal.text}</span>
                <span className="shrink-0 font-mono text-xs text-metal-500 tabular-nums group-hover:text-steel-blue-light">
                  passo {goal.step}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

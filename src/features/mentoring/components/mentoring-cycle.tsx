import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Repeat } from 'lucide-react'
import { cn } from '@/lib/utils'
import { gsap } from '@/lib/gsap'
import { spinOnce } from '@/lib/animations'
import { useEntranceMotion } from '@/hooks/use-entrance-motion'
import { templateGroups, templates } from '@/features/mentoring/data/mentoring-templates'
import { openFrequency } from '@/features/mentoring/data/mentoring-guides'

interface MentoringCycleProps {
  target: 'templates-page' | 'same-page'
  title?: string
}

function countTemplates(count: number) {
  return count === 1 ? '1 modelo' : `${count} modelos`
}

function Stages({ target }: Pick<MentoringCycleProps, 'target'>) {
  const listRef = useRef<HTMLOListElement>(null)

  useEntranceMotion(
    () => {
      const reveal = gsap.timeline({ scrollTrigger: { trigger: listRef.current, start: 'top 85%', once: true } })
      const fill = { duration: 0.3, ease: 'power2.out', stagger: 0.15 }
      reveal
        .from('[data-connector="y"]', { scaleY: 0, ...fill }, 0)
        .from('[data-connector="x"]', { scaleX: 0, ...fill }, 0)
        .add(spinOnce('[data-repeat]'), 0.45)
    },
    { scope: listRef },
  )

  return (
    <ol ref={listRef} className="grid gap-2 md:grid-cols-4 md:gap-4">
      {templateGroups.map((group, index) => {
        const count = templates.filter((template) => template.group === group.id).length
        const hasNext = index < templateGroups.length - 1
        const repeatingStage = group.id === 'sessao'
        const href = target === 'templates-page' ? `/mentoria/modelos#grupo-${group.id}` : `#grupo-${group.id}`
        const filling = 'absolute inset-0 bg-gradient-to-r from-steel-blue-light to-cyan-accent'

        return (
          <li key={group.id} className="relative">
            {hasNext && (
              <>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-2 left-[1.3125rem] w-0.5 overflow-hidden bg-metal-700 md:hidden',
                    repeatingStage ? 'top-[3.5rem]' : 'top-[2.75rem]',
                  )}
                >
                  <span data-connector="y" className={cn(filling, 'origin-top bg-gradient-to-b')} />
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -right-4 top-[1.3125rem] hidden h-0.5 overflow-hidden bg-metal-700 md:block',
                    repeatingStage ? 'left-[4.25rem]' : 'left-[2.75rem]',
                  )}
                >
                  <span data-connector="x" className={cn(filling, 'origin-left')} />
                </span>
              </>
            )}

            <Link
              to={href}
              className={cn(
                'flex gap-3 rounded-lg p-2 !no-underline transition-colors hover:bg-metal-800/40 md:flex-col',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light',
              )}
            >
              <span className="flex w-7 flex-shrink-0 flex-col items-center gap-1 md:w-auto md:flex-row md:gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-steel-blue-light/60 bg-metal-900 text-sm font-semibold tabular-nums text-metal-100">
                  {index + 1}
                </span>
                {repeatingStage && <Repeat data-repeat aria-hidden="true" className="h-4 w-4 text-cyan-accent" />}
              </span>
              <span className="flex min-w-0 flex-col gap-1 font-normal">
                <span className="font-semibold text-metal-100">{group.title}</span>
                <span className="text-sm leading-relaxed text-metal-300">{group.description}</span>
                {repeatingStage && <span className="text-sm leading-relaxed text-metal-300">{openFrequency}</span>}
                <span className="text-xs text-metal-300">{countTemplates(count)}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}

export function MentoringCycle({ target, title }: MentoringCycleProps) {
  if (!title) {
    return (
      <nav aria-label="Etapas da mentoria" className="not-prose my-8">
        <Stages target={target} />
      </nav>
    )
  }

  return (
    <section aria-labelledby="mentoring-cycle-title" className="not-prose space-y-4">
      <h2 id="mentoring-cycle-title" className="text-xl font-bold text-metal-100 sm:text-2xl">
        {title}
      </h2>
      <Stages target={target} />
    </section>
  )
}

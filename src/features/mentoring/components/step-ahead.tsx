import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { dropIn, fadeUp, growUp } from '@/lib/animations'
import { useEntranceMotion } from '@/hooks/use-entrance-motion'
import { stepAheadExamples, type Role } from '@/features/mentoring/data/mentoring-guides'

interface StepAheadProps {
  perspective: Role | 'neutral'
  layout?: 'stacked' | 'side-by-side'
  children?: ReactNode
  className?: string
}

const labelsByPerspective: Record<StepAheadProps['perspective'], { behind: string; ahead: string }> = {
  neutral: { behind: 'Quem está passando', ahead: 'Quem já passou' },
  mentor: { behind: 'Quem está passando', ahead: 'Você' },
  mentee: { behind: 'Você', ahead: 'Quem já passou' },
}

function Marker({ label, color }: { label: string; color: string }) {
  return (
    <span data-marker className="mb-2 flex items-start gap-1.5 pr-1 text-sm font-semibold leading-snug text-metal-100">
      <span className={cn('mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full', color)} />
      {label}
    </span>
  )
}

export function StepAhead({ perspective, layout = 'stacked', children, className }: StepAheadProps) {
  const [exampleId, setExampleId] = useState(stepAheadExamples[0].id)

  const example = stepAheadExamples.find((item) => item.id === exampleId) ?? stepAheadExamples[0]
  const labels = labelsByPerspective[perspective]
  const hasList = !!children
  const sideBySide = !hasList && layout === 'side-by-side'
  const figureRef = useRef<HTMLElement>(null)

  useEntranceMotion(
    () => {
      growUp('[data-step]', { stagger: 0.09 })
      dropIn('[data-marker]', { delay: 0.52 })
    },
    { scope: figureRef },
  )

  useEntranceMotion(
    () => {
      fadeUp('[data-example]')
    },
    { scope: figureRef, dependencies: [example.id] },
  )

  return (
    <figure
      ref={figureRef}
      className={cn(
        'not-prose my-8 grid gap-4',
        hasList && 'md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:grid-rows-[auto_auto_1fr] md:gap-x-12',
        sideBySide && 'md:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] md:grid-rows-[1fr_1fr] md:gap-x-12',
        className,
      )}
    >
      <div
        className={cn(
          'w-full',
          sideBySide ? 'max-w-[28rem] md:col-start-1 md:row-span-2 md:row-start-1 md:self-center' : 'max-w-[22rem]',
          hasList && 'md:col-start-1 md:row-start-1',
        )}
      >
        <div aria-hidden="true">
          <div className="grid grid-cols-3 items-end border-b border-metal-700">
            <div className="flex flex-col justify-end">
              <Marker label={labels.behind} color="bg-cyan-accent" />
              <div data-step className="h-[3.2rem] origin-bottom border-t-2 border-cyan-accent bg-metal-800 sm:h-16" />
            </div>
            <div className="flex flex-col justify-end">
              <Marker label={labels.ahead} color="bg-steel-blue-light" />
              <div
                data-step
                className="h-[5.6rem] origin-bottom border-t-2 border-steel-blue-light bg-metal-800 sm:h-28"
              />
            </div>
            <div
              data-step
              className="h-32 origin-bottom border-x-2 border-t-2 border-dashed border-metal-600 sm:h-40"
            />
          </div>
          <div className="grid grid-cols-3 pt-2 text-sm leading-snug text-metal-300">
            <span data-example className="pr-2">
              {example.behind}
            </span>
            <span data-example className="pr-2">
              {example.ahead}
            </span>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Exemplos por tema"
        className={cn(
          'flex flex-wrap gap-2',
          sideBySide ? 'md:col-start-2 md:row-start-1 md:self-end' : 'max-w-[22rem]',
          hasList && 'md:col-start-1 md:row-start-2',
        )}
      >
        {stepAheadExamples.map((item) => {
          const active = item.id === example.id

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setExampleId(item.id)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light',
                active
                  ? 'border-steel-blue bg-steel-blue/20 text-steel-blue-light'
                  : 'border-metal-700 bg-metal-800/50 text-metal-300 hover:border-metal-500 hover:text-metal-100',
              )}
            >
              {item.topic}
            </button>
          )
        })}
      </div>

      {hasList && (
        <div
          className="mentoria-lista order-last pt-4 text-metal-300 md:order-none md:col-start-2 md:row-span-3 md:row-start-1 md:self-center md:pt-0"
          data-layout="linhas"
          style={{ '--list-tone': 'var(--cyan-accent)' } as CSSProperties}
        >
          {children}
        </div>
      )}

      <figcaption
        aria-live="polite"
        className={cn(
          'text-base leading-relaxed text-metal-200',
          sideBySide ? 'max-w-md md:col-start-2 md:row-start-2 md:self-start md:text-lg' : 'max-w-[22rem]',
          hasList && 'md:col-start-1 md:row-start-3',
        )}
      >
        <span data-example className="block">
          {example.sentence}
        </span>
      </figcaption>
    </figure>
  )
}

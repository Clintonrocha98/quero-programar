import {
  Children,
  isValidElement,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { gsap } from '@/lib/gsap'
import { fadeUp } from '@/lib/animations'
import { useEntranceMotion } from '@/hooks/use-entrance-motion'
import { useStateMotion } from '@/hooks/use-state-motion'
import type { Role } from '@/features/mentoring/data/mentoring-guides'

type MomentId = 'before' | 'during' | 'after'

interface SessionMomentsProps {
  label: string
  tone?: Role
  children: ReactNode
}

interface SessionMomentProps {
  id: MomentId
  children: ReactNode
}

const momentLabels: Record<MomentId, string> = {
  before: 'Antes',
  during: 'Durante',
  after: 'Depois',
}

const progressByIndex = [0, 0.5, 1]

const colorByTone: Record<Role, string> = {
  mentor: 'var(--steel-blue-light)',
  mentee: 'var(--cyan-accent)',
}

export function SessionMoment({ children }: SessionMomentProps) {
  return <>{children}</>
}

export function SessionMoments({ label, tone = 'mentor', children }: SessionMomentsProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const rootRef = useRef<HTMLDivElement>(null)

  const moments = Children.toArray(children).filter(
    (child): child is ReactElement<SessionMomentProps> => isValidElement(child) && child.type === SessionMoment,
  )
  const lastIndex = moments.length - 1
  const previous = activeIndex > 0 ? moments[activeIndex - 1] : null
  const next = activeIndex < lastIndex ? moments[activeIndex + 1] : null
  const toneStyle = { '--list-tone': colorByTone[tone] } as CSSProperties

  const activate = (index: number) => {
    setActiveIndex(index)
    tabsRef.current[index]?.focus()
  }

  const navigateWithKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    const targets: Record<string, number> = {
      ArrowRight: activeIndex === lastIndex ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? lastIndex : activeIndex - 1,
      Home: 0,
      End: lastIndex,
    }
    const target = targets[event.key]

    if (target === undefined) {
      return
    }

    event.preventDefault()
    activate(target)
  }

  useStateMotion(
    (instant) => {
      gsap.to('[data-progress]', {
        scaleX: progressByIndex[activeIndex],
        duration: instant ? 0 : 0.3,
        ease: 'power2.out',
      })
    },
    { scope: rootRef, dependencies: [activeIndex] },
  )

  useEntranceMotion(
    () => {
      fadeUp('[role="tabpanel"]:not([hidden]) [data-panel]')
    },
    {
      scope: rootRef,
      dependencies: [activeIndex],
    },
  )

  return (
    <div ref={rootRef} className="not-prose my-6 rounded-lg border border-metal-700 bg-metal-900/40" style={toneStyle}>
      <div className="relative px-4 pt-5 sm:px-6">
        <div
          aria-hidden="true"
          className="absolute left-10 right-10 top-[2.375rem] h-0.5 bg-metal-700 sm:left-12 sm:right-12"
        >
          <div data-progress className="h-full w-full origin-left" style={{ backgroundColor: 'var(--tom-lista)' }} />
        </div>

        <div
          role="tablist"
          aria-label={label}
          onKeyDown={navigateWithKeyboard}
          className="relative grid grid-cols-3 items-center"
        >
          {moments.map((moment, index) => {
            const id = moment.props.id
            const active = index === activeIndex
            const reached = index <= activeIndex
            const isSession = id === 'during'

            return (
              <button
                key={id}
                ref={(element) => {
                  tabsRef.current[index] = element
                }}
                id={`momento-${id}-aba`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`momento-${id}-painel`}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'group flex flex-col items-center gap-2 rounded-lg px-1 py-1 text-sm font-semibold transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light',
                  index === 0 && 'items-start',
                  index === lastIndex && 'items-end',
                  active ? 'text-metal-100' : 'text-metal-300 hover:text-metal-100',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'block border-2 transition-colors duration-300 motion-reduce:transition-none',
                    isSession ? 'h-7 w-14 rounded-md' : 'h-7 w-7 rounded-full',
                    reached ? 'bg-metal-900' : 'border-metal-600 bg-metal-900',
                  )}
                  style={
                    reached
                      ? { borderColor: 'var(--tom-lista)', backgroundColor: active ? 'var(--tom-lista)' : undefined }
                      : undefined
                  }
                />
                {momentLabels[id]}
              </button>
            )
          })}
        </div>
      </div>

      {moments.map((moment, index) => {
        const id = moment.props.id
        const active = index === activeIndex

        return (
          <div
            key={id}
            id={`momento-${id}-painel`}
            role="tabpanel"
            aria-labelledby={`momento-${id}-aba`}
            tabIndex={0}
            hidden={!active}
            className="rounded-b-lg px-4 pb-4 pt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-steel-blue-light sm:px-6"
          >
            <div data-panel className="mentoria-lista space-y-4" data-layout="linhas">
              {moment.props.children}
            </div>
          </div>
        )
      })}

      <div className="flex flex-wrap justify-between gap-2 border-t border-metal-700/60 px-4 py-3 sm:px-6">
        {previous ? (
          <button
            type="button"
            onClick={() => setActiveIndex(activeIndex - 1)}
            className="inline-flex items-center gap-1 rounded text-sm font-medium text-steel-blue-light transition-colors hover:text-cyan-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Anterior: {momentLabels[previous.props.id]}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button
            type="button"
            onClick={() => setActiveIndex(activeIndex + 1)}
            className="inline-flex items-center gap-1 rounded text-sm font-medium text-steel-blue-light transition-colors hover:text-cyan-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light"
          >
            Próximo: {momentLabels[next.props.id]}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}

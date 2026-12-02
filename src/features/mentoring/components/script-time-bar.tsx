import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { gsap } from '@/lib/gsap'
import { useStateMotion } from '@/hooks/use-state-motion'
import { scriptHelp, type SessionDuration } from '@/features/mentoring/data/mentoring-script'
import type { BlockWithRange } from '@/features/mentoring/lib/mentoring-script'

interface ScriptTimeBarProps {
  ranges: BlockWithRange[]
  duration: SessionDuration
  checkedIds: Record<string, boolean>
}

export function ScriptTimeBar({ ranges, duration, checkedIds }: ScriptTimeBarProps) {
  const barRef = useRef<HTMLDivElement>(null)

  useStateMotion(
    (instant) => {
      barRef.current?.querySelectorAll<HTMLElement>('[data-minutes]').forEach((block) => {
        gsap.to(block, { flexGrow: Number(block.dataset.minutes), duration: instant ? 0 : 0.3, ease: 'power2.out' })
      })
    },
    { scope: barRef, dependencies: [duration] },
  )

  return (
    <div className="space-y-2">
      <p className="text-sm leading-relaxed text-metal-300">{scriptHelp.check}</p>
      <div aria-hidden="true" className="space-y-1">
        <div ref={barRef} className="flex h-6 gap-0.5 overflow-hidden rounded-md">
          {ranges.map(({ block }) => {
            const minutes = block.minutes[duration]
            const checked = !!checkedIds[block.id]

            return (
              <div
                key={block.id}
                data-minutes={minutes}
                className={cn(
                  'flex min-w-0 basis-0 items-center justify-center text-[11px] font-semibold tabular-nums',
                  'transition-[background-color,color] duration-300 ease-out motion-reduce:transition-none',
                  checked ? 'bg-steel-blue-light text-metal-950' : 'bg-metal-700 text-metal-200',
                )}
              >
                {minutes}
              </div>
            )
          })}
        </div>
        <div className="flex justify-between text-xs text-metal-300">
          <span>0 min</span>
          <span>{duration} min</span>
        </div>
      </div>
    </div>
  )
}

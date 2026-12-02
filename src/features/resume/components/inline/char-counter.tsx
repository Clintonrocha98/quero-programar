import { cn } from '@/lib/utils'

export interface CharCounterProps {
  current: number
  max?: number
  min?: number
}

export function CharCounter({ current, max, min }: CharCounterProps) {
  const outOfRange = (max !== undefined && current > max) || (min !== undefined && current > 0 && current < min)

  return (
    <span
      className={cn(
        'select-none text-[10px] font-sans tabular-nums',
        outOfRange ? 'text-amber-600' : 'text-neutral-400',
      )}
    >
      {max !== undefined ? `${current}/${max}` : current}
    </span>
  )
}

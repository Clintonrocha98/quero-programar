import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ItemControlsProps {
  onRemove?: () => void
  onMoveUp?: () => void
  onMoveDown?: () => void
  itemLabel: string
  className?: string
}

const buttonClasses =
  'rounded p-0.5 text-neutral-300 hover:bg-neutral-100 hover:text-neutral-700 disabled:pointer-events-none disabled:opacity-30'

export function ItemControls({ onRemove, onMoveUp, onMoveDown, itemLabel, className }: ItemControlsProps) {
  return (
    <span data-reveal className={cn('flex gap-0.5 font-sans', className)}>
      <button
        type="button"
        onClick={onMoveUp}
        disabled={!onMoveUp}
        aria-label={`Mover ${itemLabel} para cima`}
        className={buttonClasses}
      >
        <ChevronUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onMoveDown}
        disabled={!onMoveDown}
        aria-label={`Mover ${itemLabel} para baixo`}
        className={buttonClasses}
      >
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onRemove}
        disabled={!onRemove}
        aria-label={`Remover ${itemLabel}`}
        className={buttonClasses}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  )
}

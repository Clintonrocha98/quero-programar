import { useState, type KeyboardEvent, type Ref } from 'react'
import { cn } from '@/lib/utils'
import { CharCounter } from '@/features/resume/components/inline/char-counter'

export interface InlineTextareaProps {
  value: string
  onChange: (value: string) => void
  label: string
  placeholder?: string
  className?: string
  suggestedMax?: number
  suggestedMin?: number
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  inputRef?: Ref<HTMLTextAreaElement>
}

const typographyClasses = '[font:inherit] px-0.5 whitespace-pre-wrap'

const interactiveClasses =
  'rounded-sm border-0 bg-transparent outline-none hover:bg-neutral-100 focus:bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-neutral-300 placeholder:italic placeholder:text-neutral-400'

export function InlineTextarea({
  value,
  onChange,
  label,
  placeholder,
  className,
  suggestedMax,
  suggestedMin,
  onKeyDown,
  inputRef,
}: InlineTextareaProps) {
  const [focused, setFocused] = useState(false)

  const showCounter = focused && (suggestedMax !== undefined || suggestedMin !== undefined)

  return (
    <div className={cn('w-full', className)}>
      <div className="grid">
        <div aria-hidden="true" className={cn(typographyClasses, 'invisible [grid-area:1/1]')}>
          {value + ' '}
        </div>
        <textarea
          ref={inputRef}
          rows={1}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label={label}
          placeholder={placeholder}
          className={cn(typographyClasses, interactiveClasses, 'w-full resize-none overflow-hidden [grid-area:1/1]')}
        />
      </div>
      {showCounter && (
        <div className="flex justify-end">
          <CharCounter current={value.length} max={suggestedMax} min={suggestedMin} />
        </div>
      )}
    </div>
  )
}

import { cn } from '@/lib/utils'

export interface InlineTextProps {
  value: string
  onChange: (value: string) => void
  label: string
  placeholder?: string
  className?: string
  autoResize?: boolean
  warning?: boolean
}

const typographyClasses = '[font:inherit] px-0.5'

const interactiveClasses =
  'rounded-sm border-0 bg-transparent outline-none hover:bg-neutral-100 focus:bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-neutral-300 placeholder:italic placeholder:text-neutral-400'

const warningClasses = 'underline decoration-amber-500 decoration-wavy underline-offset-4'

export function InlineText({
  value,
  onChange,
  label,
  placeholder,
  className,
  autoResize = false,
  warning = false,
}: InlineTextProps) {
  if (autoResize) {
    return (
      <span className="relative inline-block align-baseline">
        <span aria-hidden="true" className={cn(typographyClasses, 'invisible whitespace-pre block')}>
          {value || placeholder || ' '}
        </span>
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={label}
          placeholder={placeholder}
          className={cn(
            typographyClasses,
            interactiveClasses,
            warning && warningClasses,
            'absolute inset-0 w-full',
            className,
          )}
        />
      </span>
    )
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={label}
      placeholder={placeholder}
      className={cn(typographyClasses, interactiveClasses, warning && warningClasses, 'block w-full', className)}
    />
  )
}

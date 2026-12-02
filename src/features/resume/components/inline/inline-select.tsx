import { cn } from '@/lib/utils'

export interface InlineSelectProps<T extends string> {
  value: T | ''
  options: readonly T[]
  onChange: (value: T | '') => void
  label: string
  placeholder?: string
  allowEmpty?: boolean
  className?: string
}

const fieldClasses =
  '[font:inherit] appearance-none cursor-pointer rounded-sm border-0 bg-transparent px-0.5 outline-none hover:bg-neutral-100 focus:bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-neutral-300'

export function InlineSelect<T extends string>({
  value,
  options,
  onChange,
  label,
  placeholder,
  allowEmpty = false,
  className,
}: InlineSelectProps<T>) {
  return (
    <span className="relative inline-block align-baseline">
      <span aria-hidden="true" className={cn(fieldClasses, className, 'invisible whitespace-pre block')}>
        {value || placeholder || ' '}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T | '')}
        aria-label={label}
        className={cn(fieldClasses, className, 'absolute inset-0 w-full')}
      >
        {allowEmpty && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </span>
  )
}

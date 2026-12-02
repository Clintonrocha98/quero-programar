import { InlineText } from '@/features/resume/components/inline/inline-text'
import { formatPhone } from '@/features/resume/lib/resume-format'

export interface InlinePhoneProps {
  value: string
  onChange: (value: string) => void
  label: string
  placeholder?: string
  className?: string
  autoResize?: boolean
}

export function InlinePhone({ value, onChange, label, placeholder, className, autoResize }: InlinePhoneProps) {
  return (
    <InlineText
      value={value}
      onChange={(newValue) => onChange(formatPhone(newValue))}
      label={label}
      placeholder={placeholder}
      className={className}
      autoResize={autoResize}
    />
  )
}

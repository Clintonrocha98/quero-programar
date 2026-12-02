import type { ReactNode } from 'react'

interface HighlightedFieldProps {
  children: ReactNode
}

export function HighlightedField({ children }: HighlightedFieldProps) {
  return <mark className="rounded bg-amber-accent/15 px-0.5 text-amber-accent">{children}</mark>
}

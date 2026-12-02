import type { ReactNode } from 'react'

interface CardListProps {
  variant: 'principle' | 'limit' | 'tip'
  children: ReactNode
}

export function CardList({ variant, children }: CardListProps) {
  return (
    <div className="mentoria-lista" data-layout="grade" data-tom={variant}>
      {children}
    </div>
  )
}

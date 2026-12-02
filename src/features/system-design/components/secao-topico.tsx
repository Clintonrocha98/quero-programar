import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SecaoTopicoProps {
  id: string
  titulo: string
  children: ReactNode
  prosa?: boolean
}

export function SecaoTopico({ id, titulo, children, prosa = false }: SecaoTopicoProps) {
  return (
    <section aria-labelledby={`${id}-titulo`} className="space-y-4">
      <h2 id={`${id}-titulo`} className="text-2xl font-bold text-metal-100">
        {titulo}
      </h2>
      <div
        className={cn(
          prosa &&
            'prose prose-invert prose-metal max-w-3xl space-y-4 prose-headings:text-metal-100 prose-p:text-metal-300 prose-strong:text-metal-100 prose-li:text-metal-300',
        )}
      >
        {children}
      </div>
    </section>
  )
}

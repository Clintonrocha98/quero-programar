import { Lightbulb, Sparkles, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Balao } from '@/features/system-design/types/system-design'

const estiloDoBalao: Record<Balao['tipo'], { rotulo: string; Icone: LucideIcon; cor: string }> = {
  'bom-saber': {
    rotulo: 'Bom saber',
    Icone: Lightbulb,
    cor: 'border-emerald-accent/30 bg-emerald-accent/10 text-emerald-accent',
  },
  'ideia-chave': {
    rotulo: 'Ideia-chave',
    Icone: Sparkles,
    cor: 'border-steel-blue/30 bg-steel-blue/10 text-steel-blue-light',
  },
}

export function BalaoDoPasso({ balao }: { balao: Balao }) {
  const { rotulo, Icone, cor } = estiloDoBalao[balao.tipo]

  return (
    <aside className={cn('flex gap-3 rounded-lg border p-3', cor)}>
      <Icone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="space-y-1">
        <p className="font-mono text-[11px] uppercase">{rotulo}</p>
        <p className="text-sm leading-relaxed text-metal-300">{balao.texto}</p>
      </div>
    </aside>
  )
}

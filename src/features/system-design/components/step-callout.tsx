import { Lightbulb, Sparkles, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Callout } from '@/features/system-design/types/system-design'

const calloutStyle: Record<Callout['kind'], { label: string; Icon: LucideIcon; color: string }> = {
  'good-to-know': {
    label: 'Bom saber',
    Icon: Lightbulb,
    color: 'border-emerald-accent/30 bg-emerald-accent/10 text-emerald-accent',
  },
  'key-idea': {
    label: 'Ideia-chave',
    Icon: Sparkles,
    color: 'border-steel-blue/30 bg-steel-blue/10 text-steel-blue-light',
  },
}

export function StepCallout({ callout }: { callout: Callout }) {
  const { label, Icon, color } = calloutStyle[callout.kind]

  return (
    <aside className={cn('flex gap-3 rounded-lg border p-3', color)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="space-y-1">
        <p className="font-mono text-[11px] uppercase">{label}</p>
        <p className="text-sm leading-relaxed text-metal-300">{callout.text}</p>
      </div>
    </aside>
  )
}

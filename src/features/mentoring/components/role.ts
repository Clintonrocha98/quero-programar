import type { Sender } from '@/features/mentoring/data/mentoring-templates'

interface RoleStyle {
  label: string
  text: string
  border: string
  leftBorder: string
  background: string
  point: string
}

export const roleStyle: Record<Sender, RoleStyle> = {
  mentor: {
    label: 'Quem mentora',
    text: 'text-steel-blue-light',
    border: 'border-steel-blue-light',
    leftBorder: 'border-l-steel-blue-light',
    background: 'bg-steel-blue/15',
    point: 'bg-steel-blue-light',
  },
  mentee: {
    label: 'Quem é mentorado',
    text: 'text-cyan-accent',
    border: 'border-cyan-accent',
    leftBorder: 'border-l-cyan-accent',
    background: 'bg-cyan-accent/10',
    point: 'bg-cyan-accent',
  },
  both: {
    label: 'Os dois',
    text: 'text-metal-200',
    border: 'border-metal-500',
    leftBorder: 'border-l-metal-500',
    background: 'bg-metal-800/60',
    point: 'bg-metal-200',
  },
}

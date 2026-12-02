import type { ComponentType } from 'react'
import { MentoringHowToMentor } from '@/features/mentoring/components/content/mentoring-how-to-mentor'
import { MentoringHowToBeMentored } from '@/features/mentoring/components/content/mentoring-how-to-be-mentored'
import { MentoringScript } from '@/features/mentoring/components/content/mentoring-script'
import { MentoringTemplates } from '@/features/mentoring/components/content/mentoring-templates'

interface MentoringPageEntry {
  title: string
  description: string
  Content: ComponentType
}

export const mentoringPages = {
  'como-mentorar': {
    title: 'Como mentorar',
    description: 'Um guia prático para você marcar sua primeira conversa de mentoria, mesmo sem ser sênior.',
    Content: MentoringHowToMentor,
  },
  'como-ser-mentorado': {
    title: 'Como ser mentorado',
    description: 'Como encontrar alguém, fazer o pedido certo e aproveitar cada conversa de mentoria.',
    Content: MentoringHowToBeMentored,
  },
  roteiro: {
    title: 'Roteiro da sessão',
    description:
      'Um roteiro em blocos para conduzir a primeira sessão e as conversas de acompanhamento, em 30 ou 60 minutos.',
    Content: MentoringScript,
  },
  modelos: {
    title: 'Modelos de mensagem',
    description: 'Mensagens prontas para pedir, oferecer, combinar, conduzir e encerrar uma mentoria.',
    Content: MentoringTemplates,
  },
} satisfies Record<string, MentoringPageEntry>

export type MentoringPageId = keyof typeof mentoringPages

export function isMentoringPage(id: string): id is MentoringPageId {
  return Object.prototype.hasOwnProperty.call(mentoringPages, id)
}

import type { ComponentType } from 'react'
import { MentoriaComoMentorar } from '@/features/mentoria/components/paginas/mentoria-como-mentorar'
import { MentoriaComoSerMentorado } from '@/features/mentoria/components/paginas/mentoria-como-ser-mentorado'
import { MentoriaRoteiro } from '@/features/mentoria/components/paginas/mentoria-roteiro'
import { MentoriaModelos } from '@/features/mentoria/components/paginas/mentoria-modelos'

interface PaginaMentoria {
  titulo: string
  descricao: string
  Conteudo: ComponentType
}

export const paginasMentoria = {
  'como-mentorar': {
    titulo: 'Como mentorar',
    descricao: 'Um guia prático para você marcar sua primeira conversa de mentoria, mesmo sem ser sênior.',
    Conteudo: MentoriaComoMentorar,
  },
  'como-ser-mentorado': {
    titulo: 'Como ser mentorado',
    descricao: 'Como encontrar alguém, fazer o pedido certo e aproveitar cada conversa de mentoria.',
    Conteudo: MentoriaComoSerMentorado,
  },
  roteiro: {
    titulo: 'Roteiro da sessão',
    descricao:
      'Um roteiro em blocos para conduzir a primeira sessão e as conversas de acompanhamento, em 30 ou 60 minutos.',
    Conteudo: MentoriaRoteiro,
  },
  modelos: {
    titulo: 'Modelos de mensagem',
    descricao: 'Mensagens prontas para pedir, oferecer, combinar, conduzir e encerrar uma mentoria.',
    Conteudo: MentoriaModelos,
  },
} satisfies Record<string, PaginaMentoria>

export type IdPaginaMentoria = keyof typeof paginasMentoria

export function ehPaginaMentoria(id: string): id is IdPaginaMentoria {
  return Object.prototype.hasOwnProperty.call(paginasMentoria, id)
}

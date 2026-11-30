// scripts/lib/rotas-seo.mjs importa este arquivo no Node, sem o alias @/. Use só dado e `import type`.
import type { Technology } from '@/types'

interface Tecnologia {
  titulo: string
  descricao: string
  cor: string
}

export const tecnologias = {
  javascript: {
    titulo: 'JavaScript',
    descricao: 'A linguagem da web, usada para criar sites interativos e aplicações web.',
    cor: 'bg-yellow-400',
  },
  html: {
    titulo: 'HTML',
    descricao: 'Linguagem de marcação usada para estruturar páginas na web, definindo o conteúdo e sua hierarquia.',
    cor: 'bg-orange-500',
  },
  css: {
    titulo: 'CSS',
    descricao: 'Linguagem de estilos utilizada para definir a aparência visual de páginas web estruturadas com HTML.',
    cor: 'bg-blue-500',
  },
  go: {
    titulo: 'Go',
    descricao: 'Linguagem moderna focada em simplicidade e eficiência para sistemas distribuídos.',
    cor: 'bg-cyan-500',
  },
  java: {
    titulo: 'Java',
    descricao: 'Linguagem robusta para aplicações empresariais, Android e sistemas de grande escala.',
    cor: 'bg-red-500',
  },
  php: {
    titulo: 'PHP',
    descricao: 'Linguagem para desenvolvimento web do lado do servidor, usada em WordPress e muito mais.',
    cor: 'bg-indigo-600',
  },
  python: {
    titulo: 'Python',
    descricao: 'Linguagem versátil usada em ciência de dados, automação, desenvolvimento web e mais.',
    cor: 'bg-blue-500',
  },
  typescript: {
    titulo: 'TypeScript',
    descricao: 'Superset do JavaScript que adiciona tipagem estática e outros recursos avançados.',
    cor: 'bg-blue-600',
  },
  web: {
    titulo: 'Desenvolvimento Web',
    descricao: 'Fundamentos e conceitos básicos para começar no desenvolvimento web.',
    cor: 'bg-green-500',
  },
} satisfies Record<string, Tecnologia>

export type IdTecnologia = keyof typeof tecnologias

export function ehTecnologia(id: string): id is IdTecnologia {
  return Object.prototype.hasOwnProperty.call(tecnologias, id)
}

export const cardsTecnologias: Technology[] = Object.entries(tecnologias).map(([id, tecnologia]) => ({
  id,
  name: tecnologia.titulo,
  description: tecnologia.descricao,
  color: tecnologia.cor,
  url: `/tecnologias/${id}`,
}))

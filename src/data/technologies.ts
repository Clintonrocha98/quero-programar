// scripts/lib/seo-routes.mjs imports this file in Node, without the @/ alias. Use only data and `import type`.
import type { Technology } from '@/types'

interface TechnologyEntry {
  title: string
  description: string
  color: string
}

export const technologies = {
  javascript: {
    title: 'JavaScript',
    description: 'A linguagem da web, usada para criar sites interativos e aplicações web.',
    color: 'bg-yellow-400',
  },
  html: {
    title: 'HTML',
    description: 'Linguagem de marcação usada para estruturar páginas na web, definindo o conteúdo e sua hierarquia.',
    color: 'bg-orange-500',
  },
  css: {
    title: 'CSS',
    description: 'Linguagem de estilos utilizada para definir a aparência visual de páginas web estruturadas com HTML.',
    color: 'bg-blue-500',
  },
  go: {
    title: 'Go',
    description: 'Linguagem moderna focada em simplicidade e eficiência para sistemas distribuídos.',
    color: 'bg-cyan-500',
  },
  java: {
    title: 'Java',
    description: 'Linguagem robusta para aplicações empresariais, Android e sistemas de grande escala.',
    color: 'bg-red-500',
  },
  php: {
    title: 'PHP',
    description: 'Linguagem para desenvolvimento web do lado do servidor, usada em WordPress e muito mais.',
    color: 'bg-indigo-600',
  },
  python: {
    title: 'Python',
    description: 'Linguagem versátil usada em ciência de dados, automação, desenvolvimento web e mais.',
    color: 'bg-blue-500',
  },
  typescript: {
    title: 'TypeScript',
    description: 'Superset do JavaScript que adiciona tipagem estática e outros recursos avançados.',
    color: 'bg-blue-600',
  },
  web: {
    title: 'Desenvolvimento Web',
    description: 'Fundamentos e conceitos básicos para começar no desenvolvimento web.',
    color: 'bg-green-500',
  },
} satisfies Record<string, TechnologyEntry>

export type TechnologyId = keyof typeof technologies

export function isTechnology(id: string): id is TechnologyId {
  return Object.prototype.hasOwnProperty.call(technologies, id)
}

export const technologyCards: Technology[] = Object.entries(technologies).map(([id, technology]) => ({
  id,
  name: technology.title,
  description: technology.description,
  color: technology.color,
  url: `/tecnologias/${id}`,
}))

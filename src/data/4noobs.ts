// scripts/lib/seo-routes.mjs imports this file in Node, without the @/ alias. Use only data and `import type`.
interface FourNoobsCategory {
  title: string
  description: string
  color: string
}

export const fourNoobsCategories = {
  linguagens: {
    title: 'Linguagens',
    description: 'Repositórios de linguagens de programação desenvolvidos pela comunidade.',
    color: 'bg-blue-500',
  },
  frameworks: {
    title: 'Frameworks e Bibliotecas',
    description: 'Repositórios sobre frameworks e bibliotecas criados pela comunidade.',
    color: 'bg-green-500',
  },
  ferramentas: {
    title: 'Ferramentas',
    description: 'Repositórios sobre ferramentas do dia a dia criados pela comunidade.',
    color: 'bg-orange-500',
  },
  'banco-de-dados': {
    title: 'Bancos de Dados',
    description: 'Repositórios de bancos de dados da comunidade para você aprender como modelar informações.',
    color: 'bg-indigo-500',
  },
  'sistemas-operacionais': {
    title: 'Sistemas Operacionais',
    description: 'Repositórios com tutoriais e dicas sobre sistemas operacionais mantidos pela comunidade.',
    color: 'bg-stone-500',
  },
  design: {
    title: 'Design',
    description: 'Repositórios voltados para a área de design focados no desenvolvedor.',
    color: 'bg-pink-500',
  },
  paradigmas: {
    title: 'Paradigmas',
    description: 'Repositórios sobre conceitos bases e paradigmas de programação.',
    color: 'bg-purple-500',
  },
  diversos: {
    title: 'Diversos',
    description: 'Repositórios de temas diversos que compõem a cultura do desenvolvimento.',
    color: 'bg-yellow-500',
  },
  certificacoes: {
    title: 'Certificações',
    description: 'Repositórios com estudos preparatórios para as principais certificações.',
    color: 'bg-cyan-500',
  },
} satisfies Record<string, FourNoobsCategory>

export type FourNoobsCategoryId = keyof typeof fourNoobsCategories

export function isFourNoobsCategory(id: string): id is FourNoobsCategoryId {
  return Object.prototype.hasOwnProperty.call(fourNoobsCategories, id)
}

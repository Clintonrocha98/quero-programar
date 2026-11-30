// scripts/lib/rotas-seo.mjs importa este arquivo no Node, sem o alias @/. Use só dado e `import type`.
interface Categoria4Noobs {
  titulo: string
  descricao: string
  cor: string
}

export const categorias4Noobs = {
  linguagens: {
    titulo: 'Linguagens',
    descricao: 'Repositórios de linguagens de programação desenvolvidos pela comunidade.',
    cor: 'bg-blue-500',
  },
  frameworks: {
    titulo: 'Frameworks e Bibliotecas',
    descricao: 'Repositórios sobre frameworks e bibliotecas criados pela comunidade.',
    cor: 'bg-green-500',
  },
  ferramentas: {
    titulo: 'Ferramentas',
    descricao: 'Repositórios sobre ferramentas do dia a dia criados pela comunidade.',
    cor: 'bg-orange-500',
  },
  'banco-de-dados': {
    titulo: 'Bancos de Dados',
    descricao: 'Repositórios de bancos de dados da comunidade para você aprender como modelar informações.',
    cor: 'bg-indigo-500',
  },
  'sistemas-operacionais': {
    titulo: 'Sistemas Operacionais',
    descricao: 'Repositórios com tutoriais e dicas sobre sistemas operacionais mantidos pela comunidade.',
    cor: 'bg-stone-500',
  },
  design: {
    titulo: 'Design',
    descricao: 'Repositórios voltados para a área de design focados no desenvolvedor.',
    cor: 'bg-pink-500',
  },
  paradigmas: {
    titulo: 'Paradigmas',
    descricao: 'Repositórios sobre conceitos bases e paradigmas de programação.',
    cor: 'bg-purple-500',
  },
  diversos: {
    titulo: 'Diversos',
    descricao: 'Repositórios de temas diversos que compõem a cultura do desenvolvimento.',
    cor: 'bg-yellow-500',
  },
  certificacoes: {
    titulo: 'Certificações',
    descricao: 'Repositórios com estudos preparatórios para as principais certificações.',
    cor: 'bg-cyan-500',
  },
} satisfies Record<string, Categoria4Noobs>

export type IdCategoria4Noobs = keyof typeof categorias4Noobs

export function ehCategoria4Noobs(id: string): id is IdCategoria4Noobs {
  return Object.prototype.hasOwnProperty.call(categorias4Noobs, id)
}

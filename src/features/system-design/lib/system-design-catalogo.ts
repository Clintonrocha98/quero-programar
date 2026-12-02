import {
  modulosSystemDesign,
  topicosPlanejadosSystemDesign,
  topicosSystemDesign,
  type IdModuloSystemDesign,
  type IdNivelSystemDesign,
  type SlugTopicoSystemDesign,
} from '@/data/system-design'

export interface GrupoTopicos {
  modulo: IdModuloSystemDesign
  titulo: string
  publicados: SlugTopicoSystemDesign[]
  planejados: string[]
}

const ordemModulos = Object.keys(modulosSystemDesign) as IdModuloSystemDesign[]

export const topicosEmOrdem = (Object.keys(topicosSystemDesign) as SlugTopicoSystemDesign[]).sort(
  (a, b) => ordemModulos.indexOf(topicosSystemDesign[a].modulo) - ordemModulos.indexOf(topicosSystemDesign[b].modulo),
)

export const gruposTopicos: GrupoTopicos[] = ordemModulos.map((modulo) => ({
  modulo,
  titulo: modulosSystemDesign[modulo],
  publicados: topicosEmOrdem.filter((slug) => topicosSystemDesign[slug].modulo === modulo),
  planejados: topicosPlanejadosSystemDesign
    .filter((planejado) => planejado.modulo === modulo)
    .map((planejado) => planejado.titulo),
}))

export function proximoTopico(slug: SlugTopicoSystemDesign): SlugTopicoSystemDesign | undefined {
  return topicosEmOrdem[topicosEmOrdem.indexOf(slug) + 1]
}

export function primeiroTopicoDoNivel(nivel: IdNivelSystemDesign): SlugTopicoSystemDesign | undefined {
  return topicosEmOrdem.find((slug) => topicosSystemDesign[slug].nivel === nivel)
}

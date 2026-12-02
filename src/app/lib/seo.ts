import { categorias4Noobs, ehCategoria4Noobs } from '@/data/4noobs'
import { ehTecnologia, tecnologias } from '@/data/tecnologias'
import { ehTopicoSystemDesign, topicosSystemDesign } from '@/data/system-design'
import seoData from '@/data/seo.json'

export interface SeoMeta {
  titulo: string
  descricao: string
  secao: string
}

const rotasEstaticas = seoData.rotas as Record<string, SeoMeta | undefined>

export const NOME_SITE = seoData.site.nome

export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://quero-programar.pages.dev').replace(/\/+$/, '')

export const SEO_PADRAO: SeoMeta = {
  titulo: seoData.rotas['/'].titulo,
  descricao: seoData.site.descricao,
  secao: seoData.rotas['/'].secao,
}

/** Monta o titulo da aba a partir do titulo curto da pagina. */
export function montarTitulo(titulo: string): string {
  return titulo === NOME_SITE ? titulo : `${titulo} | ${NOME_SITE}`
}

function normalizarRota(pathname: string): string {
  const semBarraFinal = pathname.replace(/\/+$/, '')
  return semBarraFinal === '' ? '/' : semBarraFinal.toLowerCase()
}

function extrairId(rota: string, prefixo: string): string | null {
  if (!rota.startsWith(prefixo)) {
    return null
  }

  const id = rota.slice(prefixo.length)
  return id === '' || id.includes('/') ? null : id
}

/** Resolve os metadados de SEO de qualquer rota do site. */
export function resolverSeo(pathname: string): SeoMeta {
  const rota = normalizarRota(pathname)

  const estatica = rotasEstaticas[rota]
  if (estatica) {
    return estatica
  }

  const idTecnologia = extrairId(rota, '/tecnologias/')
  if (idTecnologia && ehTecnologia(idTecnologia)) {
    const tecnologia = tecnologias[idTecnologia]
    return {
      titulo: tecnologia.titulo,
      descricao: tecnologia.descricao,
      secao: 'Tecnologias',
    }
  }

  const idCategoria = extrairId(rota, '/he4rt/4noobs/')
  if (idCategoria && ehCategoria4Noobs(idCategoria)) {
    const categoria = categorias4Noobs[idCategoria]
    return {
      titulo: `${categoria.titulo} 4Noobs`,
      descricao: categoria.descricao,
      secao: 'He4rt 4Noobs',
    }
  }

  const slugTopico = extrairId(rota, '/system-design/')
  if (slugTopico && ehTopicoSystemDesign(slugTopico)) {
    const topico = topicosSystemDesign[slugTopico]
    return {
      titulo: topico.titulo,
      descricao: topico.descricao,
      secao: 'System Design',
    }
  }

  return SEO_PADRAO
}

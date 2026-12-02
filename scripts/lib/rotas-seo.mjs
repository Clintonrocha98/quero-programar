import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fourNoobsCategories } from '../../src/data/4noobs.ts'
import { systemDesignTopics } from '../../src/data/system-design.ts'
import { technologies } from '../../src/data/technologies.ts'

const RAIZ = new URL('../../', import.meta.url).pathname

function carregarEnv(arquivo) {
  if (!existsSync(arquivo)) {
    return
  }

  for (const linha of readFileSync(arquivo, 'utf8').split('\n')) {
    const par = /^\s*([\w.-]+)\s*=\s*(.*)$/.exec(linha)

    if (par && !par[1].startsWith('#')) {
      process.env[par[1]] ??= par[2].trim().replace(/^["']|["']$/g, '')
    }
  }
}

carregarEnv(join(RAIZ, '.env'))

const seoData = JSON.parse(readFileSync(join(RAIZ, 'src/data/seo.json'), 'utf8'))

export const SITE = seoData.site

export const SITE_URL = (process.env.VITE_SITE_URL ?? 'https://quero-programar.pages.dev').replace(/\/+$/, '')

/** Converte o caminho da rota no nome de arquivo usado pela imagem OG. */
export function slugDaRota(caminho) {
  return caminho === '/' ? 'home' : caminho.replace(/^\//, '').replace(/\//g, '-')
}

/** Monta o titulo da aba a partir do titulo curto da pagina. */
export function montarTitulo(titulo) {
  return titulo === SITE.nome ? titulo : `${titulo} | ${SITE.nome}`
}

/** Lista todas as rotas do site com seus metadados de SEO. */
export function listarRotas() {
  const estaticas = Object.entries(seoData.rotas).map(([caminho, meta]) => ({ caminho, ...meta }))

  const rotasTecnologias = Object.entries(technologies).map(([id, tecnologia]) => ({
    caminho: `/tecnologias/${id}`,
    titulo: tecnologia.title,
    descricao: tecnologia.description,
    secao: 'Tecnologias',
  }))

  const rotasCategorias = Object.entries(fourNoobsCategories).map(([id, categoria]) => ({
    caminho: `/he4rt/4noobs/${id}`,
    titulo: `${categoria.title} 4Noobs`,
    descricao: categoria.description,
    secao: 'He4rt 4Noobs',
  }))

  const rotasSystemDesign = Object.entries(systemDesignTopics).map(([slug, topico]) => ({
    caminho: `/system-design/${slug}`,
    titulo: topico.title,
    descricao: topico.description,
    secao: 'System Design',
  }))

  return [...estaticas, ...rotasTecnologias, ...rotasCategorias, ...rotasSystemDesign].map((rota) => ({
    ...rota,
    slug: slugDaRota(rota.caminho),
    tituloCompleto: montarTitulo(rota.titulo),
    url: `${SITE_URL}${rota.caminho}`,
    urlImagem: `${SITE_URL}/og/${slugDaRota(rota.caminho)}.png`,
  }))
}

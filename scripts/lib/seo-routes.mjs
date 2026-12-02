import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fourNoobsCategories } from '../../src/data/4noobs.ts'
import { systemDesignTopics } from '../../src/data/system-design.ts'
import { technologies } from '../../src/data/technologies.ts'

const ROOT = new URL('../../', import.meta.url).pathname

function loadEnv(file) {
  if (!existsSync(file)) {
    return
  }

  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const pair = /^\s*([\w.-]+)\s*=\s*(.*)$/.exec(line)

    if (pair && !pair[1].startsWith('#')) {
      process.env[pair[1]] ??= pair[2].trim().replace(/^["']|["']$/g, '')
    }
  }
}

loadEnv(join(ROOT, '.env'))

const seoData = JSON.parse(readFileSync(join(ROOT, 'src/data/seo.json'), 'utf8'))

export const SITE = seoData.site

export const SITE_URL = (process.env.VITE_SITE_URL ?? 'https://quero-programar.pages.dev').replace(/\/+$/, '')

export function routeSlug(path) {
  return path === '/' ? 'home' : path.replace(/^\//, '').replace(/\//g, '-')
}

export function buildTitle(title) {
  return title === SITE.name ? title : `${title} | ${SITE.name}`
}

export function listRoutes() {
  const staticRoutes = Object.entries(seoData.routes).map(([path, meta]) => ({ path, ...meta }))

  const technologyRoutes = Object.entries(technologies).map(([id, technology]) => ({
    path: `/tecnologias/${id}`,
    title: technology.title,
    description: technology.description,
    section: 'Tecnologias',
  }))

  const categoryRoutes = Object.entries(fourNoobsCategories).map(([id, category]) => ({
    path: `/he4rt/4noobs/${id}`,
    title: `${category.title} 4Noobs`,
    description: category.description,
    section: 'He4rt 4Noobs',
  }))

  const systemDesignRoutes = Object.entries(systemDesignTopics).map(([slug, topic]) => ({
    path: `/system-design/${slug}`,
    title: topic.title,
    description: topic.description,
    section: 'System Design',
  }))

  return [...staticRoutes, ...technologyRoutes, ...categoryRoutes, ...systemDesignRoutes].map((route) => ({
    ...route,
    slug: routeSlug(route.path),
    fullTitle: buildTitle(route.title),
    url: `${SITE_URL}${route.path}`,
    imageUrl: `${SITE_URL}/og/${routeSlug(route.path)}.png`,
  }))
}

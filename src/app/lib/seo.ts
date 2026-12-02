import { fourNoobsCategories, isFourNoobsCategory } from '@/data/4noobs'
import { isTechnology, technologies } from '@/data/technologies'
import { isSystemDesignTopic, systemDesignTopics } from '@/data/system-design'
import seoData from '@/data/seo.json'

export interface SeoMeta {
  title: string
  description: string
  section: string
}

const staticRoutes = seoData.routes as Record<string, SeoMeta | undefined>

export const SITE_NAME = seoData.site.name

export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://quero-programar.pages.dev').replace(/\/+$/, '')

export const DEFAULT_SEO: SeoMeta = {
  title: seoData.routes['/'].title,
  description: seoData.site.description,
  section: seoData.routes['/'].section,
}

export function buildTitle(title: string): string {
  return title === SITE_NAME ? title : `${title} | ${SITE_NAME}`
}

function normalizeRoute(pathname: string): string {
  const withoutTrailingSlash = pathname.replace(/\/+$/, '')
  return withoutTrailingSlash === '' ? '/' : withoutTrailingSlash.toLowerCase()
}

function extractId(route: string, prefix: string): string | null {
  if (!route.startsWith(prefix)) {
    return null
  }

  const id = route.slice(prefix.length)
  return id === '' || id.includes('/') ? null : id
}

export function resolveSeo(pathname: string): SeoMeta {
  const route = normalizeRoute(pathname)

  const staticRoute = staticRoutes[route]
  if (staticRoute) {
    return staticRoute
  }

  const technologyId = extractId(route, '/tecnologias/')
  if (technologyId && isTechnology(technologyId)) {
    const technology = technologies[technologyId]
    return {
      title: technology.title,
      description: technology.description,
      section: 'Tecnologias',
    }
  }

  const categoryId = extractId(route, '/he4rt/4noobs/')
  if (categoryId && isFourNoobsCategory(categoryId)) {
    const category = fourNoobsCategories[categoryId]
    return {
      title: `${category.title} 4Noobs`,
      description: category.description,
      section: 'He4rt 4Noobs',
    }
  }

  const topicSlug = extractId(route, '/system-design/')
  if (topicSlug && isSystemDesignTopic(topicSlug)) {
    const topic = systemDesignTopics[topicSlug]
    return {
      title: topic.title,
      description: topic.description,
      section: 'System Design',
    }
  }

  return DEFAULT_SEO
}

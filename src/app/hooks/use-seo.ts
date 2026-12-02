import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL, buildTitle, resolveSeo } from '@/app/lib/seo'

function defineContent(selector: string, value: string): void {
  document.querySelector(selector)?.setAttribute('content', value)
}

export function useSeo(): void {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = resolveSeo(pathname)
    const fullTitle = buildTitle(title)
    const url = `${SITE_URL}${pathname}`

    document.title = fullTitle
    defineContent('meta[name="description"]', description)
    defineContent('meta[property="og:title"]', fullTitle)
    defineContent('meta[property="og:description"]', description)
    defineContent('meta[property="og:url"]', url)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  }, [pathname])
}

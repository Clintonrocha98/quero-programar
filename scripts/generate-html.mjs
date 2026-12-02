import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { SITE, SITE_URL, listRoutes } from './lib/seo-routes.mjs'

const ROOT = new URL('../', import.meta.url).pathname
const DIST = join(ROOT, 'dist')
const MARKER = /<!--seo-->[\s\S]*?<!--\/seo-->/

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function buildTags(route) {
  const title = escapeHtml(route.fullTitle)
  const description = escapeHtml(route.description)

  return [
    '<!--seo-->',
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${route.url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escapeHtml(SITE.name)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:url" content="${route.url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${route.imageUrl}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${title}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    '<!--/seo-->',
  ].join('\n  ')
}

function filePath(route) {
  return route.path === '/' ? join(DIST, 'index.html') : join(DIST, `${route.path.slice(1)}.html`)
}

function buildSitemap(routes) {
  const urls = routes.map((route) => `  <url>\n    <loc>${route.url}</loc>\n  </url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

function buildRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8')

if (!MARKER.test(template)) {
  throw new Error('Marcador <!--seo--> nao encontrado em dist/index.html')
}

const routes = listRoutes()

for (const route of routes) {
  const html = template.replace(MARKER, buildTags(route))
  const file = filePath(route)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

writeFileSync(join(DIST, 'sitemap.xml'), buildSitemap(routes))
writeFileSync(join(DIST, 'robots.txt'), buildRobots())

console.log(`html: ${routes.length} paginas, sitemap.xml e robots.txt gerados em dist`)

import { Resvg } from '@resvg/resvg-js'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import satori from 'satori'
import { SITE, SITE_URL, listRoutes } from './lib/seo-routes.mjs'

const ROOT = new URL('../', import.meta.url).pathname
const OUTPUT_DIR = join(ROOT, 'dist/og')
const WIDTH = 1200
const HEIGHT = 630

const COLOR = {
  background: '#0a0a0f',
  card: '#111118',
  border: '#2a2a38',
  title: '#e8e8f0',
  text: '#9d9db0',
  muted: '#5a5a6e',
  accent: '#6b8fc5',
  cyan: '#22d3ee',
}

const fonts = [
  {
    name: 'Inter',
    data: readFileSync(join(ROOT, 'scripts/og/fonts/inter-400.ttf')),
    weight: 400,
    style: 'normal',
  },
  {
    name: 'Inter',
    data: readFileSync(join(ROOT, 'scripts/og/fonts/inter-700.ttf')),
    weight: 700,
    style: 'normal',
  },
]

const box = (style, children) => ({ type: 'div', props: { style, children } })

function truncate(text, limit) {
  return text.length <= limit ? text : `${text.slice(0, limit - 1).trimEnd()}…`
}

function titleSize(title) {
  if (title.length <= 22) return 82
  if (title.length <= 42) return 66
  return 54
}

function buildCard(route) {
  return box(
    {
      display: 'flex',
      width: '100%',
      height: '100%',
      backgroundColor: COLOR.background,
      backgroundImage: `radial-gradient(circle at 12% 0%, rgba(74,111,165,0.28), rgba(10,10,15,0) 58%)`,
      padding: 56,
      boxSizing: 'border-box',
      fontFamily: 'Inter',
    },
    [
      box(
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          backgroundColor: COLOR.card,
          border: `1px solid ${COLOR.border}`,
          borderRadius: 24,
          padding: 64,
          boxSizing: 'border-box',
        },
        [
          box({ display: 'flex', flexDirection: 'column' }, [
            box(
              {
                display: 'flex',
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: COLOR.accent,
              },
              route.section,
            ),
            box(
              {
                display: 'flex',
                marginTop: 28,
                fontSize: titleSize(route.title),
                fontWeight: 700,
                lineHeight: 1.15,
                color: COLOR.title,
              },
              truncate(route.title, 72),
            ),
            box(
              {
                display: 'flex',
                marginTop: 26,
                fontSize: 28,
                lineHeight: 1.45,
                color: COLOR.text,
              },
              truncate(route.description, 155),
            ),
          ]),
          box(
            {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: `1px solid ${COLOR.border}`,
              marginTop: 32,
              paddingTop: 30,
            },
            [
              box({ display: 'flex', alignItems: 'center' }, [
                box(
                  {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    backgroundImage: `linear-gradient(135deg, ${COLOR.accent}, ${COLOR.cyan})`,
                    color: COLOR.background,
                    fontSize: 24,
                    fontWeight: 700,
                  },
                  '</>',
                ),
                box(
                  {
                    display: 'flex',
                    marginLeft: 20,
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLOR.title,
                  },
                  SITE.name,
                ),
              ]),
              box({ display: 'flex', fontSize: 24, color: COLOR.muted }, SITE_URL.replace(/^https?:\/\//, '')),
            ],
          ),
        ],
      ),
    ],
  )
}

async function renderImage(route) {
  const svg = await satori(buildCard(route), { width: WIDTH, height: HEIGHT, fonts: fonts })
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng()
  writeFileSync(join(OUTPUT_DIR, `${route.slug}.png`), png)
}

const routes = listRoutes()
mkdirSync(OUTPUT_DIR, { recursive: true })
await Promise.all(routes.map(renderImage))
console.log(`og: ${routes.length} imagens geradas em dist/og`)

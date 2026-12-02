import { ehTopicoSystemDesign, type SlugTopicoSystemDesign } from '@/data/system-design'

const CHAVE = 'qp:system-design-lidos:v1'

const ouvintes = new Set<() => void>()
let lidos = carregarLidos()

function carregarLidos(): ReadonlySet<SlugTopicoSystemDesign> {
  try {
    const salvo: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')

    if (!Array.isArray(salvo)) return new Set()

    return new Set(
      salvo.filter((slug): slug is SlugTopicoSystemDesign => typeof slug === 'string' && ehTopicoSystemDesign(slug)),
    )
  } catch {
    return new Set()
  }
}

export function lerTopicosLidos(): ReadonlySet<SlugTopicoSystemDesign> {
  return lidos
}

export function assinarTopicosLidos(ouvinte: () => void): () => void {
  ouvintes.add(ouvinte)
  return () => {
    ouvintes.delete(ouvinte)
  }
}

export function marcarTopicoLido(slug: SlugTopicoSystemDesign): void {
  if (lidos.has(slug)) return

  lidos = new Set([...lidos, slug])
  ouvintes.forEach((ouvinte) => ouvinte())

  try {
    localStorage.setItem(CHAVE, JSON.stringify([...lidos]))
  } catch {
    return
  }
}

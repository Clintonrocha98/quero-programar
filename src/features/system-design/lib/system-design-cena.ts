import type {
  Cena,
  Conexao,
  Entidade,
  Fluxo,
  Passo,
  TipoEntidade,
  TipoTrecho,
} from '@/features/system-design/types/system-design'

interface DefinicaoCena<E extends string, C extends string> {
  entidades: Record<E, Entidade>
  conexoes: Record<C, Conexao<NoInfer<E>>>
  passos: [Passo<NoInfer<E>, NoInfer<C>>, ...Passo<NoInfer<E>, NoInfer<C>>[]]
}

// Os ids vêm só das chaves de `entidades` e `conexoes`. Um id errado num passo quebra o tsc.
export function definirCena<E extends string, C extends string>(cena: DefinicaoCena<E, C>): Cena {
  return cena
}

export interface MudancaPasso {
  sinal: '+' | '−'
  rotulo: string
}

export function mudancasDoPasso(cena: Cena, indice: number): MudancaPasso[] {
  const atual = cena.passos[indice]
  const anterior = cena.passos[indice - 1]

  if (!atual || !anterior) {
    return []
  }

  const entidades = Object.entries(cena.entidades)
  const entraram = entidades.filter(([id]) => atual.visiveis.includes(id) && !anterior.visiveis.includes(id))
  const sairam = entidades.filter(([id]) => !atual.visiveis.includes(id) && anterior.visiveis.includes(id))

  return [
    ...entraram.map(([, entidade]) => ({ sinal: '+' as const, rotulo: entidade.rotulo })),
    ...sairam.map(([, entidade]) => ({ sinal: '−' as const, rotulo: entidade.rotulo })),
  ]
}

export const UNIDADE = 56

const COSSENO_ISOMETRICO = 0.866

export function projetar(g: [number, number], altura = 0): { x: number; y: number } {
  const [gx, gy] = g

  return {
    x: (gx - gy) * COSSENO_ISOMETRICO * UNIDADE,
    y: (gx + gy) * 0.5 * UNIDADE - altura * UNIDADE,
  }
}

/** `base` é o `y` da pílula do rótulo, embaixo da forma. `topo` é o da pílula do passo, em cima. */
export const encaixesPorTipo: Record<TipoEntidade, { base: number; topo: number }> = {
  cliente: { base: 70, topo: -72 },
  dns: { base: 56, topo: -78 },
  balanceador: { base: 62, topo: -60 },
  servidor: { base: 60, topo: -96 },
  servico: { base: 58, topo: -80 },
  banco: { base: 48, topo: -106 },
  fila: { base: 63, topo: -66 },
  worker: { base: 58, topo: -80 },
}

const MARGEM_LATERAL = 120
const MARGEM_SUPERIOR = 180
const MARGEM_INFERIOR = 100

export function viewBoxDaCena(cena: Cena): string {
  const pontos = Object.values(cena.entidades).map((entidade) => projetar(entidade.g))
  const xs = pontos.map((ponto) => ponto.x)
  const ys = pontos.map((ponto) => ponto.y)
  const minX = Math.min(...xs) - MARGEM_LATERAL
  const minY = Math.min(...ys) - MARGEM_SUPERIOR
  const largura = Math.max(...xs) + MARGEM_LATERAL - minX
  const altura = Math.max(...ys) + MARGEM_INFERIOR - minY

  return `${minX} ${minY} ${largura} ${altura}`
}

export interface Trecho<E extends string = string> {
  de: E
  para: E
  tipo: TipoTrecho
}

export function trechosDoFluxo<E extends string>(fluxo: Fluxo<E>): Trecho<E>[] {
  const ida = fluxo.rota.slice(1).map((para, posicao) => [fluxo.rota[posicao] ?? para, para] as const)
  const vistos = new Set<string>()

  const trechos = ida.map(([de, para]): Trecho<E> => {
    const ehResposta = fluxo.resposta === true || vistos.has(`${para}>${de}`)
    vistos.add(`${de}>${para}`)

    return { de, para, tipo: ehResposta ? 'resposta' : 'requisicao' }
  })

  if (!fluxo.idaEVolta) {
    return trechos
  }

  const volta = [...trechos].reverse().map(({ de, para }): Trecho<E> => ({ de: para, para: de, tipo: 'resposta' }))

  return [...trechos, ...volta]
}

export interface TrechoDoPasso extends Trecho {
  chave: string
  fluxo: number
}

export function trechosDoPasso(passo: Passo | undefined): TrechoDoPasso[] {
  return (passo?.fluxos ?? []).flatMap((fluxo, posicao) =>
    trechosDoFluxo(fluxo).map((trecho, ordem) => ({ ...trecho, fluxo: posicao, chave: `${posicao}-${ordem}` })),
  )
}

export interface RotuloDePasso {
  chave: string
  entidade: string
  texto: string
}

/** Uma pílula por par de entidade e texto: passos com o mesmo texto mostram a mesma pílula, sem piscar. */
export function rotulosDaCena(cena: Cena): RotuloDePasso[] {
  const rotulos = new Map<string, RotuloDePasso>()

  for (const passo of cena.passos) {
    for (const [entidade, texto] of Object.entries(passo.rotulos ?? {})) {
      const par = `${entidade}\n${texto ?? ''}`

      if (texto && !rotulos.has(par)) {
        rotulos.set(par, { chave: `${entidade}-${rotulos.size}`, entidade, texto })
      }
    }
  }

  return [...rotulos.values()]
}

export function partesDaMetrica(valor: string): { numero: number; sufixo: string } | null {
  const partes = /^(\d+)(?!\d|[.,]\d)(.*)$/.exec(valor)

  return partes ? { numero: Number(partes[1]), sufixo: partes[2] ?? '' } : null
}

export interface Seta {
  chave: string
  x: number
  y: number
  angulo: number
}

const AFASTAMENTO_SETA = 7

function setaEntre(de: Entidade, para: Entidade, chave: string): Seta {
  const origem = projetar(de.g)
  const destino = projetar(para.g)
  const angulo = Math.atan2(destino.y - origem.y, destino.x - origem.x)

  return {
    chave,
    x: (origem.x + destino.x) / 2 + Math.sin(angulo) * AFASTAMENTO_SETA,
    y: (origem.y + destino.y) / 2 - Math.cos(angulo) * AFASTAMENTO_SETA,
    angulo: (angulo * 180) / Math.PI,
  }
}

/** As setas mostram a direção de cada fluxo. Sem animação, elas bastam para ler o passo. */
export function setasDoPasso(cena: Cena, indice: number): Seta[] {
  const setas = new Map<string, Seta>()

  for (const fluxo of cena.passos[indice]?.fluxos ?? []) {
    for (const { de, para } of trechosDoFluxo(fluxo)) {
      const chave = `${de}>${para}`
      const entidadeOrigem = cena.entidades[de]
      const entidadeDestino = cena.entidades[para]

      if (entidadeOrigem && entidadeDestino && !setas.has(chave)) {
        setas.set(chave, setaEntre(entidadeOrigem, entidadeDestino, chave))
      }
    }
  }

  return [...setas.values()]
}

export function conexoesAtivas(cena: Cena, indice: number): Set<string> {
  const setas = new Set(setasDoPasso(cena, indice).map((seta) => seta.chave))

  return new Set(
    Object.entries(cena.conexoes)
      .filter(([, conexao]) => setas.has(`${conexao.de}>${conexao.para}`) || setas.has(`${conexao.para}>${conexao.de}`))
      .map(([id]) => id),
  )
}

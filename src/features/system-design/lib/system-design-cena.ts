import type {
  Cena,
  Conexao,
  Entidade,
  Fluxo,
  Passo,
  PassoDoTipo,
  Rotulo,
  TipoEntidade,
  TipoPasso,
  TipoTrecho,
  TomRotulo,
} from '@/features/system-design/types/system-design'
import type { Ponto } from '@/features/system-design/lib/system-design-silhueta'

type EtapaDoArco = 'inicio' | Exclude<TipoPasso, 'resumo'> | 'fim'

// O arco: contexto+ → tecnica* → (problema solucao?)* → resumo. `never` quer dizer que o passo não pode vir ali.
type ProximaEtapa<S extends EtapaDoArco, T extends TipoPasso> = S extends 'inicio'
  ? T extends 'contexto'
    ? T
    : never
  : S extends 'fim'
    ? never
    : T extends 'resumo'
      ? 'fim'
      : S extends 'contexto'
        ? T extends 'contexto' | 'tecnica' | 'problema'
          ? T
          : never
        : S extends 'tecnica'
          ? T extends 'tecnica' | 'problema'
            ? T
            : never
          : S extends 'problema'
            ? T extends 'problema' | 'solucao'
              ? T
              : never
            : T extends 'problema'
              ? T
              : never

type ErroDoArco<
  T extends readonly TipoPasso[],
  S extends EtapaDoArco = 'inicio',
  N extends unknown[] = [unknown],
> = T extends readonly [infer A extends TipoPasso, ...infer R extends TipoPasso[]]
  ? [ProximaEtapa<S, A>] extends [never]
    ? S extends 'inicio'
      ? 'o primeiro passo precisa ser um contexto'
      : `passo ${N['length']}: '${A}' não pode vir depois de '${S extends 'fim' ? 'resumo' : S}'`
    : ErroDoArco<R, ProximaEtapa<S, A>, [...N, unknown]>
  : S extends 'fim'
    ? never
    : 'o último passo precisa ser um resumo'

type ArcoValido<T extends readonly TipoPasso[]> = [ErroDoArco<T>] extends [never]
  ? unknown
  : { erroDoArco: ErroDoArco<T> }

interface DefinicaoCena<E extends string, C extends string, T extends readonly TipoPasso[]> {
  entidades: Record<E, Entidade>
  conexoes: Record<C, Conexao<NoInfer<E>>>
  passos: { [I in keyof T]: PassoDoTipo<T[I], NoInfer<E>, NoInfer<C>> }
}

// Os ids vêm só das chaves de `entidades` e `conexoes`, e a ordem dos `tipo` segue o arco. Um erro em qualquer um quebra o tsc.
export function definirCena<E extends string, C extends string, const T extends readonly [TipoPasso, ...TipoPasso[]]>(
  cena: DefinicaoCena<E, C, T> & ArcoValido<T>,
): Cena {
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

// No desktop a câmera fica longe e os nós ficam mais afastados. No celular, isso só encolheria as formas sob as pílulas.
const CAMERAS = {
  longe: { espacamento: 1.75, lateral: 200, superior: 260, inferior: 170 },
  perto: { espacamento: 1.15, lateral: 120, superior: 180, inferior: 100 },
}

export type Camera = keyof typeof CAMERAS

/**
 * Posição do nó num passo. `posicoes` do passo vale sobre o `g` da entidade.
 * O espaçamento afasta os nós sem mudar o tamanho das formas.
 */
export function posicaoNoPasso(cena: Cena, id: string, indice: number, camera: Camera): Ponto | undefined {
  const entidade = cena.entidades[id]

  if (!entidade) {
    return undefined
  }

  const { espacamento } = CAMERAS[camera]
  const [x, y] = cena.passos[indice]?.posicoes?.[id] ?? entidade.g
  return projetar([x * espacamento, y * espacamento])
}

export function linhaDaConexao(cena: Cena, id: string, indice: number, camera: Camera) {
  const conexao = cena.conexoes[id]
  const de = conexao && posicaoNoPasso(cena, conexao.de, indice, camera)
  const para = conexao && posicaoNoPasso(cena, conexao.para, indice, camera)

  return de && para ? { de, para, meio: { x: (de.x + para.x) / 2, y: (de.y + para.y) / 2 } } : undefined
}

export const caminhoDaLinha = (de: Ponto, para: Ponto) => `M ${de.x} ${de.y} L ${para.x} ${para.y}`
export const translacao = ({ x, y }: Ponto) => `translate(${x} ${y})`

export function viewBoxDaCena(cena: Cena, indice: number, camera: Camera): string {
  const margem = CAMERAS[camera]
  const pontos = Object.keys(cena.entidades).flatMap((id) => posicaoNoPasso(cena, id, indice, camera) ?? [])
  const xs = pontos.map((ponto) => ponto.x)
  const ys = pontos.map((ponto) => ponto.y)
  const minX = Math.min(...xs) - margem.lateral
  const minY = Math.min(...ys) - margem.superior
  const largura = Math.max(...xs) + margem.lateral - minX
  const altura = Math.max(...ys) + margem.inferior - minY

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
  alvo: string
  texto: string
  tom?: TomRotulo
}

const lerRotulo = (rotulo: Rotulo): { texto: string; tom?: TomRotulo } =>
  typeof rotulo === 'string' ? { texto: rotulo } : rotulo

const parDoRotulo = (alvo: string, { texto, tom }: { texto: string; tom?: TomRotulo }) =>
  `${alvo}\n${texto}\n${tom ?? ''}`

/** Uma pílula por alvo, texto e tom: passos com o mesmo rótulo mostram a mesma pílula, sem piscar. */
export function rotulosDaCena(cena: Cena): RotuloDePasso[] {
  const rotulos = new Map<string, RotuloDePasso>()

  for (const passo of cena.passos) {
    for (const [alvo, rotulo] of Object.entries(passo.rotulos ?? {})) {
      const par = rotulo && parDoRotulo(alvo, lerRotulo(rotulo))

      if (rotulo && par && !rotulos.has(par)) {
        rotulos.set(par, { chave: `${alvo}-${rotulos.size}`, alvo, ...lerRotulo(rotulo) })
      }
    }
  }

  return [...rotulos.values()]
}

export function rotulosDoPasso(rotulos: RotuloDePasso[], passo: Passo | undefined): RotuloDePasso[] {
  return rotulos.filter((rotulo) => {
    const doPasso = passo?.rotulos?.[rotulo.alvo]
    return doPasso !== undefined && parDoRotulo(rotulo.alvo, lerRotulo(doPasso)) === parDoRotulo(rotulo.alvo, rotulo)
  })
}

export function emAlerta(passo: Passo, id: string): boolean {
  const rotulo = passo.rotulos?.[id]
  return rotulo !== undefined && lerRotulo(rotulo).tom === 'alerta'
}

export function partesDaMetrica(valor: string): { numero: number; sufixo: string } | null {
  const partes = /^(\d+)(?!\d|[.,]\d)(.*)$/.exec(valor)

  return partes ? { numero: Number(partes[1]), sufixo: partes[2] ?? '' } : null
}

export interface Seta {
  chave: string
  de: string
  para: string
  origem: { x: number; y: number }
  destino: { x: number; y: number }
  angulo: number
}

function setaEntre(de: string, para: string, origem: Ponto, destino: Ponto): Seta {
  return {
    chave: `${de}>${para}`,
    de,
    para,
    origem,
    destino,
    angulo: (Math.atan2(destino.y - origem.y, destino.x - origem.x) * 180) / Math.PI,
  }
}

/** Cada seta fica na ponta do destino e mostra a direção do fluxo. Sem animação, elas bastam para ler o passo. */
export function setasDoPasso(cena: Cena, indice: number, camera: Camera = 'longe'): Seta[] {
  const setas = new Map<string, Seta>()

  for (const fluxo of cena.passos[indice]?.fluxos ?? []) {
    for (const { de, para } of trechosDoFluxo(fluxo)) {
      const chave = `${de}>${para}`
      const origem = posicaoNoPasso(cena, de, indice, camera)
      const destino = posicaoNoPasso(cena, para, indice, camera)

      if (origem && destino && !setas.has(chave)) {
        setas.set(chave, setaEntre(de, para, origem, destino))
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

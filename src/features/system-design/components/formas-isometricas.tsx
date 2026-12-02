import type { ReactNode } from 'react'
import { Box, Cog, Globe, Shuffle, type LucideIcon } from 'lucide-react'
import { UNIDADE, projetar } from '@/features/system-design/lib/system-design-cena'
import type { TipoEntidade, TomRotulo } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

export const CONTORNO = '#0b0e12'
const ESPESSURA = 2.2
const ESCALA_FACE = 40
export const FONTE_PILULA = 12.5

interface Cores {
  topo: string
  esquerda: string
  frente: string
  direita: string
}

type Ponto3d = [number, number, number]

const pontos = (lista: Ponto3d[]) =>
  lista
    .map(([gx, gy, altura]) => {
      const { x, y } = projetar([gx, gy], altura)
      return `${x},${y}`
    })
    .join(' ')

const eixoX = projetar([1, 0])
const eixoY = projetar([0, 1])

// Uma unidade da grade vale ESCALA_FACE unidades locais dentro destas matrizes.
function matrizDoTopo(altura: number) {
  const { x, y } = projetar([0, 0], altura)
  const escala = 1 / ESCALA_FACE
  return `matrix(${eixoX.x * escala} ${eixoX.y * escala} ${eixoY.x * escala} ${eixoY.y * escala} ${x} ${y})`
}

function matrizDaFaceEsquerda(inicio: Ponto3d) {
  const { x, y } = projetar([inicio[0], inicio[1]], inicio[2])
  const escala = 1 / ESCALA_FACE
  return `matrix(${eixoX.x * escala} ${eixoX.y * escala} 0 ${UNIDADE * escala} ${x} ${y})`
}

const caixa = (meiaLargura: number, meiaProfundidade: number): [number, number][] => [
  [-meiaLargura, -meiaProfundidade],
  [meiaLargura, -meiaProfundidade],
  [meiaLargura, meiaProfundidade],
  [-meiaLargura, meiaProfundidade],
]

const hexagono = (raio: number): [number, number][] =>
  Array.from({ length: 6 }, (_, lado) => [raio * Math.cos((Math.PI / 3) * lado), raio * Math.sin((Math.PI / 3) * lado)])

function Prisma({
  base,
  altura,
  z0 = 0,
  cores,
}: {
  base: [number, number][]
  altura: number
  z0?: number
  cores: Cores
}) {
  // Só as faces viradas para quem olha (frente da projeção) são desenhadas, da mais funda para a mais próxima.
  const faces = base
    .map((inicio, posicao) => {
      const fim = base[(posicao + 1) % base.length] ?? inicio
      const meioX = (inicio[0] + fim[0]) / 2
      const meioY = (inicio[1] + fim[1]) / 2
      const lado = meioX - meioY
      const cor = lado > 0.15 ? cores.direita : lado < -0.15 ? cores.esquerda : cores.frente
      return { inicio, fim, profundidade: meioX + meioY, cor }
    })
    .filter((face) => face.profundidade > 0.01)
    .sort((a, b) => a.profundidade - b.profundidade)

  return (
    <g stroke={CONTORNO} strokeWidth={ESPESSURA} strokeLinejoin="round">
      {faces.map(({ inicio, fim, cor }) => (
        <polygon
          key={`${inicio[0]},${inicio[1]}`}
          fill={cor}
          points={pontos([
            [inicio[0], inicio[1], z0],
            [fim[0], fim[1], z0],
            [fim[0], fim[1], z0 + altura],
            [inicio[0], inicio[1], z0 + altura],
          ])}
        />
      ))}
      <polygon fill={cores.topo} points={pontos(base.map(([gx, gy]) => [gx, gy, z0 + altura]))} />
    </g>
  )
}

function PrismaComIcone({
  base,
  altura,
  cores,
  Icone,
  tamanho,
}: {
  base: [number, number][]
  altura: number
  cores: Cores
  Icone: LucideIcon
  tamanho: number
}) {
  return (
    <g>
      <Prisma base={base} altura={altura} cores={cores} />
      <g transform={matrizDoTopo(altura)}>
        <Icone x={-tamanho / 2} y={-tamanho / 2} width={tamanho} height={tamanho} color={CONTORNO} strokeWidth={2.4} />
      </g>
    </g>
  )
}

function Cilindro({ rx, altura, cores }: { rx: number; altura: number; cores: { topo: string; corpo: string } }) {
  const ry = rx * 0.577
  const faixa = (y: number) => `M ${-rx} ${y} A ${rx} ${ry} 0 0 0 ${rx} ${y}`

  return (
    <g stroke={CONTORNO} strokeWidth={ESPESSURA} strokeLinejoin="round">
      <path
        fill={cores.corpo}
        d={`M ${-rx} 0 L ${-rx} ${-altura} L ${rx} ${-altura} L ${rx} 0 A ${rx} ${ry} 0 0 1 ${-rx} 0 Z`}
      />
      <path fill="none" strokeWidth={1.6} d={faixa(-altura / 3)} />
      <path fill="none" strokeWidth={1.6} d={faixa((-2 * altura) / 3)} />
      <ellipse cx={0} cy={-altura} rx={rx} ry={ry} fill={cores.topo} />
    </g>
  )
}

function Laptop() {
  const teclado = 0.27
  const tela = teclado + 0.78

  return (
    <g>
      <Prisma
        base={caixa(1.1, 0.95)}
        altura={0.22}
        cores={{ topo: '#e9e0d0', esquerda: '#cfc4b2', frente: '#c2b6a3', direita: '#aa9d89' }}
      />
      <Prisma
        base={caixa(0.62, 0.42)}
        altura={0.05}
        z0={0.22}
        cores={{ topo: '#d7dbe2', esquerda: '#9aa3b2', frente: '#8a93a3', direita: '#7a8292' }}
      />
      <polygon
        points={pontos([
          [-0.45, -0.25, teclado],
          [0.45, -0.25, teclado],
          [0.45, 0.25, teclado],
          [-0.45, 0.25, teclado],
        ])}
        fill="#b9bfca"
        stroke={CONTORNO}
        strokeWidth={1}
      />
      <polygon
        points={pontos([
          [-0.62, -0.42, teclado],
          [0.62, -0.42, teclado],
          [0.62, -0.42, tela],
          [-0.62, -0.42, tela],
        ])}
        fill="#2a2f38"
        stroke={CONTORNO}
        strokeWidth={ESPESSURA}
        strokeLinejoin="round"
      />
      <polygon
        points={pontos([
          [-0.52, -0.42, teclado + 0.08],
          [0.52, -0.42, teclado + 0.08],
          [0.52, -0.42, tela - 0.08],
          [-0.52, -0.42, tela - 0.08],
        ])}
        fill="#ede9fe"
      />
      <polygon
        points={pontos([
          [-0.42, -0.42, teclado + 0.42],
          [0.3, -0.42, teclado + 0.42],
          [0.3, -0.42, teclado + 0.6],
          [-0.42, -0.42, teclado + 0.6],
        ])}
        fill="#a78bfa"
      />
    </g>
  )
}

function Servidor() {
  const meia = 0.8
  const altura = 1.05

  return (
    <g>
      <Prisma
        base={caixa(meia, meia)}
        altura={altura}
        cores={{ topo: '#cfe0f7', esquerda: '#9dbde8', frente: '#8aaedf', direita: '#6f93c6' }}
      />
      <g transform={matrizDaFaceEsquerda([-meia, meia, altura])}>
        {[8, 20].map((y) => (
          <g key={y}>
            <rect x={10} y={y} width={44} height={8} rx={3} fill="#e8f0fb" stroke={CONTORNO} strokeWidth={1.6} />
            <circle cx={50} cy={y + 4} r={1.6} className="fill-emerald-accent" />
          </g>
        ))}
      </g>
    </g>
  )
}

function Fila() {
  const meiaLargura = 1.2
  const meiaProfundidade = 0.55
  const altura = 0.5
  const divisorias = [1, 2, 3, 4].map((parte) => -meiaLargura + (2 * meiaLargura * parte) / 5)

  return (
    <g>
      <Prisma
        base={caixa(meiaLargura, meiaProfundidade)}
        altura={altura}
        cores={{ topo: '#f3c98b', esquerda: '#d9a45c', frente: '#cc9850', direita: '#b07e3a' }}
      />
      <g stroke={CONTORNO} strokeWidth={1.6} strokeLinecap="round">
        {divisorias.map((gx) => {
          const chao = projetar([gx, meiaProfundidade])
          const teto = projetar([gx, meiaProfundidade], altura)
          return <line key={gx} x1={chao.x} y1={chao.y} x2={teto.x} y2={teto.y} />
        })}
      </g>
    </g>
  )
}

const formaPorTipo: Record<TipoEntidade, ReactNode> = {
  cliente: <Laptop />,
  dns: (
    <PrismaComIcone
      base={hexagono(0.9)}
      altura={0.72}
      cores={{ topo: '#fde4a8', esquerda: '#f6c768', frente: '#efb64c', direita: '#d0952f' }}
      Icone={Globe}
      tamanho={32}
    />
  ),
  balanceador: (
    <PrismaComIcone
      base={caixa(0.85, 0.85)}
      altura={0.45}
      cores={{ topo: '#b8f1f8', esquerda: '#72d6e8', frente: '#5cc6da', direita: '#3fa6bb' }}
      Icone={Shuffle}
      tamanho={36}
    />
  ),
  servidor: <Servidor />,
  servico: (
    <PrismaComIcone
      base={caixa(0.75, 0.75)}
      altura={0.8}
      cores={{ topo: '#d5dbe5', esquerda: '#a9b4c4', frente: '#98a3b4', direita: '#7d8899' }}
      Icone={Box}
      tamanho={30}
    />
  ),
  banco: <Cilindro rx={44} altura={62} cores={{ topo: '#d6f7e7', corpo: '#86dfb6' }} />,
  fila: <Fila />,
  worker: (
    <PrismaComIcone
      base={caixa(0.75, 0.75)}
      altura={0.8}
      cores={{ topo: '#ddd3fb', esquerda: '#b9a6f2', frente: '#ab96ec', direita: '#8f78d6' }}
      Icone={Cog}
      tamanho={30}
    />
  ),
}

export function BaseEntidade({ alerta = false }: { alerta?: boolean }) {
  return (
    <polygon
      points={pontos([
        [-1.25, -1.25, 0],
        [1.25, -1.25, 0],
        [1.25, 1.25, 0],
        [-1.25, 1.25, 0],
      ])}
      strokeWidth={alerta ? 3 : 1.5}
      className={cn(
        'transition-[fill,stroke] duration-300',
        alerta ? 'fill-rose-accent/20 stroke-rose-accent' : 'fill-emerald-accent/[0.08] stroke-emerald-accent/[0.33]',
      )}
    />
  )
}

export function FormaEntidade({ tipo }: { tipo: TipoEntidade }) {
  return <>{formaPorTipo[tipo]}</>
}

const fundoDoTom: Record<TomRotulo, string> = { alerta: 'fill-rose-accent', ok: 'fill-emerald-accent' }

interface PilulaProps {
  x: number
  y: number
  texto: string
  destaque?: boolean
  tom?: TomRotulo
}

export function Pilula({ x, y, texto, destaque = false, tom }: PilulaProps) {
  const largura = texto.length * 7.4 + 22

  return (
    <g
      className={cn(
        '[scale:var(--escala-pilula,1)] [transform-box:fill-box]',
        destaque ? 'origin-bottom' : 'origin-top',
      )}
    >
      <rect
        x={x - largura / 2}
        y={y - 13}
        width={largura}
        height={26}
        rx={13}
        className={tom ? fundoDoTom[tom] : destaque ? 'fill-amber-accent' : 'fill-metal-100'}
        stroke={CONTORNO}
        strokeWidth={2}
      />
      <text
        x={x}
        y={y + 4.5}
        textAnchor="middle"
        fill={CONTORNO}
        fontSize={FONTE_PILULA}
        className="font-mono font-semibold"
      >
        {texto}
      </text>
    </g>
  )
}

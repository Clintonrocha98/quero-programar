import type { ReactNode } from 'react'
import { Box, Cog, Globe, Shuffle, type LucideIcon } from 'lucide-react'
import { UNIT, project } from '@/features/system-design/lib/system-design-scene'
import type { EntityKind, LabelTone } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

export const OUTLINE = '#0b0e12'
const THICKNESS = 2.2
const FACE_SCALE = 40
export const PILL_FONT = 12.5

interface Colors {
  top: string
  left: string
  front: string
  right: string
}

type Point3d = [number, number, number]

const points = (list: Point3d[]) =>
  list
    .map(([gx, gy, height]) => {
      const { x, y } = project([gx, gy], height)
      return `${x},${y}`
    })
    .join(' ')

const axisX = project([1, 0])
const axisY = project([0, 1])

// One grid unit is FACE_SCALE local units in these matrices.
function topMatrix(height: number) {
  const { x, y } = project([0, 0], height)
  const scale = 1 / FACE_SCALE
  return `matrix(${axisX.x * scale} ${axisX.y * scale} ${axisY.x * scale} ${axisY.y * scale} ${x} ${y})`
}

function leftFaceMatrix(start: Point3d) {
  const { x, y } = project([start[0], start[1]], start[2])
  const scale = 1 / FACE_SCALE
  return `matrix(${axisX.x * scale} ${axisX.y * scale} 0 ${UNIT * scale} ${x} ${y})`
}

const box = (halfWidth: number, halfDepth: number): [number, number][] => [
  [-halfWidth, -halfDepth],
  [halfWidth, -halfDepth],
  [halfWidth, halfDepth],
  [-halfWidth, halfDepth],
]

const hexagon = (radius: number): [number, number][] =>
  Array.from({ length: 6 }, (_, side) => [
    radius * Math.cos((Math.PI / 3) * side),
    radius * Math.sin((Math.PI / 3) * side),
  ])

function Prism({
  base,
  height,
  z0 = 0,
  colors,
}: {
  base: [number, number][]
  height: number
  z0?: number
  colors: Colors
}) {
  // Draw only the faces that point to the viewer (the front of the projection), from the farthest to the nearest.
  const faces = base
    .map((start, position) => {
      const end = base[(position + 1) % base.length] ?? start
      const midX = (start[0] + end[0]) / 2
      const midY = (start[1] + end[1]) / 2
      const side = midX - midY
      const color = side > 0.15 ? colors.right : side < -0.15 ? colors.left : colors.front
      return { start, end, depth: midX + midY, color }
    })
    .filter((face) => face.depth > 0.01)
    .sort((a, b) => a.depth - b.depth)

  return (
    <g stroke={OUTLINE} strokeWidth={THICKNESS} strokeLinejoin="round">
      {faces.map(({ start, end, color }) => (
        <polygon
          key={`${start[0]},${start[1]}`}
          fill={color}
          points={points([
            [start[0], start[1], z0],
            [end[0], end[1], z0],
            [end[0], end[1], z0 + height],
            [start[0], start[1], z0 + height],
          ])}
        />
      ))}
      <polygon fill={colors.top} points={points(base.map(([gx, gy]) => [gx, gy, z0 + height]))} />
    </g>
  )
}

function PrismWithIcon({
  base,
  height,
  colors,
  Icon,
  size,
}: {
  base: [number, number][]
  height: number
  colors: Colors
  Icon: LucideIcon
  size: number
}) {
  return (
    <g>
      <Prism base={base} height={height} colors={colors} />
      <g transform={topMatrix(height)}>
        <Icon x={-size / 2} y={-size / 2} width={size} height={size} color={OUTLINE} strokeWidth={2.4} />
      </g>
    </g>
  )
}

function Cylinder({ rx, height, colors }: { rx: number; height: number; colors: { top: string; body: string } }) {
  const ry = rx * 0.577
  const band = (y: number) => `M ${-rx} ${y} A ${rx} ${ry} 0 0 0 ${rx} ${y}`

  return (
    <g stroke={OUTLINE} strokeWidth={THICKNESS} strokeLinejoin="round">
      <path
        fill={colors.body}
        d={`M ${-rx} 0 L ${-rx} ${-height} L ${rx} ${-height} L ${rx} 0 A ${rx} ${ry} 0 0 1 ${-rx} 0 Z`}
      />
      <path fill="none" strokeWidth={1.6} d={band(-height / 3)} />
      <path fill="none" strokeWidth={1.6} d={band((-2 * height) / 3)} />
      <ellipse cx={0} cy={-height} rx={rx} ry={ry} fill={colors.top} />
    </g>
  )
}

function Laptop() {
  const keyboard = 0.27
  const screen = keyboard + 0.78

  return (
    <g>
      <Prism
        base={box(1.1, 0.95)}
        height={0.22}
        colors={{ top: '#e9e0d0', left: '#cfc4b2', front: '#c2b6a3', right: '#aa9d89' }}
      />
      <Prism
        base={box(0.62, 0.42)}
        height={0.05}
        z0={0.22}
        colors={{ top: '#d7dbe2', left: '#9aa3b2', front: '#8a93a3', right: '#7a8292' }}
      />
      <polygon
        points={points([
          [-0.45, -0.25, keyboard],
          [0.45, -0.25, keyboard],
          [0.45, 0.25, keyboard],
          [-0.45, 0.25, keyboard],
        ])}
        fill="#b9bfca"
        stroke={OUTLINE}
        strokeWidth={1}
      />
      <polygon
        points={points([
          [-0.62, -0.42, keyboard],
          [0.62, -0.42, keyboard],
          [0.62, -0.42, screen],
          [-0.62, -0.42, screen],
        ])}
        fill="#2a2f38"
        stroke={OUTLINE}
        strokeWidth={THICKNESS}
        strokeLinejoin="round"
      />
      <polygon
        points={points([
          [-0.52, -0.42, keyboard + 0.08],
          [0.52, -0.42, keyboard + 0.08],
          [0.52, -0.42, screen - 0.08],
          [-0.52, -0.42, screen - 0.08],
        ])}
        fill="#ede9fe"
      />
      <polygon
        points={points([
          [-0.42, -0.42, keyboard + 0.42],
          [0.3, -0.42, keyboard + 0.42],
          [0.3, -0.42, keyboard + 0.6],
          [-0.42, -0.42, keyboard + 0.6],
        ])}
        fill="#a78bfa"
      />
    </g>
  )
}

function Server() {
  const half = 0.8
  const height = 1.05

  return (
    <g>
      <Prism
        base={box(half, half)}
        height={height}
        colors={{ top: '#cfe0f7', left: '#9dbde8', front: '#8aaedf', right: '#6f93c6' }}
      />
      <g transform={leftFaceMatrix([-half, half, height])}>
        {[8, 20].map((y) => (
          <g key={y}>
            <rect x={10} y={y} width={44} height={8} rx={3} fill="#e8f0fb" stroke={OUTLINE} strokeWidth={1.6} />
            <circle cx={50} cy={y + 4} r={1.6} className="fill-emerald-accent" />
          </g>
        ))}
      </g>
    </g>
  )
}

function Queue() {
  const halfWidth = 1.2
  const halfDepth = 0.55
  const height = 0.5
  const dividers = [1, 2, 3, 4].map((part) => -halfWidth + (2 * halfWidth * part) / 5)

  return (
    <g>
      <Prism
        base={box(halfWidth, halfDepth)}
        height={height}
        colors={{ top: '#f3c98b', left: '#d9a45c', front: '#cc9850', right: '#b07e3a' }}
      />
      <g stroke={OUTLINE} strokeWidth={1.6} strokeLinecap="round">
        {dividers.map((gx) => {
          const floor = project([gx, halfDepth])
          const ceiling = project([gx, halfDepth], height)
          return <line key={gx} x1={floor.x} y1={floor.y} x2={ceiling.x} y2={ceiling.y} />
        })}
      </g>
    </g>
  )
}

const shapeByKind: Record<EntityKind, ReactNode> = {
  client: <Laptop />,
  dns: (
    <PrismWithIcon
      base={hexagon(0.9)}
      height={0.72}
      colors={{ top: '#fde4a8', left: '#f6c768', front: '#efb64c', right: '#d0952f' }}
      Icon={Globe}
      size={32}
    />
  ),
  'load-balancer': (
    <PrismWithIcon
      base={box(0.85, 0.85)}
      height={0.45}
      colors={{ top: '#b8f1f8', left: '#72d6e8', front: '#5cc6da', right: '#3fa6bb' }}
      Icon={Shuffle}
      size={36}
    />
  ),
  server: <Server />,
  service: (
    <PrismWithIcon
      base={box(0.75, 0.75)}
      height={0.8}
      colors={{ top: '#d5dbe5', left: '#a9b4c4', front: '#98a3b4', right: '#7d8899' }}
      Icon={Box}
      size={30}
    />
  ),
  database: <Cylinder rx={44} height={62} colors={{ top: '#d6f7e7', body: '#86dfb6' }} />,
  queue: <Queue />,
  worker: (
    <PrismWithIcon
      base={box(0.75, 0.75)}
      height={0.8}
      colors={{ top: '#ddd3fb', left: '#b9a6f2', front: '#ab96ec', right: '#8f78d6' }}
      Icon={Cog}
      size={30}
    />
  ),
}

export function EntityBase({ alert = false }: { alert?: boolean }) {
  return (
    <polygon
      points={points([
        [-1.25, -1.25, 0],
        [1.25, -1.25, 0],
        [1.25, 1.25, 0],
        [-1.25, 1.25, 0],
      ])}
      strokeWidth={alert ? 3 : 1.5}
      className={cn(
        'transition-[fill,stroke] duration-300',
        alert ? 'fill-rose-accent/20 stroke-rose-accent' : 'fill-emerald-accent/[0.08] stroke-emerald-accent/[0.33]',
      )}
    />
  )
}

export function EntityShape({ kind }: { kind: EntityKind }) {
  return <>{shapeByKind[kind]}</>
}

const backgroundByTone: Record<LabelTone, string> = { alert: 'fill-rose-accent', ok: 'fill-emerald-accent' }

interface PillProps {
  x: number
  y: number
  text: string
  highlight?: boolean
  tone?: LabelTone
}

export function Pill({ x, y, text, highlight = false, tone }: PillProps) {
  const width = text.length * 7.4 + 22

  return (
    <g
      className={cn('[scale:var(--pill-scale,1)] [transform-box:fill-box]', highlight ? 'origin-bottom' : 'origin-top')}
    >
      <rect
        x={x - width / 2}
        y={y - 13}
        width={width}
        height={26}
        rx={13}
        className={tone ? backgroundByTone[tone] : highlight ? 'fill-amber-accent' : 'fill-metal-100'}
        stroke={OUTLINE}
        strokeWidth={2}
      />
      <text
        x={x}
        y={y + 4.5}
        textAnchor="middle"
        fill={OUTLINE}
        fontSize={PILL_FONT}
        className="font-mono font-semibold"
      >
        {text}
      </text>
    </g>
  )
}
